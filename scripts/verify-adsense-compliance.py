#!/opt/homebrew/bin/python3.11
"""
구글 애드센스 보수적 7대 영역 준수 검증 스크립트
- 정책/404 페이지의 빌드 HTML(out/) 내 adsbygoogle.js 0건 검증
- 전체 블로그 72편 간 문단/템플릿 유사도 기반 중복 의심 쌍 탐지
- 블로그(>=2,000자), 질환(>=2,000자), 허브(>=600자) 분량 검증
- 필수 5대 정책 페이지 푸터 링크 및 YMYL/회귀 항목 검증
"""

import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(os.getcwd())
POSTS_DIR = ROOT / "src/content/posts"
DISEASES_FILE = ROOT / "src/content/diseases/data.json"
OUT_DIR = ROOT / "out"
PUBLIC_DIR = ROOT / "public"

MIN_POST_NONSPACE = 2000
MIN_DISEASE_NONSPACE = 2000
MIN_HUB_SECTION_NONSPACE = 600
MAX_GIF_BYTES = 1024 * 1024  # 1 MB

NO_AD_PAGES = [
    ("404", [OUT_DIR / "404.html", OUT_DIR / "404/index.html"]),
    ("/privacy/", [OUT_DIR / "privacy/index.html"]),
    ("/terms/", [OUT_DIR / "terms/index.html"]),
    ("/disclaimer/", [OUT_DIR / "disclaimer/index.html"]),
    ("/contact/", [OUT_DIR / "contact/index.html"]),
]

AD_REQUIRED_SAMPLE_PAGES = [
    ("/", OUT_DIR / "index.html"),
    ("/blog/", OUT_DIR / "blog/index.html"),
    ("/disease/", OUT_DIR / "disease/index.html"),
    ("/manual/", OUT_DIR / "manual/index.html"),
]

HUB_PAGES = [
    ("/blog/", ROOT / "src/app/blog/page.tsx"),
    ("/manual/", ROOT / "src/app/manual/page.tsx"),
    ("/disease/", ROOT / "src/app/disease/page.tsx"),
    ("/knee-story/", ROOT / "src/app/knee-story/page.tsx"),
    ("/shoulder-story/", ROOT / "src/app/shoulder-story/page.tsx"),
    ("/diagnosis/", ROOT / "src/app/diagnosis/page.tsx"),
    ("/books/", ROOT / "src/app/books/page.tsx"),
]

REQUIRED_FOOTER_LINKS = ["/about/", "/privacy/", "/terms/", "/disclaimer/", "/contact/"]

errors = []
warnings = []


def strip_frontmatter(md_text: str):
    if md_text.startswith("---"):
        parts = md_text.split("---", 2)
        if len(parts) >= 3:
            return parts[1], parts[2]
    return "", md_text


def clean_md_for_count(body: str) -> str:
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", body)
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"[#*>|`_\-:]", " ", text)
    return re.sub(r"\s+", "", text)


def check_adsense_script_blocking():
    print("\n[1] 정책 및 404 페이지 adsbygoogle.js 코드 레벨 차단 검증")
    if not OUT_DIR.exists():
        errors.append("out/ 빌드 산출물이 없습니다. 먼저 npm run build를 실행하세요.")
        return

    for label, candidates in NO_AD_PAGES:
        found_path = next((p for p in candidates if p.exists()), None)
        if not found_path:
            errors.append(f"[NO-AD] {label} 빌드 HTML을 찾을 수 없습니다.")
            continue
        html = found_path.read_text(encoding="utf-8", errors="ignore")
        count = html.count("adsbygoogle.js")
        if count != 0:
            errors.append(f"[NO-AD] {label} ({found_path.relative_to(ROOT)})에 adsbygoogle.js가 {count}건 존재합니다.")
        else:
            print(f"  PASS {label} ({found_path.relative_to(ROOT)}): adsbygoogle.js = 0건")

    for label, p in AD_REQUIRED_SAMPLE_PAGES:
        if not p.exists():
            errors.append(f"[AD-CONTENT] {label} 빌드 HTML 누락")
            continue
        html = p.read_text(encoding="utf-8", errors="ignore")
        count = html.count("adsbygoogle.js")
        if count == 0:
            errors.append(f"[AD-CONTENT] 콘텐츠 페이지 {label}에 adsbygoogle.js가 로드되지 않았습니다.")
        else:
            print(f"  PASS {label}: adsbygoogle.js 정상 로드 ({count}건)")


def check_posts_and_similarity():
    print("\n[2] 블로그 72편 분량(>=2,000자), 금지어, 문단/템플릿 유사도 전수 검사")
    post_files = sorted(POSTS_DIR.glob("*.md"))
    print(f"  총 블로그 포스트: {len(post_files)}편")

    short_posts = []
    banned_hits = []
    post_shingles = {}
    post_paragraphs = {}
    post_titles = {}

    # 문장/문단 유사도 계산용 정규화
    def norm_para(p: str) -> str:
        t = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", p)
        t = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", t)
        t = re.sub(r"<[^>]+>", " ", t)
        t = re.sub(r"[^가-힣a-zA-Z0-9\s]", " ", t)
        t = re.sub(r"\s+", " ", t).strip().lower()
        return t

    for pf in post_files:
        raw = pf.read_text(encoding="utf-8")
        fm, body = strip_frontmatter(raw)
        title_m = re.search(r'^title:\s*["\']?(.*?)["\']?\s*$', fm, re.M)
        title = title_m.group(1) if title_m else pf.stem
        post_titles[pf.name] = title

        char_len = len(clean_md_for_count(body))
        if char_len < MIN_POST_NONSPACE:
            short_posts.append((pf.name, char_len))

        # 금지 단정 표현 검사 (부정 문맥 '완치보다', '완치가 아니' 등은 제외)
        for pat_name, pat in [
            ("완치(단정)", r"완치(?!보다|가\s*아니|를\s*보장하지)"),
            ("100% 해결", r"100%\s*해결"),
            ("무조건 낫는", r"무조건\s*낫는"),
            ("병원 안 가도", r"병원\s*안\s*가도"),
        ]:
            if re.search(pat, raw):
                banned_hits.append((pf.name, pat_name))

        # 4-어절 shingle & 60자 이상 문단 추출 (면책 조항 문단 제외)
        paras = []
        tokens = []
        for block in re.split(r"\n\s*\n", body):
            if "의학적 안내" in block or "면책 조항" in block or block.strip().startswith("!["):
                continue
            np = norm_para(block)
            if len(np) >= 60:
                paras.append(np)
            words = [w for w in np.split() if len(w) >= 2]
            tokens.extend(words)

        shingles = set()
        for i in range(max(0, len(tokens) - 3)):
            shingles.add(" ".join(tokens[i : i + 4]))
        post_shingles[pf.name] = shingles
        post_paragraphs[pf.name] = set(paras)

    if short_posts:
        for name, clen in short_posts:
            errors.append(f"[THIN-POST] {name}: {clen}자 (< {MIN_POST_NONSPACE}자)")
    else:
        print(f"  PASS 전체 {len(post_files)}편 모두 공백 제외 {MIN_POST_NONSPACE}자 이상 충족")

    if banned_hits:
        for name, pat_name in banned_hits:
            errors.append(f"[OVERCLAIM] {name}: '{pat_name}' 검출")
    else:
        print("  PASS 과장·단정 의료 표현 0건")

    # 72편 전체 쌍별 유사도 검사
    names = sorted(post_shingles.keys())
    high_sim_pairs = []
    shared_para_pairs = []
    for i in range(len(names)):
        for j in range(i + 1, len(names)):
            a, b = names[i], names[j]
            sa, sb = post_shingles[a], post_shingles[b]
            if not sa or not sb:
                continue
            inter = len(sa & sb)
            union = len(sa | sb)
            jaccard = inter / union if union else 0.0
            shared_paras = post_paragraphs[a] & post_paragraphs[b]
            if jaccard >= 0.12 or len(shared_paras) >= 2:
                high_sim_pairs.append((jaccard, len(shared_paras), a, b))
            elif len(shared_paras) == 1:
                shared_para_pairs.append((jaccard, len(shared_paras), a, b))

    high_sim_pairs.sort(reverse=True)
    if high_sim_pairs:
        print(f"  WARN 유사도 의심 쌍 {len(high_sim_pairs)}건 발견 (Jaccard>=0.12 또는 동일 문단>=2):")
        for jac, sp, a, b in high_sim_pairs[:15]:
            msg = f"[DUP-SUSPECT] {a} <-> {b} (Jaccard={jac:.3f}, 동일문단={sp})"
            warnings.append(msg)
            print(f"    - {msg}")
    else:
        print("  PASS 높은 문단/템플릿 유사도 쌍 0건 (Jaccard < 0.12)")

    # 제목/주제 유사도 기반 자동 생성 중복 의심 쌍 보조 리포트 (2-어절 겹침)
    title_tokens = {}
    for pf in post_files:
        t = re.sub(r"\[[^\]]+\]", " ", post_titles[pf.name])
        t = re.sub(r"[^가-힣a-zA-Z0-9\s]", " ", t)
        title_tokens[pf.name] = set(w for w in t.split() if len(w) >= 2)

    topic_overlaps = []
    for i in range(len(names)):
        for j in range(i + 1, len(names)):
            a, b = names[i], names[j]
            ta, tb = title_tokens[a], title_tokens[b]
            if not ta or not tb:
                continue
            inter = ta & tb
            jacc = len(inter) / len(ta | tb)
            if jacc >= 0.28 and len(inter) >= 3:
                topic_overlaps.append((jacc, sorted(inter), a, b))
    topic_overlaps.sort(reverse=True)
    if topic_overlaps:
        print(f"  INFO 제목/주제 중복 검토 권장 쌍 {len(topic_overlaps)}건:")
        for jacc, kw, a, b in topic_overlaps[:10]:
            print(f"    - {a} <-> {b} (제목유사도={jacc:.2f}, 공통키워드={','.join(kw[:5])})")

    if shared_para_pairs:
        print(f"  INFO 단일 문단 일치 쌍 {len(shared_para_pairs)}건 (참고용)")


def check_diseases():
    print("\n[3] 질환 사전 30종 분량(>=2,000자) 검증")
    diseases = json.loads(DISEASES_FILE.read_text(encoding="utf-8"))
    short_d = []
    for d in diseases:
        val_texts = []
        def collect(v):
            if isinstance(v, str):
                if not v.startswith("/") and not v.startswith("http"):
                    val_texts.append(v)
            elif isinstance(v, list):
                for x in v:
                    collect(x)
            elif isinstance(v, dict):
                for k, x in v.items():
                    if k not in ("id", "part", "image", "thumbnail", "youtubeUrl", "url"):
                        collect(x)
        collect(d)
        nonspace = len(re.sub(r"\s+", "", re.sub(r"<[^>]+>", "", " ".join(val_texts))))
        if nonspace < MIN_DISEASE_NONSPACE:
            short_d.append((d.get("id"), nonspace))

    if short_d:
        for did, n in short_d:
            errors.append(f"[THIN-DISEASE] {did}: {n}자 (< {MIN_DISEASE_NONSPACE}자)")
    else:
        print(f"  PASS 전체 {len(diseases)}종 모두 공백 제외 {MIN_DISEASE_NONSPACE}자 이상 충족")


def check_hubs_and_ymyl():
    print("\n[4] 허브 7곳 고유 해설(>=600자) 및 YMYL·푸터·챗봇 검증")
    for route, fpath in HUB_PAGES:
        src = fpath.read_text(encoding="utf-8")
        sections = re.findall(r"<section[^>]*>(.*?)</section>", src, re.S)
        # JSX 태그 제거 후 순수 한글/숫자 텍스트 추출
        sec_text = " ".join(sections)
        sec_text = re.sub(r"\{/\*.*?\*/\}", "", sec_text, flags=re.S)
        sec_text = re.sub(r"<[^>]+>", " ", sec_text)
        sec_text = re.sub(r"\{[^}]+\}", " ", sec_text)
        clean_len = len(re.sub(r"\s+", "", sec_text))
        if clean_len < MIN_HUB_SECTION_NONSPACE:
            errors.append(f"[THIN-HUB] {route} ({fpath.relative_to(ROOT)}): <section> 고유 텍스트 {clean_len}자 (< {MIN_HUB_SECTION_NONSPACE}자)")
        else:
            print(f"  PASS {route}: <section> 고유 텍스트 {clean_len}자")

    # 푸터 5대 링크 검증
    layout_src = (ROOT / "src/app/layout.tsx").read_text(encoding="utf-8")
    for link in REQUIRED_FOOTER_LINKS:
        if f'href="{link}"' not in layout_src:
            errors.append(f"[FOOTER] layout.tsx 푸터에 {link} 링크가 누락되었습니다.")
    print("  PASS 푸터 5대 필수 링크 확인 완료")

    # 챗봇 상시 면책 고지 검증
    chatbot_src = (ROOT / "src/components/Chatbot.tsx").read_text(encoding="utf-8")
    if "의학적 진단" not in chatbot_src or "전문의 진료" not in chatbot_src:
        errors.append("[CHATBOT] Chatbot.tsx에 상시 의학적 면책 고지가 누락되었습니다.")
    else:
        print("  PASS Chatbot.tsx 상시 면책 고지 확인 완료")

    # diagnosis/page.tsx MedicalReviewBadge 검증
    diag_src = (ROOT / "src/app/diagnosis/page.tsx").read_text(encoding="utf-8")
    if "MedicalReviewBadge" not in diag_src:
        errors.append("[YMYL] src/app/diagnosis/page.tsx에 MedicalReviewBadge가 누락되었습니다.")
    else:
        print("  PASS diagnosis/page.tsx MedicalReviewBadge 확인 완료")


def check_gif_sizes():
    print("\n[5] public/ 대용량 GIF(>1MB) 점검")
    oversized = []
    for gf in sorted(PUBLIC_DIR.rglob("*.gif")):
        sz = gf.stat().st_size
        if sz > MAX_GIF_BYTES:
            oversized.append((str(gf.relative_to(ROOT)), sz))
    if oversized:
        for p, sz in oversized:
            errors.append(f"[LARGE-GIF] {p}: {sz/1024/1024:.2f}MB (> 1.0MB)")
    else:
        print("  PASS 1MB 초과 GIF 0건")


def main():
    print("=== 구글 애드센스 보수적 전수 준수 검증 (verify-adsense-compliance.py) ===")
    check_adsense_script_blocking()
    check_posts_and_similarity()
    check_diseases()
    check_hubs_and_ymyl()
    check_gif_sizes()

    print("\n=== 최종 결과 요약 ===")
    print(f"오류(FAIL): {len(errors)}건 / 경고(WARN): {len(warnings)}건")
    if errors:
        print("\n[FAIL 목록]")
        for e in errors:
            print(f"  - {e}")
        sys.exit(1)
    print("RESULT: PASS (모든 보수적 애드센스 준수 항목 통과)")
    sys.exit(0)


if __name__ == "__main__":
    main()
