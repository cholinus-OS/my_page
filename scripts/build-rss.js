const fs = require("fs");
const path = require("path");

const SITE_URL = "https://cholinus-exerciseismedicine.com";

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { data: {}, body: content };

  const frontmatterStr = match[1];
  const body = match[2];
  const data = {};

  for (const line of frontmatterStr.split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }

  return { data, body };
}

function toRfc822(dateStr) {
  const cleaned = String(dateStr || "").split("T")[0].trim();
  const parsed = new Date(`${cleaned}T09:00:00+09:00`);
  if (Number.isNaN(parsed.getTime())) {
    return new Date().toUTCString();
  }
  return parsed.toUTCString();
}

function stripPlain(text) {
  return String(text || "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/[#*_>`~-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function main() {
  const postsDir = path.join(process.cwd(), "src/content/posts");
  if (!fs.existsSync(postsDir)) {
    console.warn("Posts directory not found; skipping RSS build.");
    return;
  }

  const posts = fs
    .readdirSync(postsDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(postsDir, file), "utf8");
      const { data, body } = parseFrontmatter(raw);
      const date = String(data.date || "").split("T")[0].trim();
      const summary = data.summary || stripPlain(body).slice(0, 220);

      return {
        slug,
        title: data.title || "제목 없음",
        date,
        category: data.category || "브리핑",
        summary,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

  const lastBuildDate =
    posts.length > 0 ? toRfc822(posts[0].date) : new Date().toUTCString();

  const itemsXml = posts
    .map((post) => {
      const link = `${SITE_URL}/blog/${post.slug}/`;
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${toRfc822(post.date)}</pubDate>`,
        `      <category>${escapeXml(post.category)}</category>`,
        `      <description>${escapeXml(post.summary)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const rssXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    "    <title>바른관절 헬프센터 | 정형외과 전문의 척추·관절 재활 가이드</title>",
    `    <link>${SITE_URL}/</link>`,
    `    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />`,
    "    <description>정형외과 전문의 조형준 원장이 최신 임상 근거와 학회 지침을 바탕으로 작성하는 척추·관절 재활 칼럼 및 우리 몸 사용 설명서 피드입니다.</description>",
    "    <language>ko</language>",
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    itemsXml,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  const outputPath = path.join(process.cwd(), "public/rss.xml");
  fs.writeFileSync(outputPath, rssXml, "utf8");
  console.log(`RSS feed built: ${posts.length} items -> public/rss.xml`);
}

main();
