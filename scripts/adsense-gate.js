#!/usr/bin/env node
/**
 * 배포 전 콘텐츠 분량 및 애드센스(YMYL) 품질 게이트 검증 스크립트
 *
 * 사용법:
 *   node scripts/adsense-gate.js           # 소스(posts, books, 정책 파일) 검사
 *   node scripts/adsense-gate.js --with-out # 소스 + 정적 빌드 산출물(out/)까지 전수 검사
 */

const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

const ROOT_DIR = process.cwd();
const POSTS_DIR = path.join(ROOT_DIR, "src/content/posts");
const BOOKS_FILE = path.join(ROOT_DIR, "src/content/books/data.json");
const DISEASES_FILE = path.join(ROOT_DIR, "src/content/diseases/data.json");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const OUT_DIR = path.join(ROOT_DIR, "out");

const WITH_OUT = process.argv.includes("--with-out");

// 보수적 애드센스 통과 기준 (기존 1,500자 기준 완전 삭제 -> 공백 포함 약 3,000자 / 공백 제외 2,000자 이상 강제)
const MIN_POST_NONSPACE_CHARS = 2000;
const MIN_OUT_INFO_NONSPACE_CHARS = 2000;
const MIN_HUB_NONSPACE_CHARS = 600;
const MAX_5GRAM_CONTAINMENT = 0.15;
const MAX_TEMPLATE_RATIO = 0.20;

// 차단할 미완성 문구 패턴
const UNDER_CONSTRUCTION_PATTERNS = [
  { label: "임시 표지/시안 문구", regex: /아직\s*미정\(임시\)|임시\s*표지\s*시안/i },
  { label: "미완성 예고 문구", regex: /다음\s*저서\s*시리즈가\s*계속\s*이어집니다|곧\s*업데이트\s*예정입니다/i },
];

// 차단할 과장/AI 상투어 패턴
const FORBIDDEN_PHRASES = [
  { label: "AI 인사말", regex: /안녕하세요[!,.?\s]|오늘도\s*유용한\s*정보를\s*가지고/i },
  { label: "AI 호칭", regex: /사랑하는\s*(환자|독자)\s*여러분/i },
  { label: "부풀린 표현(완벽)", regex: /완벽한|완벽하게|완벽히/g },
  { label: "부풀린 표현(부작용 없음)", regex: /부작용\s*없는|부작용\s*없이/g },
  { label: "과장 표현(기적/마법/특효)", regex: /기적처럼|마법처럼|특효약/g },
  { label: "단정 표현(완치/100% 해결)", regex: /100%\s*해결|무조건\s*낫는|병원\s*안\s*가도/g },
];

// 미변환 ** 노출 위험 패턴: ** 바로 안쪽에 따옴표/태그가 있고 바깥쪽에 한글 조사가 붙는 경우
const RISKY_BOLD_REGEX = /\*\*['"<][^*\n]+\*\*[가-힣]/g;

const errors = [];
const warnings = [];

function stripMarkdownToText(mdBody) {
  return mdBody
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*>|`_\-:]/g, " ");
}

function nonSpaceLen(text) {
  return text.replace(/\s+/g, "").length;
}

function addError(target, reason, suggestion) {
  errors.push({ target, reason, suggestion });
}

function addWarning(target, reason, suggestion) {
  warnings.push({ target, reason, suggestion });
}

function getValidRoutesSet() {
  const valid = new Set([
    "/",
    "/about/",
    "/blog/",
    "/books/",
    "/diagnosis/",
    "/disease/",
    "/knee-story/",
    "/shoulder-story/",
    "/manual/",
    "/privacy/",
    "/terms/",
    "/disclaimer/",
    "/contact/",
    "/tools/clinic-prep/",
    "/tools/rehab-timeline/",
    "/tools/rehab-routine/",
    "/tools/mri-decoder/",
  ]);

  for (const part of ["neck", "thoracic", "shoulder", "waist", "hip", "knee", "ankle", "wrist", "machine"]) {
    valid.add(`/tools/rehab-routine/${part}/`);
  }

  if (fs.existsSync(POSTS_DIR)) {
    for (const f of fs.readdirSync(POSTS_DIR)) {
      if (f.endsWith(".md")) {
        valid.add(`/blog/${f.replace(/\.md$/, "")}/`);
      }
    }
  }
  if (fs.existsSync(DISEASES_FILE)) {
    try {
      const diseases = JSON.parse(fs.readFileSync(DISEASES_FILE, "utf8"));
      for (const d of diseases) {
        if (d.id) valid.add(`/disease/${d.id}/`);
      }
    } catch {}
  }
  if (fs.existsSync(BOOKS_FILE)) {
    try {
      const books = JSON.parse(fs.readFileSync(BOOKS_FILE, "utf8"));
      for (const b of books) {
        if (b.slug) valid.add(`/books/${b.slug}/`);
      }
    } catch {}
  }
  for (const part of ["neck", "waist", "shoulder", "elbow", "wrist", "hip", "knee", "ankle", "systemic"]) {
    valid.add(`/diagnosis/${part}/`);
  }
  return valid;
}

function checkPosts() {
  if (!fs.existsSync(POSTS_DIR)) {
    addError("src/content/posts", "게시글 디렉토리가 없습니다.", "src/content/posts 폴더를 확인하세요.");
    return;
  }

  const validRoutes = getValidRoutesSet();
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md")).sort();

  // 내일+2일 이후 미래 날짜 방지용 기준 (KST 기준 여유 1일)
  const kstNow = new Date(Date.now() + 9 * 60 * 60 * 1000);
  const maxDate = new Date(kstNow.getTime() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

  for (const file of files) {
    const filePath = path.join(POSTS_DIR, file);
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = matter(raw);
    const meta = parsed.data || {};
    const body = parsed.content || "";
    const plainText = stripMarkdownToText(body);
    const chars = nonSpaceLen(plainText);

    // 1. 필수 프론트매터 점검
    if (!meta.title || typeof meta.title !== "string" || !meta.title.trim()) {
      addError(file, "제목(title)이 비어 있습니다.", "프론트매터에 순수 텍스트 title을 추가하세요.");
    } else if (/<[^>]+>|\*\*|~~/.test(meta.title)) {
      addError(file, `제목(title)에 서식 기호 또는 HTML 태그가 포함됨: ${meta.title}`, "제목은 순수 텍스트(Plain Text)로만 작성하세요.");
    }

    let dateStr = "";
    if (meta.date instanceof Date) {
      dateStr = meta.date.toISOString().slice(0, 10);
    } else if (meta.date) {
      dateStr = String(meta.date).trim();
    }

    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      addError(file, `날짜(date) 형식이 잘못됨: ${meta.date}`, 'YYYY-MM-DD 형식(예: "2026-12-07")으로 수정하세요.');
    } else if (dateStr > maxDate) {
      addError(file, `미래 날짜(${dateStr})가 지정되었습니다.`, `오늘 날짜(${kstNow.toISOString().slice(0, 10)}) 이하로 수정하세요.`);
    }

    if (!meta.summary || String(meta.summary).trim().length < 20) {
      addError(file, "요약(summary)이 누락되었거나 너무 짧습니다.", "20자 이상의 메타 설명 summary를 작성하세요.");
    }

    // 2. 썸네일 파일 실제 존재 여부
    if (!meta.thumbnail || typeof meta.thumbnail !== "string") {
      addError(file, "thumbnail 경로가 누락되었습니다.", "public/images/thumbnails/ 내 유효한 이미지를 지정하세요.");
    } else {
      const thumbRel = meta.thumbnail.replace(/^\//, "");
      const thumbAbs = path.join(PUBLIC_DIR, thumbRel);
      if (!fs.existsSync(thumbAbs)) {
        addError(file, `썸네일 파일이 존재하지 않습니다: ${meta.thumbnail}`, "실제 존재하는 이미지 파일 경로로 교체하세요.");
      }
    }

    // 3. 글자 수(Thin Content) 검사
    if (chars < MIN_POST_NONSPACE_CHARS) {
      addError(
        file,
        `본문 분량 부족 (공백 제외 ${chars}자 < 최소 기준 ${MIN_POST_NONSPACE_CHARS}자)`,
        "해부학적 원인, 단계별 운동법, 중단 기준, 비교표를 보강해 공백 제외 1,800자 이상(공백 포함 약 3,000자)으로 늘리세요."
      );
    }

    // 4. 미변환 ** 노출 위험 경고 (렌더링 단에서 자동 보정되지만 원문 정리 권장)
    const riskyBold = body.match(RISKY_BOLD_REGEX);
    if (riskyBold) {
      addWarning(
        file,
        `원문 내 ** 강조 인접 표현 ${riskyBold.length}건`,
        "신규 수정 시 **...** 대신 <strong>...</strong> 태그 사용을 권장합니다."
      );
    }

    // 5. 미완성 문구 및 금지 표현 검사
    for (const pat of UNDER_CONSTRUCTION_PATTERNS) {
      if (pat.regex.test(body)) {
        addError(file, `${pat.label} 포함`, "미완성/임시 안내 문구를 삭제하고 완결된 내용으로 대체하세요.");
      }
    }
    for (const pat of FORBIDDEN_PHRASES) {
      if (pat.regex.test(body)) {
        addError(file, `YMYL/AI 금지 표현(${pat.label}) 포함`, "과장·AI 상투어를 담백한 전문의 표현으로 수정하세요.");
      }
    }

    // 6. 깨진 내부 링크 검사
    const linkMatches = body.matchAll(/\]\((\/[^)#?\s]+)(?:[#?][^)]*)?\)/g);
    for (const m of linkMatches) {
      const href = m[1].endsWith("/") ? m[1] : `${m[1]}/`;
      if (!validRoutes.has(href) && !fs.existsSync(path.join(PUBLIC_DIR, m[1].replace(/^\//, "")))) {
        addError(file, `깨진 내부 링크 발견: ${m[1]}`, "존재하는 실제 페이지 경로로 수정하거나 링크를 제거하세요.");
      }
    }
  }

  console.log(`✓ 게시글(posts/*.md) ${files.length}편 검사 완료`);
}

function tokenizeForDup(text) {
  return (text || "").toLowerCase().match(/[가-힣a-z0-9]+/g) || [];
}

function buildNgram5Set(tokens) {
  const set = new Set();
  for (let i = 0; i <= tokens.length - 5; i++) {
    set.add(`${tokens[i]} ${tokens[i + 1]} ${tokens[i + 2]} ${tokens[i + 3]} ${tokens[i + 4]}`);
  }
  return set;
}

function computeMax5Gram(items) {
  let maxRatio = 0;
  let pairA = "";
  let pairB = "";
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      const a = items[i].ng5;
      const b = items[j].ng5;
      if (a.size === 0 || b.size === 0) continue;
      const [small, large] = a.size <= b.size ? [a, b] : [b, a];
      let inter = 0;
      for (const g of small) {
        if (large.has(g)) inter++;
      }
      const ratio = inter / small.size;
      if (ratio > maxRatio) {
        maxRatio = ratio;
        pairA = items[i].name;
        pairB = items[j].name;
      }
    }
  }
  return { maxRatio, pairA, pairB };
}

function checkPostDuplication() {
  if (!fs.existsSync(POSTS_DIR)) return;
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md")).sort();
  const docs = [];
  const paraOwners = new Map();

  for (const file of files) {
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
    const body = matter(raw).content || "";
    const plain = stripMarkdownToText(body);
    const tokens = tokenizeForDup(plain);
    const headings = new Set(
      body
        .split(/\r?\n/)
        .filter((l) => /^\s*#{2,3}\s+/.test(l))
        .map((l) => l.replace(/^\s*#{2,3}\s*/, "").toLowerCase().replace(/[^가-힣a-z0-9]/g, ""))
        .filter((h) => h.length > 3)
    );
    const paras = body
      .split(/\n\s*\n/)
      .map((p) => stripMarkdownToText(p).replace(/\s+/g, " ").trim())
      .filter((p) => nonSpaceLen(p) >= 40);

    for (const para of new Set(paras)) {
      if (!paraOwners.has(para)) paraOwners.set(para, []);
      paraOwners.get(para).push(file);
    }

    docs.push({ name: file, plainLen: Math.max(1, plain.length), ng5: buildNgram5Set(tokens), headings, paras });
  }

  const { maxRatio, pairA, pairB } = computeMax5Gram(docs);
  if (maxRatio >= MAX_5GRAM_CONTAINMENT) {
    addError(
      `${pairA} <-> ${pairB}`,
      `게시글 5-gram 문구 중복률 초과 (${(maxRatio * 100).toFixed(2)}% >= 15%)`,
      "겹치는 문구·공통 안내 표현을 각 주제에 맞는 고유 문장으로 재작성하세요."
    );
  }

  for (let i = 0; i < docs.length; i++) {
    for (let j = i + 1; j < docs.length; j++) {
      const a = docs[i].headings;
      const b = docs[j].headings;
      if (a.size < 3 || b.size < 3) continue;
      let inter = 0;
      for (const h of a) {
        if (b.has(h)) inter++;
      }
      if (inter >= 3 && inter === Math.min(a.size, b.size)) {
        addError(
          `${docs[i].name} <-> ${docs[j].name}`,
          `H2/H3 소제목 ${inter}개 100% 중복`,
          "두 글의 소제목 구성을 주제에 맞게 차별화하세요."
        );
      }
    }
  }

  for (const doc of docs) {
    let repChars = 0;
    for (const para of doc.paras) {
      if ((paraOwners.get(para) || []).length >= 2) repChars += para.length;
    }
    const ratio = repChars / doc.plainLen;
    if (ratio > MAX_TEMPLATE_RATIO) {
      addError(
        doc.name,
        `반복 문단 비율 초과 (${(ratio * 100).toFixed(1)}% > 20%)`,
        "다른 글과 동일한 상투적 문단을 삭제하고 고유 설명으로 교체하세요."
      );
    }
  }

  console.log(`✓ 게시글 문구 중복률 검사 완료 (최대 5-gram ${(maxRatio * 100).toFixed(2)}% < 15%)`);
}

function checkRehabRoutines() {
  const rehabFile = path.join(ROOT_DIR, "src/data/rehab-routines.ts");
  if (!fs.existsSync(rehabFile)) return;
  const raw = fs.readFileSync(rehabFile, "utf8");

  for (const pat of FORBIDDEN_PHRASES) {
    if (pat.regex.test(raw)) {
      addError(
        "src/data/rehab-routines.ts",
        `재활 루틴 원문에 YMYL/AI 금지 표현(${pat.label}) 포함`,
        "과장·단정 표현을 담백한 전문의 표현으로 수정하세요."
      );
    }
  }
  if (/~(?=\d|\s|[가-힣])/.test(raw)) {
    addError(
      "src/data/rehab-routines.ts",
      "재활 루틴 원문에 물결표(~) 범위 표기가 남아 있습니다.",
      "하이픈(-) 또는 '부터' 표기로 수정하세요."
    );
  }

  const imgMatches = raw.matchAll(/"(?:image|thumbnail)":\s*"(\/images\/[^"]+)"/g);
  for (const m of imgMatches) {
    const abs = path.join(PUBLIC_DIR, m[1].replace(/^\//, ""));
    if (!fs.existsSync(abs)) {
      addError("src/data/rehab-routines.ts", `존재하지 않는 루틴 이미지: ${m[1]}`, "실제 존재하는 WebP 경로로 수정하세요.");
    }
  }
  console.log("✓ 셀프 재활 루틴(rehab-routines.ts) 금지어·이미지 검사 완료");
}

function checkMriTerms() {
  const mriFile = path.join(ROOT_DIR, "src/data/mri-terms.ts");
  if (!fs.existsSync(mriFile)) return;
  const raw = fs.readFileSync(mriFile, "utf8");
  const validRoutes = getValidRoutesSet();

  for (const pat of FORBIDDEN_PHRASES) {
    if (pat.regex.test(raw)) {
      addError(
        "src/data/mri-terms.ts",
        `MRI 용어 사전 원문에 YMYL/AI 금지 표현(${pat.label}) 포함`,
        "과장·단정 표현을 담백한 전문의 표현으로 수정하세요."
      );
    }
  }
  if (/~(?=\d|\s|[가-힣])/.test(raw)) {
    addError(
      "src/data/mri-terms.ts",
      "MRI 용어 사전 원문에 물결표(~) 범위 표기가 남아 있습니다.",
      "하이픈(-) 또는 '부터' 표기로 수정하세요."
    );
  }
  const hrefMatches = raw.matchAll(/href:\s*"(\/[^"]+)"/g);
  for (const m of hrefMatches) {
    const href = m[1].endsWith("/") ? m[1] : `${m[1]}/`;
    if (!validRoutes.has(href)) {
      addError(
        "src/data/mri-terms.ts",
        `MRI 용어 사전에 존재하지 않는 내부 링크: ${m[1]}`,
        "실제 존재하는 질환/게시글/도구 경로로 수정하세요."
      );
    }
  }
  console.log("✓ MRI 판독 용어 사전(mri-terms.ts) 금지어·내부링크 검사 완료");
}

function checkRequiredStaticAssets() {
  const required = ["ads.txt", "_redirects", "logo.png"];
  for (const rel of required) {
    if (!fs.existsSync(path.join(PUBLIC_DIR, rel))) {
      addError(`public/${rel}`, "필수 정적 파일이 누락되었습니다.", `public/${rel} 파일을 복원하세요.`);
    }
  }
}

function extractMainNonSpaceChars(html) {
  const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
  const target = mainMatch ? mainMatch[0] : html;
  const cleaned = target
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&amp;|&lt;|&gt;|&quot;|&#39;/g, " ");
  return nonSpaceLen(cleaned);
}

function checkOutBuild() {
  if (!fs.existsSync(OUT_DIR)) {
    addError("out/", "정적 빌드 산출물(out/)이 없습니다.", "먼저 npm run build를 실행하세요.");
    return;
  }

  const mustExistOut = ["robots.txt", "ads.txt", "sitemap.xml", "privacy/index.html", "terms/index.html", "disclaimer/index.html", "contact/index.html", "about/index.html", "books/index.html"];
  for (const rel of mustExistOut) {
    if (!fs.existsSync(path.join(OUT_DIR, rel))) {
      addError(`out/${rel}`, "필수 빌드 산출물이 누락되었습니다.", "해당 라우트와 빌드 설정을 확인하세요.");
    }
  }

  // out/ 내 정보성 페이지 글자 수 및 noindex 오설정 검사
  const infoFolders = ["blog", "disease", "books", "tools"];
  let checkedHtml = 0;

  for (const folder of infoFolders) {
    const dir = path.join(OUT_DIR, folder);
    if (!fs.existsSync(dir)) continue;

    // 목록 페이지 포함
    const walk = (cur) => {
      for (const entry of fs.readdirSync(cur, { withFileTypes: true })) {
        const full = path.join(cur, entry.name);
        if (entry.isDirectory()) {
          walk(full);
        } else if (entry.name === "index.html") {
          const relRoute = "/" + path.relative(OUT_DIR, path.dirname(full)).replace(/\\/g, "/") + "/";
          const html = fs.readFileSync(full, "utf8");
          checkedHtml++;

          if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) {
            addError(relRoute, "색인 대상 페이지에 noindex가 설정되어 있습니다.", "noindex 메타 태그를 제거하세요.");
          }

          const chars = extractMainNonSpaceChars(html);
          const isHubIndex = ["/blog/", "/disease/", "/books/", "/tools/rehab-routine/"].includes(relRoute);
          const isInteractiveFormTool = relRoute === "/tools/clinic-prep/";
          const minRequired = isHubIndex
            ? MIN_HUB_NONSPACE_CHARS
            : isInteractiveFormTool
              ? 1500
              : MIN_OUT_INFO_NONSPACE_CHARS;
          if (chars < minRequired) {
            addError(
              relRoute,
              `렌더링된 본문 분량 부족 (공백 제외 ${chars}자 < ${minRequired}자)`,
              "해당 페이지 또는 마크다운 원문의 의학 해설 분량을 보강하세요."
            );
          }
        }
      }
    };
    walk(dir);
  }

  // out/tools/rehab-routine/*/index.html 9개 관절 페이지 5-gram 문구 중복률 검사
  const rehabOutDir = path.join(OUT_DIR, "tools/rehab-routine");
  if (fs.existsSync(rehabOutDir)) {
    const routineDocs = [];
    for (const entry of fs.readdirSync(rehabOutDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const htmlPath = path.join(rehabOutDir, entry.name, "index.html");
      if (!fs.existsSync(htmlPath)) continue;
      const html = fs.readFileSync(htmlPath, "utf8");
      const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
      const target = mainMatch ? mainMatch[0] : html;
      const cleaned = target
        .replace(/<(?:script|style|svg|nav)[\s\S]*?<\/(?:script|style|svg|nav)>/gi, " ")
        .replace(/<[^>]+>/g, " ");
      routineDocs.push({
        name: `/tools/rehab-routine/${entry.name}/`,
        ng5: buildNgram5Set(tokenizeForDup(cleaned)),
      });
    }
    const { maxRatio, pairA, pairB } = computeMax5Gram(routineDocs);
    if (maxRatio >= MAX_5GRAM_CONTAINMENT) {
      addError(
        `${pairA} <-> ${pairB}`,
        `셀프 재활 루틴 페이지 5-gram 문구 중복률 초과 (${(maxRatio * 100).toFixed(2)}% >= 15%)`,
        "하위 관절 페이지 간 반복 UI 문구를 줄이고 고유 동작 안내 비중을 높이세요."
      );
    }
    console.log(`✓ 셀프 재활 루틴 9개 페이지 문구 중복률 검사 완료 (최대 5-gram ${(maxRatio * 100).toFixed(2)}% < 15%)`);
  }

  console.log(`✓ 정적 빌드 산출물(out/) 정보성 페이지 ${checkedHtml}개 검사 완료`);
}

function main() {
  console.log("🔍 [AdSense Gate] 배포 전 글자 수 및 애드센스 품질 검증을 시작합니다...\n");
  checkPosts();
  checkPostDuplication();
  checkRehabRoutines();
  checkMriTerms();
  checkRequiredStaticAssets();
  if (WITH_OUT) {
    checkOutBuild();
  }

  if (warnings.length > 0) {
    console.log("\n⚠️ 경고 항목:");
    for (const w of warnings) {
      console.log(`  - [${w.target}] ${w.reason} → 제안: ${w.suggestion}`);
    }
  }

  if (errors.length > 0) {
    console.error(`\n❌ [AdSense Gate FAIL] 총 ${errors.length}건의 차단 결함이 발견되어 배포를 중단합니다:`);
    for (const e of errors) {
      console.error(`  - [${e.target}] ${e.reason}`);
      console.error(`    ↳ 수정 제안: ${e.suggestion}`);
    }
    process.exit(1);
  }

  console.log("\n✅ [AdSense Gate PASS] 모든 글자 수 및 애드센스 품질 기준을 통과했습니다. 배포 가능합니다.");
}

main();
