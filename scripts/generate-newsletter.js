const fs = require('fs');
const path = require('path');

let matter = null;
try {
  matter = require('gray-matter');
} catch {
  matter = null;
}

let GoogleGenerativeAI = null;
try {
  ({ GoogleGenerativeAI } = require('@google/generative-ai'));
} catch {
  GoogleGenerativeAI = null;
}

// 설정
const BASE_URL = 'https://cholinus-exerciseismedicine.com';
const POSTS_DIR = path.join(__dirname, '../src/content/posts');
const BOOKS_FILE = path.join(__dirname, '../src/content/books/data.json');
const OUTPUT_FILE = path.join(__dirname, '../newsletter-output.html');
const HISTORY_FILE = path.join(__dirname, '../src/content/newsletter-sent-history.json');
const PENDING_FILE = path.join(__dirname, '../newsletter-pending.json');
const RECENT_DAYS = 14; // 최근 2주 우선 기준

// .env.local 로컬 환경변수 자동 로드
const envPath = path.join(__dirname, '../.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach((line) => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const idx = trimmed.indexOf('=');
      if (idx !== -1) {
        const key = trimmed.slice(0, idx).trim();
        const val = trimmed.slice(idx + 1).trim();
        if (!process.env[key]) {
          process.env[key] = val;
        }
      }
    }
  });
}

// 경량 프론트매터 폴백 파서 (gray-matter 미설치 환경 대응)
function parseFrontmatterFallback(fileContents) {
  const match = fileContents.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const data = {};
  if (!match) return { data };
  const lines = match[1].split(/\r?\n/);
  for (const line of lines) {
    const m = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (!m) continue;
    const key = m[1].trim();
    let val = m[2].trim();
    if (val.startsWith('[') && val.endsWith(']')) {
      data[key] = val
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    } else {
      data[key] = val.replace(/^["']|["']$/g, '');
    }
  }
  return { data };
}

function parsePostMatter(fileContents) {
  if (matter) {
    return matter(fileContents);
  }
  return parseFrontmatterFallback(fileContents);
}

// 최신 출간 전자책(센터장 저서) 로드
function loadFeaturedBook() {
  if (!fs.existsSync(BOOKS_FILE)) return null;
  try {
    const raw = JSON.parse(fs.readFileSync(BOOKS_FILE, 'utf8'));
    if (!Array.isArray(raw)) return null;
    const published = raw
      .filter((book) => book && book.status === 'published')
      .sort((a, b) => (b.seriesNumber || 0) - (a.seriesNumber || 0));
    const featured = published[0] || raw[0];
    if (!featured) return null;

    const coverImage = featured.coverImage ? String(featured.coverImage).trim() : '';
    const coverImageUrl = coverImage
      ? coverImage.startsWith('http')
        ? coverImage
        : `${BASE_URL}${coverImage.startsWith('/') ? '' : '/'}${coverImage}`
      : '';
    const stores = Array.isArray(featured.stores) ? featured.stores : [];
    const primaryStore = stores.find((s) => s && s.primary) || stores[0] || null;

    return {
      slug: String(featured.slug || '').trim(),
      title: String(featured.title || '').trim(),
      subtitle: String(featured.subtitle || '').trim(),
      format: String(featured.format || '전자책 (eBook)').trim(),
      hookQuestion: String(featured.hookQuestion || '').trim(),
      shortSummary: String(featured.shortSummary || '').trim(),
      coverAlt: String(featured.coverAlt || featured.title || '센터장 저서 표지').trim(),
      coverImageUrl,
      detailUrl: `${BASE_URL}/books/${String(featured.slug || '').trim()}/`,
      storeName: primaryStore ? String(primaryStore.name || '교보문고').trim() : '',
      storeFormatLabel: primaryStore ? String(primaryStore.formatLabel || 'eBook').trim() : '',
      storeUrl: primaryStore ? String(primaryStore.url || '').trim() : '',
    };
  } catch (err) {
    console.warn('⚠️ 도서 데이터 로드 실패 (전자책 카드 생략):', err.message);
    return null;
  }
}

// 발송 이력 로드
function loadSentHistory() {
  if (!fs.existsSync(HISTORY_FILE)) {
    return { sentSlugs: [], lastManualChapters: [], history: [] };
  }
  try {
    const raw = JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf8'));
    return {
      sentSlugs: Array.isArray(raw.sentSlugs) ? raw.sentSlugs : [],
      lastManualChapters: Array.isArray(raw.lastManualChapters) ? raw.lastManualChapters : [],
      history: Array.isArray(raw.history) ? raw.history : [],
    };
  } catch (err) {
    console.warn('⚠️ 발송 이력 파일 파싱 실패, 빈 이력으로 진행합니다:', err.message);
    return { sentSlugs: [], lastManualChapters: [], history: [] };
  }
}

// HTML 이스케이프
function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// 챕터 식별
function detectChapter(fileName, title) {
  const text = `${fileName} ${title}`.toLowerCase();
  if (text.includes('chapter 4') || text.includes('chapter4') || text.includes('chapter-4')) return 'Chapter 4';
  if (text.includes('chapter 3') || text.includes('chapter3') || text.includes('chapter-3')) return 'Chapter 3';
  if (text.includes('chapter 2') || text.includes('chapter2') || text.includes('chapter-2')) return 'Chapter 2';
  if (text.includes('chapter 1') || text.includes('chapter1') || text.includes('chapter-1')) return 'Chapter 1';
  return '사용 설명서';
}

// 챕터별 배지 색상
function getChapterBadgeStyle(chapter) {
  switch (chapter) {
    case 'Chapter 1':
      return { bg: '#ecfdf5', text: '#047857', label: 'Chapter 1 · 스포츠 부상 예방' };
    case 'Chapter 2':
      return { bg: '#eff6ff', text: '#1d4ed8', label: 'Chapter 2 · 일상 속 바른 자세' };
    case 'Chapter 3':
      return { bg: '#f5f3ff', text: '#6d28d9', label: 'Chapter 3 · 생애주기별 관리' };
    case 'Chapter 4':
      return { bg: '#fef2f2', text: '#b91c1c', label: 'Chapter 4 · 진단·치료 팩트체크' };
    default:
      return { bg: '#f0fdfa', text: '#0f766e', label: '우리 몸 사용 설명서' };
  }
}

// 날짜 파싱 (YYYY-MM-DD -> timestamp)
function parseDateMs(dateStr, fileName) {
  if (dateStr) {
    const parsed = Date.parse(String(dateStr).trim());
    if (!Number.isNaN(parsed)) return parsed;
  }
  const m = fileName.match(/^(\d{4}-\d{2}-\d{2})-/);
  if (m) {
    const parsed = Date.parse(m[1]);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return 0;
}

// 모든 포스트 로드
function loadAllPosts() {
  const fileNames = fs.readdirSync(POSTS_DIR);
  return fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const fileContents = fs.readFileSync(path.join(POSTS_DIR, fileName), 'utf8');
      const { data } = parsePostMatter(fileContents);
      const rawTitle = (data.title || '').replace(/<[^>]+>/g, '').trim();
      const category = (data.category || '').replace(/["']/g, '').trim();
      const tags = Array.isArray(data.tags) ? data.tags : [];
      const isBriefing =
        category === '브리핑' ||
        rawTitle.includes('[센터장 브리핑]') ||
        fileName.toLowerCase().includes('briefing');
      const isManual =
        !isBriefing &&
        (category === '사용 설명서' ||
          fileName.toLowerCase().includes('chapter') ||
          tags.includes('우리몸사용설명서'));
      const slug = fileName.replace(/\.md$/, '');
      const dateMs = parseDateMs(data.date, fileName);
      const thumbnail = data.thumbnail ? String(data.thumbnail).trim() : '';
      const thumbnailUrl = thumbnail
        ? thumbnail.startsWith('http')
          ? thumbnail
          : `${BASE_URL}${thumbnail.startsWith('/') ? '' : '/'}${thumbnail}`
        : '';

      return {
        fileName,
        slug,
        title: rawTitle,
        cleanTitle: rawTitle
          .replace(/^\[센터장 브리핑\]\s*/i, '')
          .replace(/^\[우리 몸 사용 설명서\]\s*/i, '')
          .replace(/^Chapter\s*[1-4]\s*[.:·-]\s*/i, '')
          .trim(),
        summary: (data.summary || '').trim(),
        date: data.date ? String(data.date).trim() : '',
        dateMs,
        category: category || (isManual ? '사용 설명서' : '브리핑'),
        chapter: isManual ? detectChapter(fileName, rawTitle) : null,
        isManual,
        isBriefing,
        thumbnailUrl,
        url: `${BASE_URL}/blog/${slug}/`,
      };
    });
}

// 1. 뉴스레터 3편 선정 (메인 브리핑 1편 + 사용 설명서 2편)
// - 최근 14일 이내 미발송 글 최우선
// - 이미 발송한 글(sentSlugs) 제외
// - 14일 이내 미발송이 없으면 그다음 최근 미발송 글에서 선정
// - 사용 설명서 2편은 Chapter 4 우선 + 직전 발송 챕터 회피 로테이션 적용
function selectNewsletterPosts(kstDate, history) {
  const allPosts = loadAllPosts();
  const sentSet = new Set(history.sentSlugs || []);
  const lastChapters = new Set(history.lastManualChapters || []);

  const kstTodayMs = Date.UTC(kstDate.getUTCFullYear(), kstDate.getUTCMonth(), kstDate.getUTCDate());
  const cutoffMs = kstTodayMs - RECENT_DAYS * 24 * 60 * 60 * 1000;

  const sortByNewest = (a, b) => {
    if (b.dateMs !== a.dateMs) return b.dateMs - a.dateMs;
    return b.fileName.localeCompare(a.fileName);
  };

  // --- (A) 상단 메인 1편: 전체 브리핑 우선, 없으면 재활 블로그(비-사용설명서) ---
  const unsentBriefings = allPosts.filter((p) => p.isBriefing && !sentSet.has(p.fileName)).sort(sortByNewest);
  const unsentOtherBlogs = allPosts.filter((p) => !p.isManual && !p.isBriefing && !sentSet.has(p.fileName)).sort(sortByNewest);

  const recentBriefings = unsentBriefings.filter((p) => p.dateMs >= cutoffMs);
  const recentOtherBlogs = unsentOtherBlogs.filter((p) => p.dateMs >= cutoffMs);

  let mainPost =
    recentBriefings[0] ||
    recentOtherBlogs[0] ||
    unsentBriefings[0] ||
    unsentOtherBlogs[0] ||
    null;

  let mainSelectionNote = '최근 2주 이내 미발송 브리핑';
  if (!recentBriefings[0] && recentOtherBlogs[0]) {
    mainSelectionNote = '최근 2주 이내 미발송 재활 블로그';
  } else if (!recentBriefings[0] && !recentOtherBlogs[0] && mainPost) {
    mainSelectionNote = '2주 이내 미발송 없음 → 차순위 최신 미발송 브리핑';
  }

  // 모든 브리핑/블로그가 이미 발송된 극단적 상황 폴백
  if (!mainPost) {
    const allNonManual = allPosts.filter((p) => !p.isManual).sort(sortByNewest);
    mainPost = allNonManual[0] || allPosts.sort(sortByNewest)[0];
    mainSelectionNote = '전체 미발송 소진 → 최신 글 폴백';
  }

  // --- (B) 하단 2편: 사용 설명서(Chapter 1~4)에서 2편 선별 ---
  const unsentManuals = allPosts
    .filter((p) => p.isManual && !sentSet.has(p.fileName) && p.fileName !== mainPost.fileName)
    .sort(sortByNewest);

  const recentManuals = unsentManuals.filter((p) => p.dateMs >= cutoffMs);
  const olderManuals = unsentManuals.filter((p) => p.dateMs < cutoffMs);

  // 사용 설명서 2편 점수 기반 선별 헬퍼 (Chapter 4 우선 + 직전 주 미발송 챕터 우선 + 서로 다른 챕터 우선)
  function pickFromPool(pool, alreadyPicked, countNeeded) {
    const picked = [];
    const usedChapters = new Set(alreadyPicked.map((p) => p.chapter));
    const usedFiles = new Set(alreadyPicked.map((p) => p.fileName));

    const remaining = pool.filter((p) => !usedFiles.has(p.fileName));

    while (picked.length < countNeeded && remaining.length > 0) {
      remaining.sort((a, b) => {
        // 1. 이미 선택된 챕터와 다른 챕터 우선
        const aDiffCh = usedChapters.has(a.chapter) ? 0 : 1;
        const bDiffCh = usedChapters.has(b.chapter) ? 0 : 1;
        if (bDiffCh !== aDiffCh) return bDiffCh - aDiffCh;

        // 2. Chapter 4(진단·치료 팩트체크) 우선
        const aCh4 = a.chapter === 'Chapter 4' ? 1 : 0;
        const bCh4 = b.chapter === 'Chapter 4' ? 1 : 0;
        if (bCh4 !== aCh4) return bCh4 - aCh4;

        // 3. 직전 발송에서 보내지 않은 챕터 우선 (로테이션)
        const aFreshCh = lastChapters.has(a.chapter) ? 0 : 1;
        const bFreshCh = lastChapters.has(b.chapter) ? 0 : 1;
        if (bFreshCh !== aFreshCh) return bFreshCh - aFreshCh;

        // 4. 최신 날짜 우선
        if (b.dateMs !== a.dateMs) return b.dateMs - a.dateMs;

        // 5. 파일명 순
        return a.fileName.localeCompare(b.fileName);
      });

      const chosen = remaining.shift();
      picked.push(chosen);
      usedChapters.add(chosen.chapter);
      usedFiles.add(chosen.fileName);
    }
    return picked;
  }

  let manualPosts = pickFromPool(recentManuals, [], 2);
  if (manualPosts.length < 2) {
    const more = pickFromPool(olderManuals, manualPosts, 2 - manualPosts.length);
    manualPosts = manualPosts.concat(more);
  }
  // 모든 사용 설명서가 소진된 경우 폴백
  if (manualPosts.length < 2) {
    const fallbackManuals = allPosts
      .filter((p) => p.isManual && p.fileName !== mainPost.fileName)
      .sort(sortByNewest);
    const more = pickFromPool(fallbackManuals, manualPosts, 2 - manualPosts.length);
    manualPosts = manualPosts.concat(more);
  }

  return {
    mainPost,
    manualPosts,
    mainSelectionNote,
  };
}

// 기본 인사말 (AI 미사용 또는 오류 시 폴백 - AI 티 없는 담백한 진료실 어조)
function buildFallbackIntro(mainPost, manualPosts) {
  const m1 = manualPosts[0]?.cleanTitle || '관절 관리 가이드';
  const m2 = manualPosts[1]?.cleanTitle || '일상 재활 기준';
  return [
    `진료실에서 환자분들을 뵙다 보면, 통증이 조금 줄어든 시점에 방심하거나 잘못된 동작을 반복해 회복이 더뎌지는 경우를 자주 마주합니다.`,
    `이번 주 메인 브리핑에서는 "${mainPost.cleanTitle}" 내용을 중심으로 진료 현장에서 꼭 짚어 드리는 기준을 정리했습니다.`,
    `함께 담은 우리 몸 사용 설명서 2편(${m1}, ${m2})까지 가볍게 살펴보시며 이번 주 관절 관리에 참고해 보시기 바랍니다.`,
  ].join('\n');
}

async function generateNewsletter() {
  console.log('📰 주간 뉴스레터 생성을 시작합니다...');

  // 0. 한국 시간(KST) 기준 화요일 검증 안전장치 (Tuesday Guard)
  const now = new Date();
  const kstOffset = 9 * 60 * 60 * 1000;
  const kstDate = new Date(now.getTime() + kstOffset);
  const dayOfWeek = kstDate.getUTCDay();
  const isTuesday = dayOfWeek === 2;
  const forceSend = process.env.FORCE_SEND === 'true';

  if (!isTuesday && !forceSend) {
    const dayNames = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
    console.log(`🛑 [생성 스킵] 오늘은 ${dayNames[dayOfWeek]}입니다.`);
    console.log('📌 주간 뉴스레터는 매주 [화요일]에만 생성 및 발송되도록 안전 잠금장치가 활성화되어 있습니다.');
    process.exit(0);
  }

  const history = loadSentHistory();

  // 0-1. 당일(KST) 중복 생성/발송 방지 안전장치
  const todayKst = kstDate.toISOString().slice(0, 10);
  const alreadySentToday = history.history.some((entry) => entry && entry.sentAt === todayKst);
  if (alreadySentToday && !forceSend) {
    console.log(`🛑 [생성 스킵] 오늘(${todayKst}) 이미 주간 뉴스레터가 발송되었습니다. (중복 발송 방지)`);
    console.log('   (재발송이 필요한 경우 FORCE_SEND=true 설정 필요)');
    process.exit(0);
  }

  const { mainPost, manualPosts, mainSelectionNote } = selectNewsletterPosts(kstDate, history);

  console.log(`✅ 메인 브리핑 1편 선정 (${mainSelectionNote}): ${mainPost.fileName}`);
  manualPosts.forEach((p, idx) => {
    console.log(`✅ 사용 설명서 ${idx + 1} 선정 (${p.chapter}): ${p.fileName}`);
  });

  // 2. 원장님 진료실 노트(인사말) 생성 - 담백하고 자연스러운 어조
  let introText = buildFallbackIntro(mainPost, manualPosts);
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey && GoogleGenerativeAI) {
    try {
      console.log('🤖 진료실 노트(인사말) 생성을 요청합니다...');
      const genAI = new GoogleGenerativeAI(apiKey);
      const prompt = `
당신은 정형외과 전문의 '조형준 원장'입니다.
매주 화요일 아침 구독자들에게 보내는 뉴스레터 상단의 '진료실 노트'(3~4문장, 총 200~280자)를 작성해 주세요.

이번 주 뉴스레터 구성(총 3편):
- 메인 브리핑: ${mainPost.cleanTitle} (요약: ${mainPost.summary})
- 사용 설명서 1 (${manualPosts[0]?.chapter || ''}): ${manualPosts[0]?.cleanTitle || ''} (요약: ${manualPosts[0]?.summary || ''})
- 사용 설명서 2 (${manualPosts[1]?.chapter || ''}): ${manualPosts[1]?.cleanTitle || ''} (요약: ${manualPosts[1]?.summary || ''})

작성 규칙 (반드시 준수):
1. 어조: 진료실에서 환자에게 차분하고 담백하게 설명하는 정중한 합니다체(~합니다, ~입니다).
2. 첫 문장: "안녕하세요", "소중한 구독자 여러분", "오늘도 유익한 정보를 준비했습니다" 같은 상투적 인사말을 쓰지 말고, 이번 주 메인 브리핑과 맞닿은 진료실 고민이나 환자들이 자주 묻는 질문으로 바로 시작하세요.
3. 금지 표현: 과장된 꾸밈말(완벽한, 최고의, 혁신적인, 놀라운), 과도한 응원("활기찬 일상을 응원합니다", "건강 여정에 함께하겠습니다"), 긴 대시(—), 이모지, 마크다운 기호(** 등).
4. 구성: 2~3개의 짧은 문단으로 나누고, HTML 태그 없이 순수 텍스트로만 출력하세요.
      `.trim();

      const candidateModels = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash'];
      let isAiGenerated = false;

      for (const modelName of candidateModels) {
        try {
          const model = genAI.getGenerativeModel({ model: modelName });
          const result = await model.generateContent(prompt);
          const candidate = result.response.text().replace(/\*\*/g, '').replace(/—/g, ', ').trim();
          if (candidate.length >= 60) {
            introText = candidate;
            console.log(`✅ 진료실 노트 생성 완료 (${modelName}).`);
            isAiGenerated = true;
            break;
          }
        } catch (subErr) {
          console.warn(`⚠️ ${modelName} 호출 실패 (${subErr.message}). 다음 모델로 재시도합니다...`);
        }
      }

      if (!isAiGenerated) {
        console.warn('⚠️ 모든 Gemini 모델 요청 실패. 기본 진료실 노트로 대체합니다.');
      }
    } catch (error) {
      console.warn('⚠️ AI 생성 처리 중 오류 발생 (기본 진료실 노트 대체):', error.message);
    }
  } else {
    console.log('ℹ️ GEMINI_API_KEY 또는 SDK가 없어 기본 진료실 노트를 사용합니다.');
  }

  // 날짜 포맷팅
  const kstYear = kstDate.getUTCFullYear();
  const kstMonth = kstDate.getUTCMonth() + 1;
  const kstDay = kstDate.getUTCDate();
  const isoDate = `${kstYear}-${String(kstMonth).padStart(2, '0')}-${String(kstDay).padStart(2, '0')}`;
  const formattedDate = `${kstYear}년 ${kstMonth}월 ${kstDay}일`;

  // 문단 변환
  const introParagraphs = introText
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map(
      (p) =>
        `<p style="margin: 0 0 12px 0; font-size: 15px; line-height: 1.8; color: #334155; word-break: keep-all;">${escapeHtml(p)}</p>`
    )
    .join('');

  // 메인 브리핑 썸네일 블록
  const mainThumbBlock = mainPost.thumbnailUrl
    ? `
                  <tr>
                    <td style="padding: 0;">
                      <a href="${mainPost.url}" target="_blank" style="display: block; text-decoration: none;">
                        <img src="${mainPost.thumbnailUrl}" alt="${escapeHtml(mainPost.cleanTitle)}" width="544" style="display: block; width: 100%; max-width: 544px; height: auto; border: 0;" />
                      </a>
                    </td>
                  </tr>`
    : '';

  // 사용 설명서 2편 카드 생성
  const manualCardsHtml = manualPosts
    .map((post) => {
      const badge = getChapterBadgeStyle(post.chapter);
      return `
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; margin-bottom: 16px;">
                <tr>
                  <td style="padding: 20px 20px 22px 20px;">
                    <table border="0" cellpadding="0" cellspacing="0" style="margin-bottom: 10px;">
                      <tr>
                        <td style="background-color: ${badge.bg}; border-radius: 6px; padding: 4px 10px;">
                          <span style="color: ${badge.text}; font-size: 11px; font-weight: 700; display: block; line-height: 1.2;">
                            ${escapeHtml(badge.label)}
                          </span>
                        </td>
                      </tr>
                    </table>
                    <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 700; color: #0f172a; line-height: 1.45; word-break: keep-all;">
                      <a href="${post.url}" target="_blank" style="color: #0f172a; text-decoration: none;">
                        ${escapeHtml(post.cleanTitle)}
                      </a>
                    </h3>
                    <p style="margin: 0 0 16px 0; font-size: 13.5px; color: #64748b; line-height: 1.65; word-break: keep-all;">
                      ${escapeHtml(post.summary)}
                    </p>
                    <table border="0" cellpadding="0" cellspacing="0">
                      <tr>
                        <td align="center" style="background-color: #f0fdfa; border: 1px solid #99f6e4; border-radius: 8px;">
                          <a href="${post.url}" target="_blank" class="mobile-btn" style="display: inline-block; padding: 9px 18px; font-size: 13px; font-weight: 700; color: #0f766e !important; text-decoration: none; border-radius: 8px;">
                            설명서 읽기 &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>`;
    })
    .join('');

  const featuredBook = loadFeaturedBook();
  const bookCardHtml = featuredBook
    ? `
              <!-- 하단 전자책(센터장 저서) 안내 -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #fffbeb; border: 1px solid #fde68a; border-radius: 12px; margin-top: 16px;">
                <tr>
                  <td style="padding: 20px;">
                    <table border="0" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td class="book-cover-cell" width="144" valign="top" style="width: 144px; padding-right: 18px;">
                          <a href="${featuredBook.detailUrl}" target="_blank" style="display: block; text-decoration: none;">
                            <img src="${featuredBook.coverImageUrl}" alt="${escapeHtml(featuredBook.coverAlt)}" width="144" class="book-cover-img" style="display: block; width: 144px; max-width: 100%; height: auto; border-radius: 8px; border: 1px solid #fcd34d;" />
                          </a>
                        </td>
                        <td class="book-info-cell" valign="top" style="text-align: left;">
                          <table border="0" cellpadding="0" cellspacing="0" style="margin-bottom: 8px;">
                            <tr>
                              <td style="background-color: #fef3c7; border: 1px solid #fcd34d; border-radius: 6px; padding: 3px 9px;">
                                <span style="color: #92400e; font-size: 11px; font-weight: 700; display: block; line-height: 1.2;">
                                  센터장 저서 &middot; ${escapeHtml(featuredBook.format)}
                                </span>
                              </td>
                            </tr>
                          </table>
                          ${featuredBook.hookQuestion ? `<p style="margin: 0 0 4px 0; font-size: 12.5px; font-weight: 700; color: #0f766e; line-height: 1.4; word-break: keep-all;">&ldquo;${escapeHtml(featuredBook.hookQuestion)}&rdquo;</p>` : ''}
                          <h3 style="margin: 0 0 4px 0; font-size: 16.5px; font-weight: 800; color: #0f172a; line-height: 1.35; word-break: keep-all;">
                            <a href="${featuredBook.detailUrl}" target="_blank" style="color: #0f172a; text-decoration: none;">
                              ${escapeHtml(featuredBook.title)}
                            </a>
                          </h3>
                          ${featuredBook.subtitle ? `<p style="margin: 0 0 8px 0; font-size: 12.5px; font-weight: 600; color: #64748b; line-height: 1.4;">${escapeHtml(featuredBook.subtitle)}</p>` : ''}
                          <p style="margin: 0 0 14px 0; font-size: 13px; color: #475569; line-height: 1.6; word-break: keep-all;">
                            ${escapeHtml(featuredBook.shortSummary)}
                          </p>
                          <table border="0" cellpadding="0" cellspacing="0">
                            <tr>
                              ${featuredBook.storeUrl ? `<td class="book-btn-cell" style="padding-right: 8px; padding-bottom: 4px;">
                                <a href="${featuredBook.storeUrl}" target="_blank" class="tool-btn" style="display: inline-block; padding: 9px 14px; font-size: 12.5px; font-weight: 700; color: #ffffff !important; background-color: #0f172a; border-radius: 8px; text-decoration: none;">
                                  ${escapeHtml(featuredBook.storeName)} ${escapeHtml(featuredBook.storeFormatLabel)} 보기 &rarr;
                                </a>
                              </td>` : ''}
                              <td class="book-btn-cell" style="padding-bottom: 4px;">
                                <a href="${featuredBook.detailUrl}" target="_blank" class="tool-btn" style="display: inline-block; padding: 8px 14px; font-size: 12.5px; font-weight: 700; color: #92400e !important; background-color: #ffffff; border: 1px solid #fcd34d; border-radius: 8px; text-decoration: none;">
                                  저서 상세 보기
                                </a>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>`
    : '';

  // 3. HTML 뉴스레터 템플릿 (100% 인라인 스타일 + 테이블 레이아웃, 네이버/지메일/아웃룩 호환)
  const htmlContent = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="ko">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>바른관절 헬프센터 주간 브리핑</title>
  <style type="text/css">
    @media only screen and (max-width: 620px) {
      .email-container { width: 100% !important; border-radius: 0 !important; }
      .mobile-padding { padding: 22px 16px !important; }
      .mobile-btn { width: 100% !important; text-align: center !important; box-sizing: border-box !important; }
      .tool-cell { display: block !important; width: 100% !important; padding: 4px 0 !important; }
      .tool-btn { display: block !important; width: 100% !important; box-sizing: border-box !important; text-align: center !important; }
      .book-cover-cell { display: block !important; width: 100% !important; padding: 0 0 14px 0 !important; text-align: center !important; }
      .book-cover-img { width: 180px !important; max-width: 100% !important; margin: 0 auto !important; }
      .book-info-cell { display: block !important; width: 100% !important; }
      .book-btn-cell { display: block !important; width: 100% !important; padding: 4px 0 !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%;">
  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f1f5f9; padding: 28px 10px 40px 10px;">
    <tr>
      <td align="center" valign="top">
        <!-- 600px 메인 컨테이너 -->
        <table border="0" cellpadding="0" cellspacing="0" width="600" class="email-container" style="max-width: 600px; width: 100%; background-color: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0;">

          <!-- 헤더 영역 (에디토리얼 다크 슬레이트-틸 톤) -->
          <tr>
            <td style="background-color: #0f172a; background: linear-gradient(135deg, #0f172a 0%, #115e59 100%); padding: 32px 28px 28px 28px;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td style="padding-bottom: 10px;">
                    <span style="display: inline-block; color: #5eead4; font-size: 11px; font-weight: 700; letter-spacing: 1.2px; text-transform: uppercase;">
                      BARUN JOINT WEEKLY BRIEFING
                    </span>
                  </td>
                  <td align="right" style="padding-bottom: 10px;">
                    <span style="color: #cbd5e1; font-size: 12px; font-weight: 500;">
                      ${formattedDate}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="padding-top: 4px;">
                    <h1 style="margin: 0; color: #ffffff; font-size: 23px; font-weight: 800; letter-spacing: -0.4px; line-height: 1.35;">
                      바른관절 헬프센터 주간 브리핑
                    </h1>
                    <p style="margin: 6px 0 0 0; color: #cbd5e1; font-size: 13px; line-height: 1.5;">
                      정형외과 전문의 조형준 원장이 전하는 이번 주 핵심 칼럼 1편과 사용 설명서 2편
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- 본문 영역 -->
          <tr>
            <td class="mobile-padding" style="padding: 28px 28px 32px 28px;">

              <!-- 진료실 노트 (인사말) -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f8fafc; border-left: 4px solid #0d9488; border-radius: 0 10px 10px 0; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 20px 20px 10px 20px;">
                    <div style="font-size: 12px; font-weight: 800; color: #0f766e; letter-spacing: 0.2px; margin-bottom: 10px;">
                      진료실 노트 · 조형준 원장
                    </div>
                    ${introParagraphs}
                  </td>
                </tr>
              </table>

              <!-- 섹션 1: 이번 주 메인 브리핑 -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 14px;">
                <tr>
                  <td>
                    <span style="font-size: 11px; font-weight: 800; color: #d97706; letter-spacing: 0.8px; text-transform: uppercase;">
                      FEATURED BRIEFING
                    </span>
                    <h2 style="margin: 3px 0 0 0; font-size: 18px; font-weight: 800; color: #0f172a; letter-spacing: -0.3px;">
                      이번 주 메인 브리핑
                    </h2>
                  </td>
                </tr>
              </table>

              <!-- 메인 브리핑 히어로 카드 -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #ffffff; border: 1.5px solid #0d9488; border-radius: 14px; overflow: hidden; margin-bottom: 32px;">
                ${mainThumbBlock}
                <tr>
                  <td style="padding: 22px 22px 24px 22px;">
                    <table border="0" cellpadding="0" cellspacing="0" style="margin-bottom: 12px;">
                      <tr>
                        <td style="background-color: #fef3c7; border-radius: 6px; padding: 4px 10px;">
                          <span style="color: #b45309; font-size: 11px; font-weight: 700; display: block; line-height: 1.2;">
                            센터장 브리핑 · ${escapeHtml(mainPost.date || isoDate)}
                          </span>
                        </td>
                      </tr>
                    </table>
                    <h3 style="margin: 0 0 10px 0; font-size: 19px; font-weight: 800; color: #0f172a; line-height: 1.4; word-break: keep-all;">
                      <a href="${mainPost.url}" target="_blank" style="color: #0f172a; text-decoration: none;">
                        ${escapeHtml(mainPost.cleanTitle)}
                      </a>
                    </h3>
                    <p style="margin: 0 0 20px 0; font-size: 14.5px; color: #475569; line-height: 1.65; word-break: keep-all;">
                      ${escapeHtml(mainPost.summary)}
                    </p>
                    <table border="0" cellpadding="0" cellspacing="0">
                      <tr>
                        <td align="center" style="background-color: #0f172a; border-radius: 8px;">
                          <a href="${mainPost.url}" target="_blank" class="mobile-btn" style="display: inline-block; padding: 11px 24px; font-size: 13.5px; font-weight: 700; color: #ffffff !important; text-decoration: none; border-radius: 8px; background-color: #0f172a;">
                            브리핑 전문 읽기 &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- 섹션 2: 우리 몸 사용 설명서 2편 -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 14px; border-top: 1px solid #e2e8f0; padding-top: 24px;">
                <tr>
                  <td style="padding-top: 22px;">
                    <span style="font-size: 11px; font-weight: 800; color: #0d9488; letter-spacing: 0.8px; text-transform: uppercase;">
                      THE BODY MANUAL
                    </span>
                    <h2 style="margin: 3px 0 0 0; font-size: 18px; font-weight: 800; color: #0f172a; letter-spacing: -0.3px;">
                      이번 주 우리 몸 사용 설명서
                    </h2>
                    <p style="margin: 4px 0 0 0; font-size: 13px; color: #64748b;">
                      4개 챕터 중 이번 주에 꼭 챙겨 보시면 좋은 2편을 골라 담았습니다.
                    </p>
                  </td>
                </tr>
              </table>

              ${manualCardsHtml}

              <!-- 하단 실전 도구 4종 안내 (2x2 대칭 인라인 테이블, 모바일 1열 자동 전환) -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; margin-top: 16px;">
                <tr>
                  <td style="padding: 20px 20px; text-align: center;">
                    <p style="margin: 0 0 6px 0; font-size: 14px; color: #0f172a; font-weight: 800; line-height: 1.4;">
                      진료 전후 바로 쓰는 무료 실전 도구 4종
                    </p>
                    <p style="margin: 0 0 14px 0; font-size: 13px; color: #64748b; line-height: 1.55; word-break: keep-all;">
                      무릎&middot;어깨&middot;척추 MRI 판독문 풀이부터 집에서 따라 하는 재활 루틴, 수술 후 주차 확인, 외래 질문 정리까지 무료로 활용해 보세요.
                    </p>
                    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 480px; margin: 0 auto;">
                      <tr>
                        <td class="tool-cell" width="50%" style="padding: 0 4px 8px 4px;">
                          <a href="${BASE_URL}/tools/mri-decoder/" target="_blank" class="tool-btn" style="display: block; padding: 10px 10px; font-size: 12.5px; font-weight: 700; color: #ffffff !important; background-color: #0284c7; border-radius: 8px; text-decoration: none; text-align: center;">
                            NEW &middot; MRI 판독지 쉬운 해석기 &rarr;
                          </a>
                        </td>
                        <td class="tool-cell" width="50%" style="padding: 0 4px 8px 4px;">
                          <a href="${BASE_URL}/tools/rehab-routine/" target="_blank" class="tool-btn" style="display: block; padding: 10px 10px; font-size: 12.5px; font-weight: 700; color: #ffffff !important; background-color: #059669; border-radius: 8px; text-decoration: none; text-align: center;">
                            통증 신호등 셀프 재활 루틴 &rarr;
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <td class="tool-cell" width="50%" style="padding: 0 4px 0 4px;">
                          <a href="${BASE_URL}/tools/rehab-timeline/" target="_blank" class="tool-btn" style="display: block; padding: 9px 10px; font-size: 12.5px; font-weight: 700; color: #ffffff !important; background-color: #334155; border-radius: 8px; text-decoration: none; text-align: center;">
                            수술 후 재활 주차 계산기 &rarr;
                          </a>
                        </td>
                        <td class="tool-cell" width="50%" style="padding: 0 4px 0 4px;">
                          <a href="${BASE_URL}/tools/clinic-prep/" target="_blank" class="tool-btn" style="display: block; padding: 9px 10px; font-size: 12.5px; font-weight: 700; color: #ffffff !important; background-color: #0d9488; border-radius: 8px; text-decoration: none; text-align: center;">
                            진료실 준비 1장 요약표 &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              ${bookCardHtml}

            </td>
          </tr>

          <!-- 푸터 영역 -->
          <tr>
            <td align="center" style="background-color: #f8fafc; border-top: 1px solid #e2e8f0; padding: 24px 20px; text-align: center;">
              <p style="margin: 0 0 10px 0; font-size: 12.5px; color: #475569;">
                <a href="${BASE_URL}/" target="_blank" style="color: #0f766e; text-decoration: none; font-weight: 600;">홈페이지</a>
                &nbsp;&middot;&nbsp;
                <a href="${BASE_URL}/tools/mri-decoder/" target="_blank" style="color: #0f766e; text-decoration: none; font-weight: 600;">MRI 해석기</a>
                &nbsp;&middot;&nbsp;
                <a href="${BASE_URL}/manual/" target="_blank" style="color: #0f766e; text-decoration: none; font-weight: 600;">사용 설명서</a>
                &nbsp;&middot;&nbsp;
                <a href="${BASE_URL}/knee-story/" target="_blank" style="color: #0f766e; text-decoration: none; font-weight: 600;">무릎 이야기</a>
                &nbsp;&middot;&nbsp;
                <a href="${BASE_URL}/shoulder-story/" target="_blank" style="color: #0f766e; text-decoration: none; font-weight: 600;">어깨 이야기</a>
                &nbsp;&middot;&nbsp;
                <a href="${BASE_URL}/books/" target="_blank" style="color: #0f766e; text-decoration: none; font-weight: 600;">센터장 저서</a>
              </p>
              <p style="margin: 0 0 8px 0; font-size: 11.5px; color: #94a3b8; line-height: 1.55; word-break: keep-all;">
                본 메일은 바른관절 헬프센터 뉴스레터 구독자분들께 발송되는 정기 의학 정보입니다.<br />
                통증이 지속되거나 급성 손상이 의심될 때는 반드시 전문의의 진료를 우선하시기 바랍니다.
              </p>
              <p style="margin: 0; font-size: 11.5px; color: #cbd5e1;">
                &copy; ${kstYear} 바른관절 헬프센터 (조형준 원장). All rights reserved.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

  // 4. HTML 파일 및 발송 대기 메타데이터 저장 (실제 발송 성공 시 send-newsletter.js가 이력 파일에 기록)
  fs.writeFileSync(OUTPUT_FILE, htmlContent, 'utf8');

  const pendingMeta = {
    generatedAt: isoDate,
    subject: `[바른관절 헬프센터] ${mainPost.cleanTitle}`,
    main: mainPost.fileName,
    manuals: manualPosts.map((p) => p.fileName),
    manualChapters: manualPosts.map((p) => p.chapter),
    sentSlugsToAdd: [mainPost.fileName, ...manualPosts.map((p) => p.fileName)],
  };
  fs.writeFileSync(PENDING_FILE, JSON.stringify(pendingMeta, null, 2), 'utf8');

  console.log(`🎉 뉴스레터 생성 완료: ${OUTPUT_FILE}`);
  console.log(`📋 발송 대기 메타 저장 완료: ${PENDING_FILE}`);
}

generateNewsletter();
