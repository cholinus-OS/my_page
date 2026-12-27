const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

const DRY_RUN = process.argv.includes("--dry-run");
const ROOT_DIR = process.cwd();
const POSTS_DIR = path.join(ROOT_DIR, "src/content/posts");
const IMAGE_CATALOG_PATH = path.join(ROOT_DIR, "scripts/body-image-catalog.json");
const TOPIC_QUEUE_PATH = path.join(ROOT_DIR, "scripts/topic-demand-queue.json");
const REVIEW_SUMMARY_PATH = path.join(ROOT_DIR, "drafts/manual-review-summary.md");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");

function loadEnvApiKey() {
  const envPaths = [
    path.join(ROOT_DIR, ".env.local"),
    path.join(ROOT_DIR, ".env")
  ];
  for (const envPath of envPaths) {
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, "utf8");
      const lines = content.split("\n");
      for (const line of lines) {
        if (line.trim().startsWith("GEMINI_API_KEY=")) {
          const parts = line.split("=");
          parts.shift();
          return parts.join("=").trim().replace(/^['"]|['"]$/g, "");
        }
      }
    }
  }
  return null;
}

function loadJsonFile(filePath, fallback) {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, "utf8"));
    }
  } catch (e) {
    console.warn(`⚠️ JSON 로드 실패 (${path.basename(filePath)}): ${e.message}`);
  }
  return fallback;
}

const chapters = [
  {
    number: 1,
    name: "스포츠 부상 예방",
    desc: "안전하게 스포츠를 즐기기 위한 필수 스트레칭과 각 관절 보호 요령을 배웁니다.",
    bodyPartsPool: [
      "발목/아킬레스 (아킬레스건병증, 만성 발목 불안정증, 비복근 파열)",
      "손목/손가락 (손목 염좌, 삼각섬유연골복합체 TFCC, 클라이밍/골프)",
      "팔꿈치 (테니스 엘보, 골프 엘보, 내/외측 상과염)",
      "고관절/골반 (고관절 충돌증후군, 서혜부 통증, 러닝/필라테스)",
      "허리/코어 (급성 요추 염좌, 웨이트 트레이닝 요통 방지)",
      "어깨 (회전근개 손상, 어깨 충돌증후군, 수영/야구/배드민턴)",
      "무릎 (전방십자인대 파열, 반월상연골판 손상, 러너스 니)"
    ]
  },
  {
    number: 2,
    name: "일상 속 바른 자세",
    desc: "거북목, 라운드숄더 등 현대인의 고질병을 해결하는 매일 5분 자세 교정 루틴.",
    bodyPartsPool: [
      "손목/손가락 (마우스 손목터널증후군, 스마트폰 방아쇠수지, 드퀘르벵 건초염)",
      "목/경추 (거북목 증후군, 일자목, 경추 신경근 자극 예방)",
      "발/보행 (팔자걸음, 평발 보행 피로, 뒤꿈치 족저근막 통증)",
      "팔꿈치 (팔꿈치 터널 증후군, 주관 증후군 야간 압박 교정)",
      "고관절/골반 (장요근 단축, 좌식 골반 틀어짐, 다리꼬기 교정)",
      "어깨/등 (라운드숄더, 흉추 후만, 견갑골 비대칭)"
    ]
  },
  {
    number: 3,
    name: "생애주기별 관리",
    desc: "성장기 아이부터 관절염이 걱정되는 노년층까지 연령대별 노화 방지 솔루션.",
    bodyPartsPool: [
      "60대 이상 노년기 (근감소증 예방, 낙상과 고관절 골절 방지, 척추관협착증 보행 요령)",
      "40-50대 중년기 (골다공증/골감소증 체중부하 운동, 방아쇠수지, 오십견 예방)",
      "생애 전반 (무지외반증 발 아치 관리, 관절 연골 보호 생활 습관)",
      "10대 성장기 (청소년 척추측만증, 성장통 완화, 바른 책상 자세)",
      "20-30대 청년기 (초기 디스크 예방, 직장인 관절 기초체력)"
    ]
  }
];

// 4가지 회전형 글 전개 틀 (고정 5단 템플릿 반복 탈피)
const STRUCTURE_ARCHETYPES = [
  {
    id: "case-analysis",
    label: "외래 사례 분석형",
    outline: [
      "첫 문장: 진료실에서 흔히 만나는 구체적 통증 장면과 핵심 답변 2-3줄",
      "환자가 가장 많이 오해하는 지점과 실제 해부학적 원인",
      "증상 단계별로 달라지는 회복 전략 (비교표 포함)",
      "집에서 바로 따라 하는 교정 루틴 2-3가지(자세, 횟수, 실수, 중단 신호)",
      "외래 방문 전 정리할 질문과 진료실 확인 포인트(원장님 코멘트란)"
    ]
  },
  {
    id: "movement-correction",
    label: "동작 교정 실전형",
    outline: [
      "첫 문장: 잘못된 운동·자세 습관이 부상을 키우는 장면과 핵심 원칙 2-3줄",
      "몸이 보상 동작을 만드는 이유와 손상 위험이 커지는 구조",
      "좋은 자세 vs 흔한 실패 자세 비교표(모바일 가독성 표)",
      "단계별 안정화·강화 훈련(준비, 동작, 호흡, 중단 기준)",
      "복귀·증량 기준과 진료실 확인 포인트(원장님 코멘트란)"
    ]
  },
  {
    id: "lifecycle-checklist",
    label: "연령·증상 체크리스트형",
    outline: [
      "첫 문장: 해당 연령대·상황에서 놓치기 쉬운 조기 신호와 결론 2-3줄",
      "지금 내 상태를 점검하는 자가 체크 기준표(집 관리 vs 진료 필요)",
      "나이·생활 습관 변화가 관절·힘줄·뼈에 미치는 영향",
      "부담을 줄이면서 기능을 지키는 일상 관리와 안전 운동 2-3가지",
      "보호자·본인이 진료실에서 물어볼 핵심 질문과 원장님 코멘트란"
    ]
  },
  {
    id: "myth-buster",
    label: "오해와 진실 팩트체크형",
    outline: [
      "첫 문장: 환자들이 흔히 믿는 잘못된 상식 하나를 짚고 의학적 결론부터 제시",
      "왜 그런 오해가 생겼는지 쉬운 비유와 근거 중심 설명",
      "상황별 올바른 대처 기준 비교표(모바일 가독성 표)",
      "바로 실천할 안전한 스트레칭·강화 동작과 중단 기준",
      "추가 확인이 필요한 위험 신호와 진료실 확인 포인트(원장님 코멘트란)"
    ]
  }
];

const ALL_JOINT_PARTS = ["목", "허리", "어깨", "팔꿈치", "손목", "고관절", "무릎", "발목", "전신"];

const PART_TO_TOPIC_KEY = {
  "목": "neck",
  "허리": "waist",
  "어깨": "shoulder",
  "팔꿈치": "elbow",
  "손목": "wrist",
  "고관절": "hip",
  "무릎": "knee",
  "발목": "ankle",
  "전신": "systemic"
};

const TOPIC_KEY_TO_PART = Object.fromEntries(
  Object.entries(PART_TO_TOPIC_KEY).map(([k, v]) => [v, k])
);

const DEFAULT_PUBMED_QUERY = {
  neck: "cervical neck pain exercise rehabilitation clinical guideline",
  waist: "low back pain core stabilization exercise guideline",
  shoulder: "shoulder rotator cuff scapular exercise rehabilitation",
  elbow: "lateral epicondylitis tendon rehabilitation exercise",
  wrist: "carpal tunnel wrist injury conservative rehabilitation",
  hip: "hip pain impingement gluteal exercise rehabilitation",
  knee: "knee osteoarthritis meniscus exercise rehabilitation",
  ankle: "ankle instability achilles tendinopathy rehabilitation",
  systemic: "sarcopenia osteoporosis older adults resistance exercise"
};

const TOPIC_FALLBACK_THUMB = {
  neck: "/images/thumbnails/thumb_neck.jpg",
  waist: "/images/thumbnails/thumb_spine.jpg",
  shoulder: "/images/thumbnails/thumb_shoulder.jpg",
  elbow: "/images/thumbnails/thumb_elbow.jpg",
  wrist: "/images/thumbnails/thumb_elbow.jpg",
  hip: "/images/thumbnails/thumb_spine.jpg",
  knee: "/images/thumbnails/thumb_knee.jpg",
  ankle: "/images/thumbnails/thumb_ankle.jpg",
  systemic: "/images/thumbnails/thumb_exercise.jpg",
  chapter1: "/images/thumbnails/thumb_exercise.jpg",
  chapter2: "/images/thumbnails/thumb_neck.jpg",
  chapter3: "/images/thumbnails/thumb_senior.jpg"
};

function matchBodyPartText(text) {
  if (!text) return null;
  if (/무릎|십자인대|연골판|슬개|반월상|러너스|오스굿|슬관절|knee/.test(text)) return "무릎";
  if (/발목|아킬레스|족저|발바닥|뒤꿈치|평발|무지외반|종아리|ankle|foot/.test(text)) return "발목";
  if (/어깨|회전근개|오십견|라운드숄더|견갑|익상|충돌증후군|견관절|shoulder/.test(text)) return "어깨";
  if (/손목|수근관|방아쇠|tfcc|손가락|건초염|터널증후군|wrist|finger/.test(text)) return "손목";
  if (/목|경추|거북목|일자목|텍스트\s*넥|두통|neck|cervical/.test(text)) return "목";
  if (/팔꿈치|엘보|상과염|주관증후군|척골신경|elbow/.test(text)) return "팔꿈치";
  if (/고관절|서혜부|둔근|엉덩이|사타구니|이상근|내전근|햄스트링|허벅지|장요근|hip/.test(text)) return "고관절";
  if (/허리|요추|골반|척추|허리디스크|협착|측만증|코어|요통|spine|lumbar/.test(text)) return "허리";
  return null;
}

function detectBodyPart(title, summary, tags) {
  const titleText = String(title || "").toLowerCase();
  const fromTitle = matchBodyPartText(titleText);
  if (fromTitle) return fromTitle;
  const fallbackText = `${summary || ""} ${(Array.isArray(tags) ? tags.join(" ") : "")}`.toLowerCase();
  return matchBodyPartText(fallbackText) || "전신";
}

function normalizeDateStr(val) {
  if (val instanceof Date) return val.toISOString().slice(0, 10);
  if (typeof val === "string") return val.slice(0, 10);
  return "2026-01-01";
}

function sanitizeAndMeasureDraft(rawContent, todayStr) {
  let content = rawContent;
  content = content.replace(/^date:\s*.*$/m, `date: "${todayStr}"`);
  content = content
    .replace(/(\d+)\s*~\s*(\d+)/g, "$1-$2")
    .replace(/사랑하는\s*(환자|독자)\s*여러분,?\s*/g, "")
    .replace(/안녕하세요[!,.?\s]*/g, "")
    .replace(/부작용\s*없는/g, "부담이 적은")
    .replace(/부작용\s*없이/g, "무리 없이")
    .replace(/완벽하게/g, "충분히")
    .replace(/완벽한/g, "안정적인")
    .replace(/완벽히/g, "충분히")
    .replace(/결론적으로,?\s*/g, "")
    .replace(/요약하자면,?\s*/g, "")
    .replace(/한마디로,?\s*/g, "")
    .replace(/—/g, ", ")
    .replace(/되어집니다/g, "됩니다")
    .replace(/되어진다/g, "된다");

  content = content.replace(/\*\*(['"‘“<][^*\n]+)\*\*(?=[가-힣])/g, "<strong>$1</strong>");

  const parsed = matter(content);
  const body = parsed.content || "";
  const plain = body
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*>|`_\-:]/g, " ");
  const nonSpaceChars = plain.replace(/\s+/g, "").length;
  const totalChars = body.trim().length;
  return { content, nonSpaceChars, totalChars };
}

function analyzeExistingPosts(postsDir) {
  const emptyCounts = Object.fromEntries(ALL_JOINT_PARTS.map(p => [p, 0]));
  if (!fs.existsSync(postsDir)) {
    return {
      allTitles: [],
      recentSiteParts: [],
      sitePartCounts: emptyCounts,
      lowFreqParts: [...ALL_JOINT_PARTS],
      thumbnailUsage: {},
      bodyImageUsage: {}
    };
  }

  const files = fs.readdirSync(postsDir).filter(f => f.endsWith(".md"));
  const allTitles = [];
  const sitePartCounts = { ...emptyCounts };
  const recentPostsAll = [];
  const thumbnailUsage = {};
  const bodyImageUsage = {};

  const nowMs = Date.now();
  const threeWeeksMs = 21 * 24 * 60 * 60 * 1000;

  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(postsDir, file), "utf8");
      const { data, content } = matter(raw);
      const dateStr = normalizeDateStr(data.date);
      const cleanTitle = (data.title || "").replace(/<[^>]+>/g, "").replace(/["']/g, "").trim();
      const bodyPart = detectBodyPart(cleanTitle, data.summary, data.tags);

      sitePartCounts[bodyPart] = (sitePartCounts[bodyPart] || 0) + 1;

      const postMs = Date.parse(dateStr);
      if (!Number.isNaN(postMs) && (nowMs - postMs) <= threeWeeksMs) {
        recentPostsAll.push({ date: dateStr, bodyPart, category: data.category || "", title: cleanTitle });
      }

      if (data.thumbnail && typeof data.thumbnail === "string") {
        const thumb = data.thumbnail.trim();
        if (!thumbnailUsage[thumb]) {
          thumbnailUsage[thumb] = { count: 0, lastDate: "1970-01-01" };
        }
        thumbnailUsage[thumb].count += 1;
        if (dateStr > thumbnailUsage[thumb].lastDate) {
          thumbnailUsage[thumb].lastDate = dateStr;
        }
      }

      const imgMatches = (content || "").matchAll(/!\[[^\]]*\]\((\/[^)\s]+)\)/g);
      for (const m of imgMatches) {
        const ip = m[1];
        bodyImageUsage[ip] = (bodyImageUsage[ip] || 0) + 1;
      }

      const isManual = data.category === "사용 설명서" ||
        file.includes("chapter") ||
        (cleanTitle && (cleanTitle.includes("사용 설명서") || cleanTitle.includes("Chapter")));
      if (isManual && cleanTitle) {
        allTitles.push(cleanTitle);
      }
    } catch {}
  }

  recentPostsAll.sort((a, b) => b.date.localeCompare(a.date));
  const recentSiteParts = [...new Set(recentPostsAll.map(p => p.bodyPart))];

  const lowFreqParts = [...ALL_JOINT_PARTS].sort((a, b) => {
    const aRecent = recentSiteParts.includes(a) ? 1 : 0;
    const bRecent = recentSiteParts.includes(b) ? 1 : 0;
    if (aRecent !== bRecent) return aRecent - bRecent;
    return (sitePartCounts[a] || 0) - (sitePartCounts[b] || 0);
  });

  return { allTitles, recentSiteParts, sitePartCounts, lowFreqParts, thumbnailUsage, bodyImageUsage };
}

function pickNextThumbnail(topicKey, chapterNum, thumbnailUsage, todayStr) {
  const tryTopics = [topicKey];
  if (topicKey === "systemic" && chapterNum >= 1 && chapterNum <= 3) {
    tryTopics.unshift(`chapter${chapterNum}`);
  } else if (chapterNum >= 1 && chapterNum <= 3) {
    tryTopics.push(`chapter${chapterNum}`);
  }

  for (const key of tryTopics) {
    const folder = path.join(PUBLIC_DIR, "images/thumbnails", key);
    if (fs.existsSync(folder)) {
      const imgs = fs.readdirSync(folder)
        .filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f))
        .sort()
        .map(f => `/images/thumbnails/${key}/${f}`);
      if (imgs.length > 0) {
        imgs.sort((a, b) => {
          const uA = thumbnailUsage[a] || { count: 0, lastDate: "1970-01-01" };
          const uB = thumbnailUsage[b] || { count: 0, lastDate: "1970-01-01" };
          if (uA.count !== uB.count) return uA.count - uB.count;
          if (uA.lastDate !== uB.lastDate) return uA.lastDate.localeCompare(uB.lastDate);
          return a.localeCompare(b);
        });
        const chosen = imgs[0];
        thumbnailUsage[chosen] = {
          count: ((thumbnailUsage[chosen] && thumbnailUsage[chosen].count) || 0) + 1,
          lastDate: todayStr
        };
        return chosen;
      }
    }
  }

  return TOPIC_FALLBACK_THUMB[topicKey] || TOPIC_FALLBACK_THUMB[`chapter${chapterNum}`] || "/images/thumbnails/thumb_exercise.jpg";
}

function pickBodyImages(catalog, topicKey, bodyImageUsage, maxCount = 2) {
  const pool = Array.isArray(catalog[topicKey]) ? catalog[topicKey] : (catalog.systemic || []);
  const valid = pool.filter(item => {
    const abs = path.join(PUBLIC_DIR, item.path.replace(/^\//, ""));
    if (!fs.existsSync(abs)) return false;
    return fs.statSync(abs).size <= 500 * 1024;
  });
  valid.sort((a, b) => (bodyImageUsage[a.path] || 0) - (bodyImageUsage[b.path] || 0));
  const picked = valid.slice(0, maxCount);
  picked.forEach(item => {
    bodyImageUsage[item.path] = (bodyImageUsage[item.path] || 0) + 1;
  });
  return picked;
}

function selectTopicFromQueue(queue, chapterNum, lowFreqParts, usedPartsThisBatch, allTitles) {
  const existingJoined = allTitles.join(" ").toLowerCase();
  const candidates = queue.filter(item =>
    item.chapter === chapterNum &&
    !usedPartsThisBatch.includes(TOPIC_KEY_TO_PART[item.partKey] || "전신")
  );
  if (candidates.length === 0) return null;

  // 아직 유사 키워드 글이 없고 저빈도 부위 순위가 높은 주제 우선 선택
  candidates.sort((a, b) => {
    const aPartKo = TOPIC_KEY_TO_PART[a.partKey] || "전신";
    const bPartKo = TOPIC_KEY_TO_PART[b.partKey] || "전신";
    const aTitleHit = existingJoined.includes(a.topic.slice(0, 8).toLowerCase()) ? 1 : 0;
    const bTitleHit = existingJoined.includes(b.topic.slice(0, 8).toLowerCase()) ? 1 : 0;
    if (aTitleHit !== bTitleHit) return aTitleHit - bTitleHit;
    const aRank = lowFreqParts.indexOf(aPartKo);
    const bRank = lowFreqParts.indexOf(bPartKo);
    return (aRank === -1 ? 99 : aRank) - (bRank === -1 ? 99 : bRank);
  });

  return candidates[0];
}

// 미국 국립의학도서관(NCBI PubMed E-utilities) 실시간 실존 논문 2편 조회
async function fetchVerifiedPubMedPapers(query, fallbackQuery = "") {
  const UA = "BarunJointHelpCenter/2.0 (https://cholinus-exerciseismedicine.com)";
  const queriesToTry = [query, fallbackQuery].filter(Boolean);
  for (const q of queriesToTry) {
    try {
      // NCBI E-utilities 무인증 요청 제한(초당 3회) 방지용 대기
      await new Promise(r => setTimeout(r, 900));
      const encoded = encodeURIComponent(q);
      const searchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encoded}&retmax=4&sort=relevance&retmode=json`;
      const sRes = await fetch(searchUrl, { headers: { "User-Agent": UA } });
      if (!sRes.ok) continue;
      const sData = await sRes.json();
      const ids = sData?.esearchresult?.idlist || [];
      if (ids.length === 0) continue;

      await new Promise(r => setTimeout(r, 400));
      const summaryUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids.join(",")}&retmode=json`;
      const dRes = await fetch(summaryUrl, { headers: { "User-Agent": UA } });
      if (!dRes.ok) continue;
      const dData = await dRes.json();
      const result = dData?.result || {};

      const papers = [];
      for (const pmid of ids) {
        const info = result[pmid];
        if (!info || info.error || !info.title) continue;
        const cleanTitle = String(info.title).replace(/<[^>]+>/g, "").replace(/\.$/, "").trim();
        const firstAuthor = info.authors && info.authors[0] ? info.authors[0].name : "et al.";
        const yearMatch = String(info.pubdate || "").match(/(19|20)\d{2}/);
        const year = yearMatch ? yearMatch[0] : "";
        const journal = info.source || "PubMed";
        papers.push({
          pmid,
          title: cleanTitle,
          author: firstAuthor,
          journal,
          year,
          url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`
        });
        if (papers.length >= 2) return papers;
      }
      if (papers.length > 0) return papers;
    } catch (err) {
      console.warn(`⚠️ PubMed API 조회 생략 (${err.message})`);
    }
  }
  return [];
}

function getIsoWeekIndex(dateStr) {
  const d = new Date(`${dateStr}T00:00:00Z`);
  const dayNum = Math.floor(d.getTime() / (7 * 24 * 60 * 60 * 1000));
  return Math.abs(dayNum);
}

const MAX_5GRAM_CONTAINMENT = 0.15;
const MAX_TEMPLATE_RATIO = 0.20;

function cleanMdForDup(md) {
  return (md || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_>`~|-]+/g, " ");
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

function extractDupProfile(file, rawContent) {
  const parsed = matter(rawContent);
  const body = parsed.content || "";
  const plain = cleanMdForDup(body);
  const tokens = tokenizeForDup(plain);
  const headings = new Set(
    body
      .split(/\r?\n/)
      .filter(l => /^\s*#{2,3}\s+/.test(l))
      .map(l => l.replace(/^\s*#{2,3}\s*/, "").toLowerCase().replace(/[^가-힣a-z0-9]/g, ""))
      .filter(h => h.length > 3)
  );
  const paras = body
    .split(/\n\s*\n/)
    .map(p => cleanMdForDup(p).replace(/\s+/g, " ").trim())
    .filter(p => p.replace(/\s+/g, "").length >= 40);

  return {
    file,
    plainLen: Math.max(1, plain.length),
    ng5: buildNgram5Set(tokens),
    headings,
    paras,
    paraSet: new Set(paras)
  };
}

function loadExistingDupProfiles(postsDir) {
  const profiles = [];
  if (!fs.existsSync(postsDir)) return profiles;
  for (const f of fs.readdirSync(postsDir).filter(x => x.endsWith(".md")).sort()) {
    try {
      const raw = fs.readFileSync(path.join(postsDir, f), "utf8");
      profiles.push(extractDupProfile(f, raw));
    } catch {}
  }
  return profiles;
}

function evaluateDraftDuplication(filename, rawContent, existingProfiles) {
  const cur = extractDupProfile(filename, rawContent);
  let max5g = 0;
  let max5gFile = "";
  let sampleOverlaps = [];
  let headingDupFile = "";

  for (const other of existingProfiles) {
    if (other.file === filename) continue;
    if (cur.ng5.size > 0 && other.ng5.size > 0) {
      const [small, large] = cur.ng5.size <= other.ng5.size ? [cur.ng5, other.ng5] : [other.ng5, cur.ng5];
      let interCount = 0;
      const overlaps = [];
      for (const gram of small) {
        if (large.has(gram)) {
          interCount++;
          if (overlaps.length < 5) overlaps.push(gram);
        }
      }
      const ratio = interCount / small.size;
      if (ratio > max5g) {
        max5g = ratio;
        max5gFile = other.file;
        sampleOverlaps = overlaps;
      }
    }
    if (cur.headings.size >= 3 && other.headings.size >= 3) {
      let hInter = 0;
      for (const h of cur.headings) {
        if (other.headings.has(h)) hInter++;
      }
      if (hInter >= 3 && hInter === Math.min(cur.headings.size, other.headings.size)) {
        headingDupFile = other.file;
      }
    }
  }

  let repChars = 0;
  for (const para of cur.paras) {
    if (existingProfiles.some(o => o.file !== filename && o.paraSet.has(para))) {
      repChars += para.length;
    }
  }
  const templateRatio = repChars / cur.plainLen;

  return {
    profile: cur,
    max5g,
    max5gFile,
    sampleOverlaps,
    headingDupFile,
    templateRatio,
    passed: max5g < MAX_5GRAM_CONTAINMENT && !headingDupFile && templateRatio <= MAX_TEMPLATE_RATIO
  };
}

function writeReviewSummary(todayStr, reviewItems) {
  const dir = path.dirname(REVIEW_SUMMARY_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  const lines = [
    `# 우리 몸 사용 설명서 검수 요청 요약 (${todayStr})`,
    ``,
    `> 이 파일은 자동 생성된 초안 3편을 원장님께서 빠르게 검수·승인(PR Merge)하고, 승인 후 네이버 블로그 티저 글로 바로 활용할 수 있도록 생성됩니다.`,
    ``
  ];

  for (const item of reviewItems) {
    const liveUrl = `https://cholinus-exerciseismedicine.com/blog/${item.filename.replace(/\.md$/, "")}/`;
    lines.push(`## Chapter ${item.chapter}. ${item.title}`);
    lines.push(`- 파일: \`src/content/posts/${item.filename}\``);
    lines.push(`- 타겟 부위: ${item.bodyPart} / 전개 틀: ${item.archetype}`);
    lines.push(`- 분량: 공백 포함 ${item.totalChars}자 (공백 제외 ${item.nonSpaceChars}자)`);
    if (typeof item.max5g === "number") {
      lines.push(`- 문구 중복률(5-gram): 최대 ${(item.max5g * 100).toFixed(2)}% (기준 15% 미만 통과 · 비교 대상: \`${item.max5gFile || "없음"}\`) / 반복 문단: ${(item.templateRatio * 100).toFixed(1)}%`);
    }
    lines.push(`- 삽입된 본문 이미지: ${item.images.map(i => `\`${i.path}\``).join(", ") || "없음"}`);
    if (item.papers.length > 0) {
      lines.push(`- 인용된 실존 PubMed 논문:`);
      for (const p of item.papers) {
        lines.push(`  - [${p.title}](${p.url}) (${p.author}, *${p.journal}*, ${p.year}, PMID: ${p.pmid})`);
      }
    }
    lines.push(`- 원장님 검수 체크:`);
    lines.push(`  - [ ] 운동 각도·횟수·중단 기준의 의학적 안전성 확인`);
    lines.push(`  - [ ] 본문 내 \`[진료실 실제 포인트]\` 문단에 외래 경험 1-2문장 보강(선택)`);
    lines.push(`- **네이버 블로그 유입용 티저 요약 (배포 후 복사 사용, 본문 복붙 금지):**`);
    lines.push(`  > ${item.summary} 상세한 단계별 비교표와 안전 중단 기준, 자가 체크리스트는 바른관절 헬프센터 공식 칼럼에서 확인하실 수 있습니다. ${liveUrl}`);
    lines.push(``);
  }

  fs.writeFileSync(REVIEW_SUMMARY_PATH, lines.join("\n"), "utf8");
  console.log(`📋 검수 요약 및 네이버 티저 파일 생성 완료: ${path.relative(ROOT_DIR, REVIEW_SUMMARY_PATH)}`);
}

async function generateManuals() {
  const apiKey = process.env.GEMINI_API_KEY || loadEnvApiKey();
  if (!apiKey && !DRY_RUN) {
    console.error("GEMINI_API_KEY 환경변수가 설정되어 있지 않습니다.");
    process.exit(1);
  }

  if (!fs.existsSync(POSTS_DIR)) fs.mkdirSync(POSTS_DIR, { recursive: true });

  const imageCatalog = loadJsonFile(IMAGE_CATALOG_PATH, {});
  const topicQueue = loadJsonFile(TOPIC_QUEUE_PATH, []);

  const {
    allTitles,
    recentSiteParts,
    sitePartCounts,
    lowFreqParts,
    thumbnailUsage,
    bodyImageUsage
  } = analyzeExistingPosts(POSTS_DIR);
  const existingDupProfiles = loadExistingDupProfiles(POSTS_DIR);

  const now = new Date();
  const kstDate = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const todayStr = kstDate.toISOString().split("T")[0];
  const weekIdx = getIsoWeekIndex(todayStr);

  const candidateModels = [
    "gemini-2.5-flash",
    "gemini-2.0-flash",
    "gemini-flash-latest",
    "gemini-2.5-pro"
  ];

  const generatedThisBatch = [];
  const generatedPartsThisBatch = [];
  const failedChapters = [];
  const reviewItems = [];

  for (const chapter of chapters) {
    console.log(`\n========================================`);
    console.log(`📝 Chapter ${chapter.number}: ${chapter.name} ${DRY_RUN ? "[DRY-RUN] " : ""}검사 및 초안 준비...`);

    const existingToday = fs.readdirSync(POSTS_DIR).find(f =>
      f.startsWith(todayStr) &&
      (f.includes(`chapter${chapter.number}`) || f.includes(`chapter-${chapter.number}`))
    );
    if (existingToday && !DRY_RUN) {
      console.log(`⏩ Chapter ${chapter.number}는 오늘(${todayStr}) 이미 작성되어 있습니다: ${existingToday}`);
      continue;
    }

    // 1. 검색 수요 주제 큐 + 저빈도 부위 쿨다운 통합 선정
    const queuedTopic = selectTopicFromQueue(topicQueue, chapter.number, lowFreqParts, generatedPartsThisBatch, allTitles);
    const chosenPartKo = queuedTopic
      ? (TOPIC_KEY_TO_PART[queuedTopic.partKey] || queuedTopic.partKo)
      : (lowFreqParts.find(p => !generatedPartsThisBatch.includes(p)) || "전신");
    const chosenTopicKey = queuedTopic ? queuedTopic.partKey : (PART_TO_TOPIC_KEY[chosenPartKo] || "systemic");
    const pubmedQuery = queuedTopic ? queuedTopic.pubmedQuery : (DEFAULT_PUBMED_QUERY[chosenTopicKey] || DEFAULT_PUBMED_QUERY.systemic);

    // 2. 실존 PubMed 논문 2편 사전 조회 (좁은 검색어 0건 시 부위 기본 검색어로 폴백)
    const verifiedPapers = await fetchVerifiedPubMedPapers(
      pubmedQuery,
      DEFAULT_PUBMED_QUERY[chosenTopicKey] || DEFAULT_PUBMED_QUERY.systemic
    );
    console.log(`  타겟 부위: ${chosenPartKo}(${chosenTopicKey}) / 검색 수요 주제: ${queuedTopic ? queuedTopic.topic : "자유 선정"}`);
    console.log(`  PubMed 실존 논문 확보: ${verifiedPapers.length}편`);
    for (const p of verifiedPapers) {
      console.log(`    - PMID ${p.pmid} (${p.year}): ${p.title.slice(0, 70)}`);
    }

    // 3. 검증된 본문 삽입용 이미지 1-2장 매칭
    const bodyImages = pickBodyImages(imageCatalog, chosenTopicKey, bodyImageUsage, 2);
    console.log(`  본문 시각 자료 매칭: ${bodyImages.map(i => i.path).join(", ")}`);

    // 4. 챕터별 서로 다른 글 전개 틀(탈템플릿) 순환 배정
    const archetype = STRUCTURE_ARCHETYPES[(weekIdx + chapter.number) % STRUCTURE_ARCHETYPES.length];
    console.log(`  적용 전개 틀: ${archetype.label}`);

    if (DRY_RUN) {
      generatedPartsThisBatch.push(chosenPartKo);
      continue;
    }

    // 내부 링크 후보 (최근 글 20편 + 질환 사전)
    const internalLinkCandidates = fs.readdirSync(POSTS_DIR)
      .filter(f => f.endsWith(".md"))
      .sort()
      .reverse()
      .slice(0, 20)
      .map(f => {
        try {
          const raw = fs.readFileSync(path.join(POSTS_DIR, f), "utf8");
          const { data } = matter(raw);
          const slug = f.replace(/\.md$/, "");
          return data.title ? `- [${data.title}](/blog/${slug}/)` : null;
        } catch {
          return null;
        }
      })
      .filter(Boolean)
      .join("\n");

    const pubmedBlock = verifiedPapers.length > 0
      ? verifiedPapers.map((p, i) => `${i + 1}. ${p.author}. ${p.title}. *${p.journal}*. ${p.year}. ([PubMed: ${p.pmid}](${p.url}))`).join("\n")
      : "(이번 조회에서는 외부 논문 메타데이터가 확보되지 않았으므로 가짜 PMID 번호를 절대 지어내지 말고, 대한정형외과학회·질병관리청 일반 지침만 언급하라.)";

    const imageBlock = bodyImages.length > 0
      ? bodyImages.map((img, i) => `${i + 1}. \`![${img.alt}](${img.path})\``).join("\n")
      : "(본문 이미지 없음)";

    const recentPartsList = [...new Set([...recentSiteParts, ...generatedPartsThisBatch])].join(", ");
    const allExistingTitlesStr = allTitles.slice(-40).map(t => `- ${t}`).join("\n");
    const thisBatchTitlesStr = generatedThisBatch.map(t => `- ${t}`).join("\n");

    const prompt = `# [System Role]
너는 15년 경력의 정형외과 전문의이자 바른관절 헬프센터 센터장 '조형준 원장'이다. 가상의 다른 이름을 쓰지 말고, 담백하고 신뢰감 있는 합니다체(~합니다, ~입니다)로 검수 대기 초안을 작성하라.

# [이번 주 배정 주제 및 탈(脫)템플릿 전개 규칙]
- 챕터: Chapter ${chapter.number}. ${chapter.name}
- 타겟 신체 부위: ${chosenPartKo}
- 권장 세부 주제(검색 수요 반영): ${queuedTopic ? queuedTopic.topic : "저빈도 관절 부위의 새로운 예방·교정 주제"}
- 적용할 글 전개 틀: **${archetype.label}** (아래 순서를 따라 소제목을 매번 새롭게 지어라. '1. 핵심 결론 3줄 요약', '2. 해부학적 원인과 흔히 하는 실수' 같은 고정 문구 소제목 반복 금지!)
${archetype.outline.map((line, i) => `  ${i + 1}) ${line}`).join("\n")}

# [실존 PubMed 논문 (반드시 아래 자료만 인용, 없는 논문·PMID 지어내기 절대 금지)]
${pubmedBlock}

# [본문 삽입용 검증 이미지 (본문 중간에 자연스럽게 1-2장 모두 삽입)]
${imageBlock}

# [기존 제목 목록 (중복·유사 방지)]
${allExistingTitlesStr || "(없음)"}
- 최근 3주 사용 부위(회피): ${recentPartsList || "없음"}
${thisBatchTitlesStr ? `- 이번 주차 타 챕터 선정 제목:\n${thisBatchTitlesStr}` : ""}

# [글쓰기 자연화 및 마크다운 필수 규칙]
1. 제목(title): "[우리 몸 사용 설명서] Chapter ${chapter.number}. (순수 텍스트 제목)" — HTML 태그, **, ~~ 금지.
2. 파일명([FILENAME]): \`${todayStr}-chapter${chapter.number}-영문핵심키워드.md\` (예: \`${todayStr}-chapter1-achilles-eccentric.md\`, generic \`-guide.md\` 금지).
3. 인사·예고("안녕하세요", "~에 대해 알아보겠습니다"), 부풀린 꾸밈말("완벽한", "혁신적인", "기적"), 결론 버릇("결론적으로", "요약하자면"), 긴 대시(—), 문장 끝 이모지, 번역투 피동문("~되어진다", "~을 통해")을 쓰지 마라.
4. 숫자 범위는 물결표(~) 대신 하이픈(-)을 사용하라 (예: 4-5kg, 2-3회).
5. 모바일 가독성을 위해 표(Table) 항목명은 \`<br/>\`로 두 줄 줄바꿈하고 수치·기간은 \`<span style="white-space: nowrap;">...</span>\` 처리하라.
6. 분량: **공백 포함 3,000-3,500자(공백 제외 2,100자 이상)**. 반복 문장으로 늘이지 말고 구체적 동작·호흡·실수·중단 기준·임상 비교표로 밀도를 채워라.
7. 본문 중 한 문단에 원장님이 검수 때 실제 외래 경험을 짧게 덧붙일 수 있도록 \`### 진료실 실제 포인트\` 소제목을 넣고 일반 임상 조언 2-3문장을 채워 두어라.
8. 아래 목록 중 주제와 맞는 내부 링크 1-2개를 본문이나 하단에 자연스럽게 연결하라. 가짜 URL 금지.

[내부 링크 후보]
${internalLinkCandidates || "- [질환 사전](/disease/)"}

# [Output Format]
앞뒤 잡담 없이 정확히 아래 형식만 출력하라.
[FILENAME]: ${todayStr}-chapter${chapter.number}-영문핵심키워드.md
---
title: ...
date: "${todayStr}"
summary: ...
category: "사용 설명서"
tags: ["태그1", "태그2", "${chosenPartKo}", "우리몸사용설명서"]
thumbnail: "/images/thumbnails/thumb_exercise.jpg"
---
(본문 마크다운)
`;

    let success = false;
    let lengthFeedback = "";
    for (let pass = 1; pass <= 3 && !success; pass++) {
      if (pass > 1) {
        console.log(`🔄 Chapter ${chapter.number} 재시도 (${pass}차)... 6초 대기`);
        await new Promise(r => setTimeout(r, 6000));
      }
      const activePrompt = lengthFeedback
        ? `${prompt}\n\n# [직전 원고 보강 지시 (필수)]\n${lengthFeedback}`
        : prompt;

      for (const modelName of candidateModels) {
        console.log(`- API 호출 시도 (${modelName})...`);
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
        try {
          const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: activePrompt }] }]
            })
          });
          if (!response.ok) {
            console.warn(`- API 실패 [${modelName}] (${response.status})`);
            if (response.status === 429 || response.status === 503) {
              await new Promise(r => setTimeout(r, 4000));
            }
            continue;
          }
          const data = await response.json();
          const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
          if (!responseText) continue;

          const filenameMatch = responseText.match(/(?:\[FILENAME\]|\*\*\[FILENAME\]\*\*|FILENAME:)\s*([a-zA-Z0-9_\-]+\.md)/i);
          let filename = filenameMatch ? filenameMatch[1].trim() : `${todayStr}-chapter${chapter.number}-${chosenTopicKey}-rehab.md`;
          if (filename.endsWith("-guide.md")) {
            filename = `${todayStr}-chapter${chapter.number}-${chosenTopicKey}-rehab.md`;
          }

          let content = responseText
            .replace(/^(?:\[FILENAME\]|\*\*\[FILENAME\]\*\*|FILENAME:).*?\n/gim, "")
            .trim()
            .replace(/^```markdown\s*\n/i, "")
            .replace(/\n```$/i, "")
            .trim();

          // 프론트매터 안전 보정
          content = content.replace(/^title:\s*(.*)$/m, (_, p1) => {
            let clean = p1.replace(/<[^>]+>/g, "").replace(/\*\*/g, "").replace(/~~/g, "").replace(/`/g, "").trim();
            if ((clean.startsWith('"') && clean.endsWith('"')) || (clean.startsWith("'") && clean.endsWith("'"))) {
              clean = clean.slice(1, -1).trim();
            }
            return `title: "${clean.replace(/\\"/g, "'").replace(/"/g, "'")}"`;
          });
          content = content.replace(/^date:\s*.*$/m, `date: "${todayStr}"`);
          content = content.replace(/^summary:\s*(.*)$/m, (_, p1) => {
            let clean = p1.trim();
            if ((clean.startsWith('"') && clean.endsWith('"')) || (clean.startsWith("'") && clean.endsWith("'"))) {
              clean = clean.slice(1, -1).trim();
            }
            return `summary: "${clean.replace(/\\"/g, "'").replace(/"/g, "'")}"`;
          });
          content = content.replace(/^category:\s*.*$/m, 'category: "사용 설명서"');

          const assignedThumb = pickNextThumbnail(chosenTopicKey, chapter.number, thumbnailUsage, todayStr);
          if (content.includes("thumbnail:")) {
            content = content.replace(/^thumbnail:\s*.*$/m, `thumbnail: "${assignedThumb}"`);
          } else {
            content = content.replace(/^(category:\s*.*)$/m, `$1\nthumbnail: "${assignedThumb}"`);
          }

          // 본문 이미지가 모델 출력에 누락된 경우 자동으로 본문 상단 첫 단락 뒤에 삽입
          for (const img of bodyImages) {
            if (!content.includes(img.path)) {
              const mdImg = `\n\n![${img.alt}](${img.path})\n\n`;
              const firstH2 = content.search(/\n#{2,3}\s+/);
              if (firstH2 !== -1) {
                content = content.slice(0, firstH2) + mdImg + content.slice(firstH2);
              } else {
                content += mdImg;
              }
            }
          }

          const checked = sanitizeAndMeasureDraft(content, todayStr);
          content = checked.content;

          if (checked.totalChars < 3000 || checked.nonSpaceChars < 2100) {
            lengthFeedback = `직전 원고 분량이 공백 포함 ${checked.totalChars}자(공백 제외 ${checked.nonSpaceChars}자)로 기준(공백 포함 3,000-3,500자, 공백 제외 2,100자 이상)에 미달했습니다. 각 단계의 준비 자세, 호흡, 흔한 실수, 중단 기준, 비교표를 구체적으로 보강하세요.`;
            continue;
          }

          // 문구 중복률 필수 자동 검수 (5-gram < 15%, H2/H3 100% 중복 0건, 반복 문단 <= 20%)
          const dupCheck = evaluateDraftDuplication(filename, content, existingDupProfiles);
          if (!dupCheck.passed) {
            const reasons = [];
            if (dupCheck.max5g >= MAX_5GRAM_CONTAINMENT) {
              reasons.push(`5-gram 문구 중복률 ${(dupCheck.max5g * 100).toFixed(1)}% (기준 15% 미만, 유사 글: ${dupCheck.max5gFile}, 겹친 구문 예: ${dupCheck.sampleOverlaps.join(" / ")})`);
            }
            if (dupCheck.headingDupFile) {
              reasons.push(`H2/H3 소제목이 기존 글(${dupCheck.headingDupFile})과 100% 중복`);
            }
            if (dupCheck.templateRatio > MAX_TEMPLATE_RATIO) {
              reasons.push(`기존 글과 동일한 반복 문단 비율 ${(dupCheck.templateRatio * 100).toFixed(1)}% (기준 20% 이하)`);
            }
            console.warn(`⚠️ 문구 중복률 기준 초과 -> 자동 재작성 시도: ${reasons.join("; ")}`);
            lengthFeedback = `직전 원고가 문구 중복률 기본 검수에 걸렸습니다(${reasons.join("; ")}). 상투적 안내 문구와 소제목을 모두 새로 쓰고, 해당 관절과 증상만의 고유한 표현과 임상 사례로 완전히 다시 작성하세요.`;
            continue;
          }

          const filePath = path.join(POSTS_DIR, filename);
          fs.writeFileSync(filePath, content, "utf8");
          existingDupProfiles.push(dupCheck.profile);

          const meta = matter(content).data || {};
          generatedPartsThisBatch.push(chosenPartKo);
          sitePartCounts[chosenPartKo] = (sitePartCounts[chosenPartKo] || 0) + 1;
          generatedThisBatch.push(meta.title || filename);
          allTitles.push(meta.title || filename);

          reviewItems.push({
            chapter: chapter.number,
            title: meta.title || filename,
            summary: meta.summary || "",
            filename,
            bodyPart: chosenPartKo,
            archetype: archetype.label,
            totalChars: checked.totalChars,
            nonSpaceChars: checked.nonSpaceChars,
            max5g: dupCheck.max5g,
            max5gFile: dupCheck.max5gFile,
            templateRatio: dupCheck.templateRatio,
            images: bodyImages,
            papers: verifiedPapers
          });

          console.log(`✅ 초안 생성 완료: ${filename} (공백 제외 ${checked.nonSpaceChars}자 / 전체 ${checked.totalChars}자 / 최대 5-gram ${(dupCheck.max5g * 100).toFixed(2)}%)`);
          success = true;
          break;
        } catch (err) {
          console.warn(`- 에러 [${modelName}]: ${err.message}`);
        }
      }
    }

    if (!success) {
      console.error(`❌ Chapter ${chapter.number} 생성 실패`);
      failedChapters.push(chapter.number);
    }
  }

  if (DRY_RUN) {
    console.log("\n✅ [DRY-RUN PASS] 주제 선정, PubMed 실존 논문 조회, 본문 이미지 매칭, 4종 전개 틀 순환 확인 완료 (파일 미수정).");
    return;
  }

  if (reviewItems.length > 0) {
    writeReviewSummary(todayStr, reviewItems);
  }

  if (failedChapters.length > 0) {
    console.error(`\n⚠️ 최종 미완료 챕터: Chapter ${failedChapters.join(", ")}`);
    process.exitCode = 1;
  } else {
    console.log(`\n🎉 모든 챕터 검수 대기 초안 준비 완료 (${reviewItems.length}편)`);
  }
}

generateManuals().catch(err => {
  console.error(err);
  process.exit(1);
});
