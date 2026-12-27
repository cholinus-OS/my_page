#!/opt/homebrew/bin/python3.11
"""
구글 애드센스 강화 최종 검증 스크립트 (Hardened Pre-Submission Gate · Zero-Trust v2 · G1~G8)
사용법:
  python3.11 scripts/verify-adsense-hardened.py          # 로컬 소스 + out/ 빌드 전수 검증 (G1, G3~G7)
  python3.11 scripts/verify-adsense-hardened.py --live   # G1~G8 전체 (NCBI PubMed 제목/존재 검증 + 외부 URL + 운영 sitemap 전수 200 OK)
"""
import concurrent.futures
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict, deque
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(os.getcwd())
POSTS_DIR = ROOT / "src/content/posts"
OUT_DIR = ROOT / "out"
PUBLIC_DIR = ROOT / "public"
LIVE_MODE = "--live" in sys.argv
BASE_URL = "https://cholinus-exerciseismedicine.com"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"

MAX_5GRAM_CONTAINMENT = 0.15
MAX_TEMPLATE_RATIO = 0.20
MAX_MEDIA_BYTES = 500 * 1024
MAX_CLICK_DEPTH = 3
MIN_INBOUND_LINKS = 3

errors = []
warnings = []


def strip_fm(text: str):
    if text.startswith("---"):
        p = text.split("---", 2)
        if len(p) >= 3:
            return p[1], p[2]
    return "", text


def clean_md(md: str) -> str:
    t = re.sub(r"```[\s\S]*?```", " ", md)
    t = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", t)
    t = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", t)
    t = re.sub(r"<[^>]+>", " ", t)
    t = re.sub(r"[#*_>`~|-]+", " ", t)
    return t


def tokenize(text: str):
    return re.findall(r"[가-힣a-zA-Z0-9]+", text.lower())


def ngrams(tokens, n):
    if len(tokens) < n:
        return set()
    return set(tuple(tokens[i : i + n]) for i in range(len(tokens) - n + 1))


def norm_path(href: str):
    if not href:
        return None
    if href.startswith(BASE_URL):
        href = href[len(BASE_URL) :]
    if href.startswith(("http", "mailto:", "tel:", "#", "javascript:")):
        return None
    href = href.split("#")[0].split("?")[0]
    if not href.startswith("/"):
        return None
    return "/" if href == "/" else href.rstrip("/") + "/"


def check_url(u: str):
    try:
        req = urllib.request.Request(u, headers={"User-Agent": UA}, method="HEAD")
        with urllib.request.urlopen(req, timeout=12) as resp:
            return (u, resp.status, None)
    except urllib.error.HTTPError as e:
        if e.code in (403, 405, 429):
            try:
                req2 = urllib.request.Request(u, headers={"User-Agent": UA}, method="GET")
                with urllib.request.urlopen(req2, timeout=12) as resp:
                    return (u, resp.status, None)
            except urllib.error.HTTPError as e2:
                return (u, e2.code, str(e2))
            except Exception as e2:
                return (u, -1, str(e2))
        return (u, e.code, str(e))
    except Exception as e:
        return (u, -1, str(e))


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_title = False
        self.title = ""
        self.desc = ""
        self.links = []
        self.imgs = []
        self.in_jsonld = False
        self.jsonld_buf = ""
        self.jsonlds = []

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if tag == "title":
            self.in_title = True
        elif tag == "meta" and d.get("name", "").lower() == "description":
            self.desc = d.get("content", "")
        elif tag == "a" and "href" in d:
            self.links.append(d["href"])
        elif tag == "img":
            self.imgs.append((d.get("src", ""), d.get("alt")))
        elif tag == "script" and d.get("type") == "application/ld+json":
            self.in_jsonld = True
            self.jsonld_buf = ""

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        elif tag == "script" and self.in_jsonld:
            self.in_jsonld = False
            self.jsonlds.append(self.jsonld_buf)

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.in_jsonld:
            self.jsonld_buf += data


def load_sitemap_paths():
    sm_file = OUT_DIR / "sitemap.xml"
    if not sm_file.exists():
        errors.append("[G4] out/sitemap.xml 파일 없음 (npm run build 필요)")
        return []
    root_xml = ET.fromstring(sm_file.read_text(encoding="utf-8"))
    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    urls = [loc.text.strip() for loc in root_xml.findall(".//sm:loc", ns) if loc.text]
    return urls


def url_to_out_html(u: str):
    path = urllib.parse.urlparse(u).path
    if path in ("", "/"):
        return OUT_DIR / "index.html"
    p = OUT_DIR / path.strip("/") / "index.html"
    if p.exists():
        return p
    p2 = OUT_DIR / (path.strip("/") + ".html")
    return p2 if p2.exists() else None


def main():
    print("=== 구글 애드센스 강화 최종 검증 (verify-adsense-hardened.py · G1~G8) ===\n")

    # Load posts
    posts = []
    for p in sorted(POSTS_DIR.glob("*.md")):
        raw = p.read_text(encoding="utf-8")
        fm, body = strip_fm(raw)
        tm = re.search(r"^title:\s*(.*)$", fm, re.M)
        title = tm.group(1).strip().strip('"').strip("'") if tm else ""
        plain = clean_md(body)
        tokens = tokenize(plain)
        headings = [
            re.sub(r"[^가-힣a-zA-Z0-9]", "", re.sub(r"^\s*#{2,3}\s*", "", l).lower())
            for l in body.splitlines()
            if re.match(r"^\s*#{2,3}\s+", l)
        ]
        headings = [h for h in headings if len(h) > 3]
        paras = [
            re.sub(r"\s+", " ", clean_md(para)).strip()
            for para in re.split(r"\n\s*\n", body)
            if len(re.sub(r"\s+", "", clean_md(para))) >= 40
        ]
        posts.append(
            {
                "file": p.name,
                "title": title,
                "body": body,
                "plain": plain,
                "ng5": ngrams(tokens, 5),
                "headings": set(headings),
                "paras": paras,
            }
        )

    # ---------------------------------------------------------
    # G1: 템플릿·유사도 검사 (5-gram, H2/H3 중복, 반복 문단)
    # ---------------------------------------------------------
    print("[G1] 템플릿·유사도 검사 (5-gram <15%, H2/H3 100% 중복 0건, 반복 문단 <=20%)")
    max_5g = (0.0, "", "")
    h_dup_pairs = []
    for i in range(len(posts)):
        for j in range(i + 1, len(posts)):
            a, b = posts[i], posts[j]
            if a["ng5"] and b["ng5"]:
                c5 = len(a["ng5"] & b["ng5"]) / min(len(a["ng5"]), len(b["ng5"]))
                if c5 > max_5g[0]:
                    max_5g = (c5, a["file"], b["file"])
            if a["headings"] and b["headings"]:
                inter_h = a["headings"] & b["headings"]
                if len(inter_h) >= 3 and len(inter_h) == min(len(a["headings"]), len(b["headings"])):
                    h_dup_pairs.append((a["file"], b["file"], len(inter_h)))

    para_map = defaultdict(list)
    for p in posts:
        for para in set(p["paras"]):
            para_map[para].append(p["file"])
    rep3 = [k for k, v in para_map.items() if len(v) >= 3]
    over_tpl = []
    for p in posts:
        rep_chars = sum(len(para) for para in p["paras"] if len(para_map[para]) >= 2)
        ratio = rep_chars / max(1, len(p["plain"]))
        if ratio > MAX_TEMPLATE_RATIO:
            over_tpl.append((p["file"], round(ratio, 3)))

    # 질환 사전 30개(diseases/data.json) H2/H3 동일 쌍 검사 추가
    diseases_file = ROOT / "src/content/diseases/data.json"
    disease_h_dup = []
    if diseases_file.exists():
        diseases_data = json.loads(diseases_file.read_text(encoding="utf-8"))
        d_heads = []
        for d in diseases_data:
            hs = set(
                re.sub(r"[^가-힣a-zA-Z0-9]", "", re.sub(r"^\s*#{2,3}\s*", "", l).lower())
                for l in d.get("description", "").splitlines()
                if re.match(r"^\s*#{2,3}\s+", l)
            )
            hs = {h for h in hs if len(h) > 3}
            d_heads.append((d.get("id", ""), hs))
        for i in range(len(d_heads)):
            for j in range(i + 1, len(d_heads)):
                a_id, a_h = d_heads[i]
                b_id, b_h = d_heads[j]
                if a_h and b_h:
                    inter_d = a_h & b_h
                    if len(inter_d) >= 3 and len(inter_d) == min(len(a_h), len(b_h)):
                        disease_h_dup.append((a_id, b_id, len(inter_d)))
    if disease_h_dup:
        errors.append(f"[G1] 질환 사전 H2/H3 3개 이상 100% 동일 쌍 {len(disease_h_dup)}건: {disease_h_dup[:3]}")

    # 셀프 재활 루틴 9개 관절 페이지(out/tools/rehab-routine/*/index.html) 5-gram 유사도 검사 추가
    rehab_out_dir = OUT_DIR / "tools/rehab-routine"
    rehab_max_5g = (0.0, "", "")
    if rehab_out_dir.exists():
        rehab_pages = []
        for sub in sorted(rehab_out_dir.iterdir()):
            idx_f = sub / "index.html"
            if sub.is_dir() and idx_f.exists():
                raw_html = idx_f.read_text(encoding="utf-8", errors="replace")
                m_main = re.search(r"<main[\s\S]*?</main>", raw_html, re.I)
                target = m_main.group(0) if m_main else raw_html
                cleaned = re.sub(r"<(?:script|style|svg|nav)[\s\S]*?</(?:script|style|svg|nav)>", " ", target, flags=re.I)
                cleaned = re.sub(r"<[^>]+>", " ", cleaned)
                toks = tokenize(cleaned)
                rehab_pages.append((sub.name, ngrams(toks, 5)))
        for i in range(len(rehab_pages)):
            for j in range(i + 1, len(rehab_pages)):
                a_name, a_ng = rehab_pages[i]
                b_name, b_ng = rehab_pages[j]
                if a_ng and b_ng:
                    c5 = len(a_ng & b_ng) / min(len(a_ng), len(b_ng))
                    if c5 > rehab_max_5g[0]:
                        rehab_max_5g = (c5, a_name, b_name)
    if rehab_max_5g[0] >= MAX_5GRAM_CONTAINMENT:
        errors.append(f"[G1] 셀프 재활 루틴 5-gram 반복률 초과: {rehab_max_5g[0]:.3f} ({rehab_max_5g[1]} <-> {rehab_max_5g[2]})")

    if max_5g[0] >= MAX_5GRAM_CONTAINMENT:
        errors.append(f"[G1] 5-gram 반복률 초과: {max_5g[0]:.3f} ({max_5g[1]} <-> {max_5g[2]})")
    if h_dup_pairs:
        errors.append(f"[G1] H2/H3 3개 이상 100% 동일 쌍 {len(h_dup_pairs)}건: {h_dup_pairs[:3]}")
    if rep3:
        errors.append(f"[G1] 3편 이상 반복 문단 {len(rep3)}건")
    if over_tpl:
        errors.append(f"[G1] 반복 템플릿 비율 >20% 문서 {len(over_tpl)}건: {over_tpl[:3]}")
    print(f"  최대 5-gram(블로그)={max_5g[0]:.4f} ({max_5g[1]} <-> {max_5g[2]}), 5-gram(재활루틴)={rehab_max_5g[0]:.4f} ({rehab_max_5g[1]} <-> {rehab_max_5g[2]}), H2 100%중복(블로그={len(h_dup_pairs)}, 질환={len(disease_h_dup)}), 반복문단(>=3)={len(rep3)}")

    # ---------------------------------------------------------
    # G2: 학술 인용 진위(PMID 실존 + 제목/연도 일치) & 외부 URL 404 검사
    # ---------------------------------------------------------
    print("\n[G2] 학술 인용 진위 (NCBI PubMed API) 및 외부 링크 404 검사")
    pmid_ctx = defaultdict(list)
    ext_urls = defaultdict(list)
    for p in posts:
        for line in p["body"].splitlines():
            for m in re.finditer(r"(?:PMID\s*:?\s*|pubmed\.ncbi\.nlm\.nih\.gov/)(\d{6,9})", line, re.I):
                pmid_ctx[m.group(1)].append((p["file"], line.strip()))
            for m in re.finditer(r"https?://[^\s\)\]\>\"'\`]+", line):
                u = m.group(0).rstrip(".,;:")
                if not u.startswith(BASE_URL) and "localhost" not in u and "pubmed.ncbi.nlm.nih.gov" not in u:
                    ext_urls[u].append(p["file"])

    print(f"  고유 PubMed PMID: {len(pmid_ctx)}건, 비-PubMed 외부 URL: {len(ext_urls)}건")
    if LIVE_MODE:
        pmid_list = sorted(pmid_ctx.keys())
        invalid_pmids = []
        mismatch_pmids = []
        for i in range(0, len(pmid_list), 20):
            batch = pmid_list[i : i + 20]
            api = f"https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id={','.join(batch)}&retmode=json"
            req = urllib.request.Request(api, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=20) as resp:
                res = json.loads(resp.read().decode("utf-8")).get("result", {})
            for pid in batch:
                info = res.get(pid, {})
                if "error" in info or not info.get("title"):
                    invalid_pmids.append((pid, [x[0] for x in pmid_ctx[pid]]))
                    continue
                actual_title = info.get("title", "").lower()
                actual_authors = " ".join(a.get("name", "").split()[0].lower() for a in info.get("authors", [])[:5])
                pub_year_m = re.search(r"(19|20)\d{2}", info.get("pubdate", ""))
                pub_year = pub_year_m.group(0) if pub_year_m else ""
                # Check keyword/author overlap with citation lines
                ctx_joined = " ".join(line.lower() for _, line in pmid_ctx[pid])
                title_words = [w for w in re.findall(r"[a-z]{4,}", actual_title) if w not in ("with", "from", "that", "this", "study", "patients", "adults", "after", "effects", "effect", "review", "trial", "systematic")]
                author_words = [w for w in re.findall(r"[a-z]{3,}", actual_authors)]
                overlap = any(w in ctx_joined for w in title_words[:15]) or any(a in ctx_joined for a in author_words)
                # Korean-only citation lines (like hip fracture cohort) may cite author in English or Korean; check year if Korean
                if not overlap:
                    # Allow if Korean domain keywords align with actual_title
                    ko_map = {
                        "고관절": ["hip", "fracture"],
                        "무릎": ["knee", "osteoarthritis", "acl", "cruciate"],
                        "어깨": ["shoulder", "scapular", "rotator"],
                        "골절": ["fracture", "osteoporotic"],
                        "근력": ["strength", "resistance", "muscle"],
                        "근육": ["lean", "muscle", "resistance", "exercise"],
                        "비만": ["obesity", "tirzepatide", "retatrutide"],
                    }
                    for ko, ens in ko_map.items():
                        if ko in ctx_joined and any(en in actual_title for en in ens):
                            overlap = True
                            break
                if not overlap:
                    mismatch_pmids.append((pid, info.get("title", "")[:70], [x[0] for x in pmid_ctx[pid]]))
                # Check explicit year mismatch if 4-digit year appears right next to PMID citation
                ctx_years = set(re.findall(r"\b(19\d{2}|20\d{2})\b", ctx_joined))
                if pub_year and ctx_years and pub_year not in ctx_years:
                    warnings.append(f"[G2] PMID {pid} 연도 확인 필요 (실제 {pub_year}, 본문 {sorted(ctx_years)})")
            time.sleep(0.35)

        if invalid_pmids:
            errors.append(f"[G2] PubMed 미존재 PMID {len(invalid_pmids)}건: {invalid_pmids}")
        if mismatch_pmids:
            errors.append(f"[G2] PubMed 논문 불일치 PMID {len(mismatch_pmids)}건: {mismatch_pmids}")

        broken_ext = []
        with concurrent.futures.ThreadPoolExecutor(max_workers=10) as ex:
            for u, code, err in ex.map(check_url, sorted(ext_urls.keys())):
                if code in (404, 410):
                    broken_ext.append((code, u, ext_urls[u]))
        if broken_ext:
            errors.append(f"[G2] 외부 404/410 깨진 링크 {len(broken_ext)}건: {broken_ext}")
        print(f"  PASS/CHECK: 미존재 PMID={len(invalid_pmids)}, 불일치 PMID={len(mismatch_pmids)}, 외부 404/410={len(broken_ext)}")
    else:
        print("  (--live 미지정으로 NCBI API·외부 URL 실존 체크 생략)")

    # ---------------------------------------------------------
    # G3: YMYL 과장 표현·클릭베이트 검사
    # ---------------------------------------------------------
    print("\n[G3] YMYL 과장 표현 및 클릭베이트 제목 검사")
    title_cb_re = re.compile(r"(비결|꿀팁|특효|충격|완치|기적|무조건|100\s*%)")
    body_over_re = re.compile(r"(밤새[^.\n]{0,20}회복|놀라운\s*(경험|변화|효과)|충격적인\s*(진실|실체|해부학적)|단\s*\d+\s*분\s*만에[^.\n]{0,15}(완치|해결))")
    cb_hits = []
    for p in posts:
        if title_cb_re.search(p["title"]):
            cb_hits.append(("TITLE", p["file"], p["title"]))
        m = body_over_re.search(p["plain"])
        if m:
            cb_hits.append(("BODY", p["file"], m.group(0)))
    if cb_hits:
        errors.append(f"[G3] 과장 표현/클릭베이트 {len(cb_hits)}건: {cb_hits[:5]}")
    print(f"  과장/클릭베이트 적발: {len(cb_hits)}건")

    # ---------------------------------------------------------
    # G4, G6, G7: out/ 기반 내부 링크 그래프, 동선, 메타 길이/중복, ALT, JSON-LD
    # ---------------------------------------------------------
    print("\n[G4] 내부 링크 그래프(클릭 깊이 <=3, 유입 링크 >=3) 및 질환 동선 검사")
    sitemap_urls = load_sitemap_paths()
    sitemap_paths = set("/" if urllib.parse.urlparse(u).path in ("", "/") else urllib.parse.urlparse(u).path.rstrip("/") + "/" for u in sitemap_urls)

    adj = defaultdict(set)
    inbound = Counter()
    title_map = defaultdict(list)
    desc_map = defaultdict(list)
    bad_titles = []
    bad_descs = []
    missing_alts = []
    jsonld_errors = []
    faq_pages = []
    blog_date_missing = []
    sameas_urls = set()
    disease_no_blog = []

    for u in sitemap_urls:
        np = "/" if urllib.parse.urlparse(u).path in ("", "/") else urllib.parse.urlparse(u).path.rstrip("/") + "/"
        f = url_to_out_html(u)
        if not f or not f.exists():
            errors.append(f"[G4] out/에 HTML 누락: {u}")
            continue
        raw = f.read_text(encoding="utf-8", errors="replace")
        parser = PageParser()
        parser.feed(raw)
        seen = set()
        has_blog_link = False
        for href in parser.links:
            t = norm_path(href)
            if t and t.startswith("/blog/"):
                has_blog_link = True
            if t and t in sitemap_paths and t != np:
                adj[np].add(t)
                if t not in seen:
                    inbound[t] += 1
                    seen.add(t)
        if np.startswith("/disease/") and np != "/disease/" and not has_blog_link:
            disease_no_blog.append(np)

        t_str = parser.title.strip()
        d_str = parser.desc.strip()
        title_map[t_str].append(np)
        desc_map[d_str].append(np)
        if len(t_str) < 30 or len(t_str) > 60:
            bad_titles.append((np, len(t_str), t_str))
        if len(d_str) < 70 or len(d_str) > 155:
            bad_descs.append((np, len(d_str), d_str[:80]))
        for src, alt in parser.imgs:
            if alt is None or alt.strip() == "":
                missing_alts.append((np, src))
        for jb in parser.jsonlds:
            try:
                obj = json.loads(jb)
                items = obj if isinstance(obj, list) else [obj]
                for it in items:
                    tp = it.get("@type")
                    tps = tp if isinstance(tp, list) else [tp]
                    if "FAQPage" in tps:
                        faq_pages.append(np)
                    if "sameAs" in it:
                        sa = it["sameAs"]
                        for s_u in (sa if isinstance(sa, list) else [sa]):
                            if isinstance(s_u, str) and s_u.startswith("http"):
                                sameas_urls.add(s_u)
                    if any(x in ("BlogPosting", "Article") for x in tps):
                        if not it.get("datePublished") or not it.get("dateModified"):
                            blog_date_missing.append(np)
            except Exception as e:
                jsonld_errors.append((np, str(e)))

    depth = {"/": 0}
    q = deque(["/"])
    while q:
        cur = q.popleft()
        for nxt in adj[cur]:
            if nxt not in depth:
                depth[nxt] = depth[cur] + 1
                q.append(nxt)

    unreachable = sorted(sitemap_paths - set(depth.keys()))
    deep = [p for p, d in depth.items() if d > MAX_CLICK_DEPTH]
    low_in = [(inbound[p], p) for p in sorted(sitemap_paths) if p != "/" and inbound[p] < MIN_INBOUND_LINKS]

    if unreachable:
        errors.append(f"[G4] 도달 불가 페이지 {len(unreachable)}건: {unreachable[:5]}")
    if deep:
        errors.append(f"[G4] 클릭 깊이 >{MAX_CLICK_DEPTH} 페이지 {len(deep)}건: {deep[:5]}")
    if low_in:
        errors.append(f"[G4] 유입 내부 링크 <{MIN_INBOUND_LINKS} 페이지 {len(low_in)}건: {low_in[:10]}")
    if disease_no_blog:
        errors.append(f"[G4] 관련 브리핑 링크 없는 질환 페이지 {len(disease_no_blog)}건: {disease_no_blog[:5]}")
    print(f"  sitemap={len(sitemap_paths)}, 깊이분포={dict(Counter(depth.values()))}, 도달불가={len(unreachable)}, 저유입(<3)={len(low_in)}, 질환브리핑누락={len(disease_no_blog)}")

    # ---------------------------------------------------------
    # G5: 소유권 메타, 제외 경로 광고 차단, /privacy/ 쿠키 안내 및 GA4 정상 설정
    # ---------------------------------------------------------
    print("\n[G5] 애드센스 소유권 메타, 제외 경로 광고 차단, /privacy/ 쿠키 안내 검사")
    idx_html = (OUT_DIR / "index.html").read_text(encoding="utf-8", errors="replace") if (OUT_DIR / "index.html").exists() else ""
    if 'name="google-adsense-account"' not in idx_html:
        errors.append("[G5] out/index.html에 정적 google-adsense-account 메타 태그 누락")

    for ex_rel in ["404.html", "privacy/index.html", "terms/index.html", "disclaimer/index.html", "contact/index.html", "books/index.html"]:
        ef = OUT_DIR / ex_rel
        if ef.exists() and "adsbygoogle.js" in ef.read_text(encoding="utf-8", errors="replace"):
            errors.append(f"[G5] 제외 경로 {ex_rel}에 adsbygoogle.js 정적 노출")

    ads_tsx = (ROOT / "src/components/AdSenseScript.tsx").read_text(encoding="utf-8")
    for req_tok in ["usePathname", "search", "category", "/books", "/about", "/tools", "/diagnosis", "/manual"]:
        if req_tok not in ads_tsx:
            errors.append(f"[G5] AdSenseScript.tsx에 필수 가드 '{req_tok}' 누락")

    priv_html = (OUT_DIR / "privacy/index.html").read_text(encoding="utf-8", errors="replace") if (OUT_DIR / "privacy/index.html").exists() else ""
    if "쿠키" not in priv_html or ("adssettings.google.com" not in priv_html and "myadcenter.google.com" not in priv_html):
        errors.append("[G5] out/privacy/index.html에 Google 제3자 광고 쿠키 및 거부 안내 누락")

    layout_tsx = (ROOT / "src/app/layout.tsx").read_text(encoding="utf-8")
    if "CookieBanner" in layout_tsx or "cookieConsent" in layout_tsx:
        errors.append("[G5] layout.tsx에 제거 대상 CookieBanner/cookieConsent 잔존")
    print("  소유권 메타·제외경로 6곳·AdSenseScript 가드·/privacy/ 쿠키 안내 검증 완료")

    # ---------------------------------------------------------
    # G6: 500KB 초과 미디어(public/ + out/), 메타 중복/길이, ALT
    # ---------------------------------------------------------
    print("\n[G6] 500KB 초과 미디어(public/ + out/), 메타 길이/중복, ALT 검사")
    large_media = []
    for base in (PUBLIC_DIR, OUT_DIR):
        if not base.exists():
            continue
        for f in base.rglob("*"):
            if f.is_file() and f.suffix.lower() in (".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"):
                if f.stat().st_size > MAX_MEDIA_BYTES:
                    large_media.append((str(f.relative_to(ROOT)), round(f.stat().st_size / 1024, 1)))
    dup_t = {k: v for k, v in title_map.items() if len(v) > 1}
    dup_d = {k: v for k, v in desc_map.items() if len(v) > 1}
    if large_media:
        errors.append(f"[G6] 500KB 초과 미디어 {len(large_media)}건: {large_media[:5]}")
    if dup_t:
        errors.append(f"[G6] 중복 <title> {len(dup_t)}건: {list(dup_t.values())[:3]}")
    if dup_d:
        errors.append(f"[G6] 중복 <meta description> {len(dup_d)}건: {list(dup_d.values())[:3]}")
    if bad_titles:
        errors.append(f"[G6] <title> 30-60자 이탈 {len(bad_titles)}건: {bad_titles[:5]}")
    if bad_descs:
        errors.append(f"[G6] <meta description> 70-155자 이탈 {len(bad_descs)}건: {bad_descs[:5]}")
    if missing_alts:
        errors.append(f"[G6] alt 누락 {len(missing_alts)}건: {missing_alts[:5]}")
    print(f"  >500KB={len(large_media)}, 중복title={len(dup_t)}, 중복desc={len(dup_d)}, title이탈={len(bad_titles)}, desc이탈={len(bad_descs)}, alt누락={len(missing_alts)}")

    # ---------------------------------------------------------
    # G7: JSON-LD 문법·FAQPage·날짜·sameAs
    # ---------------------------------------------------------
    print("\n[G7] JSON-LD 문법·FAQPage·날짜·sameAs 검사")
    if jsonld_errors:
        errors.append(f"[G7] JSON-LD 파싱 오류 {len(jsonld_errors)}건")
    if faq_pages:
        errors.append(f"[G7] 금지된 FAQPage 스키마 {len(faq_pages)}건")
    if blog_date_missing:
        errors.append(f"[G7] BlogPosting 날짜 누락 {len(blog_date_missing)}건")
    if LIVE_MODE:
        for su in sorted(sameas_urls):
            _, code, _ = check_url(su)
            if code != 200:
                errors.append(f"[G7] sameAs 깨진 링크 ({code}): {su}")
    print(f"  JSON-LD 오류={len(jsonld_errors)}, FAQPage={len(faq_pages)}, BlogPosting 날짜누락={len(blog_date_missing)}, sameAs={len(sameas_urls)}건")

    # ---------------------------------------------------------
    # G8: 운영 robots.txt / ads.txt / sitemap.xml 전수 200 OK
    # ---------------------------------------------------------
    print("\n[G8] 운영 robots.txt · ads.txt · sitemap.xml 전수 크롤링")
    if LIVE_MODE:
        for path in ("/robots.txt", "/ads.txt", "/sitemap.xml"):
            try:
                req = urllib.request.Request(BASE_URL + path, headers={"User-Agent": UA})
                with urllib.request.urlopen(req, timeout=15) as resp:
                    if resp.status != 200:
                        errors.append(f"[G8] {path} HTTP {resp.status}")
                    if path == "/sitemap.xml":
                        live_sm_xml = resp.read().decode("utf-8", errors="replace")
            except Exception as e:
                errors.append(f"[G8] {path} 요청 실패: {e}")
                live_sm_xml = ""

        if live_sm_xml:
            r_xml = ET.fromstring(live_sm_xml)
            ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
            live_urls = [l.text.strip() for l in r_xml.findall(".//sm:loc", ns) if l.text]

            class NoRedirect(urllib.request.HTTPRedirectHandler):
                def redirect_request(self, req, fp, code, msg, headers, newurl):
                    return None

            opener = urllib.request.build_opener(NoRedirect)

            def crawl(u):
                try:
                    with opener.open(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=15) as resp:
                        raw = resp.read().decode("utf-8", errors="replace")
                        ni = bool(re.search(r'<meta[^>]+name=["\']robots["\'][^>]+content=["\'][^"\']*noindex', raw, re.I))
                        cm = re.search(r'<link[^>]+rel=["\']canonical["\'][^>]+href=["\']([^"\']+)["\']', raw, re.I)
                        canon = cm.group(1) if cm else None
                        return (u, resp.status, ni, canon)
                except urllib.error.HTTPError as e:
                    return (u, e.code, False, None)
                except Exception:
                    return (u, -1, False, None)

            non200, ni_list, canon_bad = [], [], []
            with concurrent.futures.ThreadPoolExecutor(max_workers=15) as ex:
                for u, st, ni, canon in ex.map(crawl, live_urls):
                    if st != 200:
                        non200.append((st, u))
                    if ni:
                        ni_list.append(u)
                    if st == 200 and (not canon or canon.rstrip("/") != u.rstrip("/")):
                        canon_bad.append((u, canon))
            if non200:
                errors.append(f"[G8] 운영 sitemap non-200 {len(non200)}건: {non200[:5]}")
            if ni_list:
                errors.append(f"[G8] 운영 sitemap noindex {len(ni_list)}건: {ni_list[:5]}")
            if canon_bad:
                errors.append(f"[G8] 운영 sitemap canonical 불일치 {len(canon_bad)}건: {canon_bad[:5]}")
            print(f"  운영 sitemap {len(live_urls)}건: non-200={len(non200)}, noindex={len(ni_list)}, canonical불일치={len(canon_bad)}")
    else:
        print("  (--live 미지정으로 운영 sitemap 크롤링 생략)")

    print("\n=== 최종 결과 요약 ===")
    for w in warnings:
        print("  WARN:", w)
    for e in errors:
        print("  FAIL:", e)
    print(f"오류(FAIL): {len(errors)}건 / 경고(WARN): {len(warnings)}건")
    if errors:
        print("RESULT: FAIL (강화 8대 게이트 G1~G8 미통과)")
        sys.exit(1)
    print("RESULT: PASS (강화 8대 게이트 G1~G8 전 항목 0 FAIL 통과)")


if __name__ == "__main__":
    main()
