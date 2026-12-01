/**
 * Cloudflare Worker: 매주 화요일 08:00 KST 주간 뉴스레터 정시 트리거
 * - 당일(KST) 이미 실행 완료(success) 또는 진행 중인 newsletter.yml 워크플로우가 있으면 중복 실행하지 않음
 * - 미실행 시 GitHub Actions workflow_dispatch API를 호출해 즉시 발송 시작
 */
const OWNER = "cholinus-OS";
const REPO = "my_page";
const WORKFLOW_FILE = "newsletter.yml";

function getKstDateString(dateInput) {
  const date = new Date(dateInput);
  const kst = new Date(date.getTime() + 9 * 60 * 60 * 1000);
  return kst.toISOString().slice(0, 10);
}

async function hasRunToday(headers, todayKst) {
  const url = `https://api.github.com/repos/${OWNER}/${REPO}/actions/workflows/${WORKFLOW_FILE}/runs?per_page=5`;
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub runs 조회 실패 (${res.status}): ${await res.text()}`);
  }
  const data = await res.json();
  const runs = Array.isArray(data.workflow_runs) ? data.workflow_runs : [];

  return runs.some((run) => {
    const runDateKst = getKstDateString(run.created_at);
    const isActiveOrSuccess =
      run.conclusion === "success" ||
      run.status === "in_progress" ||
      run.status === "queued";
    return runDateKst === todayKst && isActiveOrSuccess;
  });
}

async function triggerWorkflow(headers) {
  const url = `https://api.github.com/repos/${OWNER}/${REPO}/actions/workflows/${WORKFLOW_FILE}/dispatches`;
  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({
      ref: "main",
      inputs: { force_send: "false" },
    }),
  });
  if (!res.ok) {
    throw new Error(`GitHub workflow_dispatch 실패 (${res.status}): ${await res.text()}`);
  }
}

export default {
  async scheduled(_event, env, _ctx) {
    if (!env.GITHUB_TOKEN) {
      throw new Error("GITHUB_TOKEN 시크릿이 설정되지 않았습니다.");
    }

    const headers = {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
      "User-Agent": "cholinus-newsletter-cron-trigger",
      "X-GitHub-Api-Version": "2022-11-28",
    };

    const todayKst = getKstDateString(Date.now());
    const alreadyRan = await hasRunToday(headers, todayKst);

    if (alreadyRan) {
      console.log(`[Skip] ${todayKst} KST 뉴스레터가 이미 실행되었거나 진행 중입니다.`);
      return;
    }

    await triggerWorkflow(headers);
    console.log(`[Triggered] ${todayKst} KST 뉴스레터 정시 트리거를 실행했습니다.`);
  },
};
