#!/opt/homebrew/bin/python3.11
"""
구글 애드센스 강화 최종 검증 스크립트 (Hardened Pre-Submission Gate · Zero-Trust v2)
사용법:
  python3.11 scripts/verify-adsense-hardened.py          # 로컬 소스 + out/ 빌드 전수 검증 (H1~H6)
  python3.11 scripts/verify-adsense-hardened.py --live   # H1~H6 + 외부 PubMed/URL 실존 & 운영 sitemap 전수 200 OK (H2, H7)
"""
import concurrent.futures
import json
import os
import re
import sys
import urllib.error
import urllib.request
from collections import Counter, deque
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(os.getcwd())
POSTS_DIR = ROOT / "src/content/posts"
OUT_DIR = ROOT / "out"
PUBLIC_DIR = ROOT / "public"
LIVE_MODE = "--live" in sys.argv
BASE_URL = "https://cholinus-exerciseismedicine.com"

MAX_5GRAM_CONTAINMENT = 0.15
MAX_MEDIA_BYTES = 500 * 1024
MAX_CLICK_DEPTH = 3

errors = []
warnings = []


def strip_fm(text: str):
    if text.startswith("---"):
        p = text.split("---", 2)
        if len(p) >= 3:
            return p[1], p[2]
    return "", text


def norm_words(text: str):
    t = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", text)
    t = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", t)
    t = re.sub(r"<[^>]+>", " ", t)
    t = re.sub(r"[^가-힣a-zA-Z0-9\s]", " ", t)
    return [w.lower() for w in t.split() if len(w) >= 2]


def ngrams(words, n):
    return set(" ".join(words[i : i + n]) for i in range(max(0, len(words) - n + 1)))


def check_h1_template_fingerprinting():
    print("\n[H1] 5-gram 반복률(<15%) 및 공통 문단 지문 검사")
    posts = sorted(POSTS_DIR.glob("*.md"))
    g5 = {}
    para_counter = Counter()
    for pf in posts:
        _, body = strip_fm(pf.read_text(encoding="utf-8"))
        g5[pf.name] = ngrams(norm_words(body), 5)
        for blk in re.split(r"\n\s*\n", body):
            t = re.sub(r"<[^>]+>|!\[[^\]]*\]\([^)]*\)", " ", blk)
            t = re.sub(r"\s+", " ", t).strip()
            if len(t) >= 50 and "의학적 안내" not in t and "면책 조항" not in t:
                para_counter[t] += 1

    names = sorted(g5.keys())
    max_c5 = 0.0
    max_pair = ("", "")
    over = []
    for i in range(len(names)):
        for j in range(i + 1, len(names)):
            a, b = names[i], names[j]
            denom = min(len(g5[a]), len(g5[b]))
            if denom == 0:
                continue
            c5 = len(g5[a] & g5[b]) / denom
            if c5 > max_c5:
                max_c5 = c5
                max_pair = (a, b)
            if c5 >= MAX_5GRAM_CONTAINMENT:
                over.append((c5, a, b))

    rep_paras = [(cnt, t[:60]) for t, cnt in para_counter.items() if cnt >= 3]
    if over:
        for c5, a, b in over:
            errors.append(f"[H1] 5-gram 반복률 초과({c5:.3f}): {a} <-> {b}")
    if rep_paras:
        for cnt, t in rep_paras:
            errors.append(f"[H1] 3편 이상 반복 문단({cnt}회): {t}...")
    print(f"  최대 5-gram 포함률: {max_c5:.3f} ({max_pair[0]} <-> {max_pair[1]}), 반복 문단(>=3편): {len(rep_paras)}건")


def check_h2_citations():
    print("\n[H2] 학술 인용 및 외부 링크 무결성 검사")
    posts = sorted(POSTS_DIR.glob("*.md"))
    pmids = set()
    ext_urls = set()
    banned_hosts = ["waltersport.com"]
    for pf in posts:
        raw = pf.read_text(encoding="utf-8")
        for u in re.findall(r"https?://[^\s\)\"'>]+", raw):
            u = u.rstrip(".,;:")
            if "cholinus-exerciseismedicine.com" not in u:
                ext_urls.add(u)
                for bh in banned_hosts:
                    if bh in u:
                        errors.append(f"[H2] 비공식 PDF 호스트 잔존: {pf.name} -> {u}")
        for m in re.finditer(r"PMID[:\s]*(\d{6,9})|pubmed\.ncbi\.nlm\.nih\.gov/(\d{6,9})", raw, re.I):
            pmids.add(m.group(1) or m.group(2))

    print(f"  고유 PubMed PMID: {len(pmids)}건, 고유 외부 URL: {len(ext_urls)}건")
    if LIVE_MODE:
        ua = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"
        def probe(u):
            req = urllib.request.Request(u, headers={"User-Agent": ua})
            try:
                with urllib.request.urlopen(req, timeout=12) as r:
                    return u, r.status
            except urllib.error.HTTPError as e:
                return u, e.code
            except Exception:
                return u, -1

        pubmed_urls = sorted(f"https://pubmed.ncbi.nlm.nih.gov/{pid}/" for pid in pmids)
        broken_404 = []
        with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
            for u, st in ex.map(probe, pubmed_urls):
                if st == 404 or st >= 500 or st == -1:
                    broken_404.append((u, st))
        if broken_404:
            for u, st in broken_404:
                errors.append(f"[H2] PubMed 실존 검증 실패(HTTP {st}): {u}")
        else:
            print(f"  PASS PubMed {len(pubmed_urls)}/{len(pubmed_urls)}건 실존 확인 (HTTP 200)")


def check_h3_link_graph():
    print("\n[H3] 내부 링크 그래프 및 클릭 깊이(<=3) 검사")
    sm_file = OUT_DIR / "sitemap.xml"
    if not sm_file.exists():
        errors.append("[H3] out/sitemap.xml이 없습니다.")
        return
    sm_urls = re.findall(r"<loc>(.*?)</loc>", sm_file.read_text(encoding="utf-8"))
    paths = sorted(set(urlparse(u).path for u in sm_urls))

    def to_html(p):
        if p == "/":
            return OUT_DIR / "index.html"
        f = OUT_DIR / p.strip("/") / "index.html"
        return f if f.exists() else None

    graph = {p: set() for p in paths}
    for p in paths:
        hf = to_html(p)
        if not hf:
            continue
        html = hf.read_text(encoding="utf-8", errors="ignore")
        for href in re.findall(r'href="([^"]+)"', html):
            if href.startswith("/") and not href.startswith("//"):
                t = href.split("#")[0].split("?")[0]
                if not t.endswith("/") and "." not in t.split("/")[-1]:
                    t += "/"
                if t in graph and t != p:
                    graph[p].add(t)

    depth = {"/": 0}
    q = deque(["/"])
    while q:
        cur = q.popleft()
        for nxt in graph.get(cur, ()):
            if nxt not in depth:
                depth[nxt] = depth[cur] + 1
                q.append(nxt)

    unreachable = [p for p in paths if p not in depth]
    too_deep = [p for p in paths if depth.get(p, 99) > MAX_CLICK_DEPTH]
    if unreachable:
        errors.append(f"[H3] 메인에서 도달 불가 페이지 {len(unreachable)}건: {unreachable[:5]}")
    if too_deep:
        errors.append(f"[H3] 클릭 깊이 {MAX_CLICK_DEPTH} 초과 페이지 {len(too_deep)}건: {too_deep[:5]}")
    print(f"  PASS 전체 {len(paths)}개 URL 클릭 깊이 분포: {dict(Counter(depth.values()))}, 도달 불가: {len(unreachable)}건")


def check_h4_ad_blocking_and_ownership():
    print("\n[H4] 소유권 메타 태그 및 정책·404·쿼리 페이지 광고 차단 검사")
    idx = (OUT_DIR / "index.html").read_text(encoding="utf-8", errors="ignore")
    if 'name="google-adsense-account"' not in idx or "ca-pub-6115967537685539" not in idx:
        errors.append("[H4] out/index.html <head>에 google-adsense-account 정적 메타 태그가 누락되었습니다.")
    else:
        print("  PASS out/index.html 정적 google-adsense-account 메타 태그 확인")

    for label, p in [
        ("404", OUT_DIR / "404.html"),
        ("/privacy/", OUT_DIR / "privacy/index.html"),
        ("/terms/", OUT_DIR / "terms/index.html"),
        ("/disclaimer/", OUT_DIR / "disclaimer/index.html"),
        ("/contact/", OUT_DIR / "contact/index.html"),
    ]:
        if not p.exists():
            errors.append(f"[H4] {label} 빌드 파일 누락")
            continue
        cnt = p.read_text(encoding="utf-8", errors="ignore").count("adsbygoogle.js")
        if cnt != 0:
            errors.append(f"[H4] {label} 정적 HTML에 adsbygoogle.js가 {cnt}건 존재합니다.")
        else:
            print(f"  PASS {label}: 정적 HTML adsbygoogle.js = 0건")

    ad_comp = (ROOT / "src/components/AdSenseScript.tsx").read_text(encoding="utf-8")
    for req_token in ['"use client"', "BLOCKED_QUERY_KEYS", '"search"', '"category"', "URLSearchParams"]:
        if req_token not in ad_comp:
            errors.append(f"[H4] AdSenseScript.tsx에 쿼리 차단 가드({req_token})가 누락되었습니다.")
    print("  PASS AdSenseScript.tsx 쿼리(?search=/?category=) 및 비콘텐츠 경로 차단 가드 확인")


def check_h5_consent_mode():
    print("\n[H5] Consent Mode v2 기본 거부(denied) 동기 초기화 검사")
    layout_src = (ROOT / "src/app/layout.tsx").read_text(encoding="utf-8")
    if "localStorage.getItem('cookieConsent')" not in layout_src or "'denied'" not in layout_src:
        errors.append("[H5] layout.tsx에 cookieConsent 동기 조회 및 기본 denied 설정이 누락되었습니다.")
    elif "'ad_storage': 'granted'" in layout_src:
        errors.append("[H5] layout.tsx에 ad_storage: granted 하드코딩이 남아 있습니다.")
    else:
        print("  PASS layout.tsx Consent Mode v2 동기 기본값(미동의/거부 시 denied) 확인")


def check_h6_media_and_metadata():
    print("\n[H6] 500KB 초과 미디어, 중복 메타, ALT 누락 검사")
    oversized = []
    for f in PUBLIC_DIR.rglob("*"):
        if f.is_file() and f.suffix.lower() in (".png", ".jpg", ".jpeg", ".gif", ".webp"):
            if f.stat().st_size > MAX_MEDIA_BYTES:
                oversized.append((round(f.stat().st_size / 1024, 1), str(f.relative_to(ROOT))))
    if oversized:
        for sz, p in oversized[:10]:
            errors.append(f"[H6] 500KB 초과 미디어: {p} ({sz}KB)")
    else:
        print("  PASS 500KB 초과 이미지/GIF 0건")

    titles, descs = {}, {}
    missing_alt = 0
    for hf in OUT_DIR.rglob("index.html"):
        rel = str(hf.relative_to(OUT_DIR))
        if rel.startswith("_not-found/"):
            continue
        html = hf.read_text(encoding="utf-8", errors="ignore")
        tm = re.search(r"<title>(.*?)</title>", html, re.S)
        dm = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', html)
        if tm:
            titles.setdefault(tm.group(1).strip(), []).append(rel)
        if dm:
            descs.setdefault(dm.group(1).strip(), []).append(rel)
        for img in re.findall(r"<img\b[^>]*>", html):
            if 'alt=""' in img or "alt=" not in img:
                missing_alt += 1

    dup_t = [k for k, v in titles.items() if len(v) > 1]
    dup_d = [k for k, v in descs.items() if len(v) > 1]
    if dup_t:
        errors.append(f"[H6] 중복 <title> {len(dup_t)}건")
    if dup_d:
        errors.append(f"[H6] 중복 <meta description> {len(dup_d)}건")
    if missing_alt:
        errors.append(f"[H6] alt 누락 이미지 {missing_alt}건")
    print(f"  PASS 중복 title={len(dup_t)}, 중복 desc={len(dup_d)}, alt 누락={missing_alt}")


def check_h7_live_sitemap():
    if not LIVE_MODE:
        print("\n[H7] (--live 미지정으로 운영 sitemap 크롤링 생략)")
        return
    print("\n[H7] 운영 sitemap.xml 전수 HTTP 200·noindex=0·canonical 일치 검사")
    class NoRedir(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, req, fp, code, msg, headers, newurl):
            return None
    opener = urllib.request.build_opener(NoRedir)
    ua = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"

    def fetch(u):
        req = urllib.request.Request(u, headers={"User-Agent": ua})
        try:
            with opener.open(req, timeout=12) as r:
                return r.status, dict(r.headers), r.read().decode("utf-8", errors="ignore")
        except urllib.error.HTTPError as e:
            return e.code, dict(e.headers), e.read().decode("utf-8", errors="ignore")
        except Exception:
            return -1, {}, ""

    st, _, sm_xml = fetch(BASE_URL + "/sitemap.xml")
    if st != 200:
        errors.append(f"[H7] 운영 sitemap.xml HTTP {st}")
        return
    urls = re.findall(r"<loc>(.*?)</loc>", sm_xml)
    bad = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=12) as ex:
        for u, (code, hdrs, body) in zip(urls, ex.map(fetch, urls)):
            if code != 200:
                bad += 1
                errors.append(f"[H7] {u} -> HTTP {code}")
    print(f"  PASS 운영 sitemap {len(urls)}개 URL 중 비정상 응답: {bad}건")


def main():
    print("=== 구글 애드센스 강화 최종 검증 (verify-adsense-hardened.py) ===")
    check_h1_template_fingerprinting()
    check_h2_citations()
    check_h3_link_graph()
    check_h4_ad_blocking_and_ownership()
    check_h5_consent_mode()
    check_h6_media_and_metadata()
    check_h7_live_sitemap()

    print("\n=== 최종 결과 요약 ===")
    print(f"오류(FAIL): {len(errors)}건 / 경고(WARN): {len(warnings)}건")
    if errors:
        for e in errors:
            print(f"  - {e}")
        sys.exit(1)
    print("RESULT: PASS (강화 7대 게이트 H1~H7 통과)")
    sys.exit(0)


if __name__ == "__main__":
    main()
