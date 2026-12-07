const fs = require("fs");
const path = require("path");

// 로컬 실행 시 .env.local 자동 로드 (GitHub Actions에서는 Secrets 환경변수 사용)
const envPath = path.join(__dirname, "../.env.local");
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, "utf8");
  envContent.split("\n").forEach((line) => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith("#")) {
      const idx = trimmed.indexOf("=");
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

function getKstNow() {
  const now = new Date();
  const kst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  return kst.toISOString().replace("T", " ").slice(0, 16) + " KST";
}

async function main() {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.log("ℹ️ TELEGRAM_BOT_TOKEN 또는 TELEGRAM_CHAT_ID가 설정되지 않아 텔레그램 알림을 건너뜁니다.");
    process.exit(0);
  }

  const title = process.env.NOTIFY_TITLE || process.argv[2] || "자동화 작업 알림";
  const statusRaw = (process.env.NOTIFY_STATUS || process.argv[3] || "success").toLowerCase();
  const detail = process.env.NOTIFY_DETAIL || process.argv[4] || "";
  const linkUrl = process.env.NOTIFY_URL || process.argv[5] || "";
  let errorSummary = (process.env.NOTIFY_ERROR || "").trim();

  const isSuccess = statusRaw === "success" || statusRaw === "ok";
  const badge = isSuccess ? "✅ [성공]" : "❌ [실패]";

  if (!isSuccess && !errorSummary) {
    const errLogPath = "/tmp/ci_error.log";
    if (fs.existsSync(errLogPath)) {
      try {
        const rawLog = fs.readFileSync(errLogPath, "utf8").trim();
        const tailLines = rawLog
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean)
          .slice(-5)
          .join("\n");
        if (tailLines) {
          errorSummary = tailLines.slice(-350);
        }
      } catch {}
    }
  }

  const lines = [
    `[바른관절 헬프센터 자동화]`,
    `${badge} ${title}`,
    `시각: ${getKstNow()}`,
  ];

  if (detail) {
    lines.push(`내용: ${detail}`);
  }
  if (!isSuccess && errorSummary) {
    lines.push(`원인 요약:\n${errorSummary}`);
  }
  if (!isSuccess && linkUrl) {
    lines.push(`재실행: 아래 링크 → 우측 상단 'Re-run failed jobs' 클릭`);
  }
  if (linkUrl) {
    lines.push(`확인: ${linkUrl}`);
  }

  const text = lines.join("\n");

  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        disable_web_page_preview: true,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text();
      console.error(`⚠️ 텔레그램 알림 전송 실패 (${res.status}): ${errBody}`);
      process.exit(0);
    }

    console.log("✅ 텔레그램 알림 전송 완료");
  } catch (err) {
    console.error("⚠️ 텔레그램 알림 네트워크 오류:", err.message);
    process.exit(0);
  }
}

main();
