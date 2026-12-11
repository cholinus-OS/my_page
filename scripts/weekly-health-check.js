const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, "src/content/posts");
const BACKUP_FILE = path.join(ROOT, "src/content/subscribers-backup.json");
const HISTORY_FILE = path.join(ROOT, "src/content/newsletter-sent-history.json");
const SUBSCRIBE_URL = "https://cholinus-exerciseismedicine.com/api/subscribe";

async function checkSubscribeEndpoint() {
  try {
    const res = await fetch(SUBSCRIBE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        "Origin": "https://cholinus-exerciseismedicine.com",
        "Referer": "https://cholinus-exerciseismedicine.com/",
      },
      body: JSON.stringify({}),
    });
    // 빈 요청 시 400/422(유효성 검증)면 정상, CI 데이터센터 IP에 대한 Cloudflare WAF 403은 정상 방어로 간주
    if (res.status === 400 || res.status === 422 || res.status === 403) {
      return { ok: true, status: res.status };
    }
    return { ok: false, status: res.status };
  } catch (err) {
    return { ok: false, status: -1, error: err.message };
  }
}

function checkRecentPostsAndBold() {
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md")).sort();
  const riskyBoldRe = /\*\*['"‘“<][^*\n]+\*\*[가-힣]/;
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  let recentCount = 0;
  const riskyBoldPosts = [];

  for (const file of files) {
    const content = fs.readFileSync(path.join(POSTS_DIR, file), "utf-8");
    const dateMatch = file.match(/^(\d{4}-\d{2}-\d{2})-/);
    if (dateMatch) {
      const postDate = new Date(`${dateMatch[1]}T00:00:00Z`);
      if (postDate >= sevenDaysAgo) {
        recentCount += 1;
      }
    }
    if (riskyBoldRe.test(content)) {
      riskyBoldPosts.push(file);
    }
  }

  return { totalPosts: files.length, recentCount, riskyBoldPosts };
}

function checkNewsletterState() {
  let subscriberCount = 0;
  let lastSentDate = "없음";

  if (fs.existsSync(BACKUP_FILE)) {
    try {
      const data = JSON.parse(fs.readFileSync(BACKUP_FILE, "utf-8"));
      subscriberCount = Array.isArray(data) ? data.length : (data.subscribers?.length || 0);
    } catch {
      subscriberCount = -1;
    }
  }

  if (fs.existsSync(HISTORY_FILE)) {
    try {
      const hist = JSON.parse(fs.readFileSync(HISTORY_FILE, "utf-8"));
      if (Array.isArray(hist) && hist.length > 0) {
        const last = hist[hist.length - 1];
        lastSentDate = last.sentAt || last.date || "기록 있음";
      } else if (hist && typeof hist === "object" && Array.isArray(hist.history) && hist.history.length > 0) {
        const last = hist.history[hist.history.length - 1];
        lastSentDate = last.sentAt || last.date || "기록 있음";
      }
    } catch {
      lastSentDate = "파싱 오류";
    }
  }

  return { subscriberCount, lastSentDate };
}

async function main() {
  const errors = [];
  const subCheck = await checkSubscribeEndpoint();
  if (!subCheck.ok) {
    errors.push(`구독 API 응답 이상 (HTTP ${subCheck.status}${subCheck.error ? `: ${subCheck.error}` : ""})`);
  }

  const { totalPosts, recentCount, riskyBoldPosts } = checkRecentPostsAndBold();
  if (riskyBoldPosts.length > 0) {
    console.warn(`⚠️ 마크다운 ** 노출 주의 포스트 ${riskyBoldPosts.length}건: ${riskyBoldPosts.join(", ")}`);
  }

  const { subscriberCount, lastSentDate } = checkNewsletterState();
  if (subscriberCount < 0) {
    errors.push("구독자 백업 JSON 파싱 실패");
  }

  const summary = [
    `전체 포스트 ${totalPosts}편(최근 7일 ${recentCount}편)`,
    `구독자 백업 ${subscriberCount}명(최근 발송 ${String(lastSentDate).slice(0, 10)})`,
    `구독 API HTTP ${subCheck.status}`,
    `마크다운 ** 위험 ${riskyBoldPosts.length}건`,
    `[수동 1분 확인] 서치콘솔 '발견됨' 추이 & 애드센스 심사 상태`,
  ].join(" / ");

  console.log("=== 주간 건강 점검 요약 ===");
  console.log(summary);

  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `audit_summary=${summary}\n`);
  }

  if (errors.length > 0) {
    console.error("❌ 주간 건강 점검 실패:");
    errors.forEach((e) => console.error(" -", e));
    process.exit(1);
  }

  console.log("✅ 주간 건강 점검 통과");
}

main();
