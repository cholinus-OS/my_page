import { MetadataRoute } from "next";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { DIAGNOSIS_PARTS } from "@/lib/diagnosis";
import { getAllBooks } from "@/lib/books";
import { LATEST_MEDICAL_REVIEW_DATE, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

function resolvePostDate(filePath: string): Date {
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    const { data } = matter(raw);
    if (data?.date) {
      const parsed = new Date(data.date);
      if (!Number.isNaN(parsed.getTime())) {
        return parsed;
      }
    }
  } catch {
    // fallback to file mtime
  }
  return fs.statSync(filePath).mtime;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const defaultReviewDate = new Date(LATEST_MEDICAL_REVIEW_DATE);

  // 모든 블로그 글 URL 추가를 위해 content/posts 폴더 스캔
  const postsDir = path.join(process.cwd(), "src/content/posts");
  let postUrls: MetadataRoute.Sitemap = [];

  if (fs.existsSync(postsDir)) {
    const files = fs.readdirSync(postsDir).filter((file) => file.endsWith(".md"));
    postUrls = files.map((file) => {
      const slug = file.replace(/\.md$/, "");
      const filePath = path.join(postsDir, file);
      return {
        url: `${baseUrl}/blog/${slug}/`,
        lastModified: resolvePostDate(filePath),
        changeFrequency: "weekly",
        priority: 0.7,
      };
    });
  }

  // 질환 사전 데이터 로드하여 URL 추가
  const diseasesFile = path.join(process.cwd(), "src/content/diseases/data.json");
  let diseaseUrls: MetadataRoute.Sitemap = [];
  if (fs.existsSync(diseasesFile)) {
    try {
      const diseases = JSON.parse(fs.readFileSync(diseasesFile, "utf8"));
      diseaseUrls = diseases.map((d: { id: string }) => {
        return {
          url: `${baseUrl}/disease/${d.id}/`,
          lastModified: defaultReviewDate,
          changeFrequency: "monthly",
          priority: 0.6,
        };
      });
    } catch (e) {
      console.error("Error reading diseases data for sitemap:", e);
    }
  }

  const diagnosisUrls: MetadataRoute.Sitemap = DIAGNOSIS_PARTS.map((item) => ({
    url: `${baseUrl}/diagnosis/${item.part}/`,
    lastModified: defaultReviewDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const bookUrls: MetadataRoute.Sitemap = getAllBooks().map((book) => ({
    url: `${baseUrl}/books/${book.slug}/`,
    lastModified: new Date(book.publishedDate),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [
    {
      url: `${baseUrl}/`,
      lastModified: defaultReviewDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/diagnosis/`,
      lastModified: defaultReviewDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tools/rehab-timeline/`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tools/clinic-prep/`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/`,
      lastModified: defaultReviewDate,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/disease/`,
      lastModified: defaultReviewDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/manual/`,
      lastModified: defaultReviewDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/books/`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/knee-story/`,
      lastModified: defaultReviewDate,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/shoulder-story/`,
      lastModified: defaultReviewDate,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about/`,
      lastModified: defaultReviewDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy/`,
      lastModified: defaultReviewDate,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms/`,
      lastModified: defaultReviewDate,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/disclaimer/`,
      lastModified: defaultReviewDate,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/contact/`,
      lastModified: defaultReviewDate,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    ...diagnosisUrls,
    ...bookUrls,
    ...diseaseUrls,
    ...postUrls,
  ];
}
