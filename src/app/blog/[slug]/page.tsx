import { notFound } from "next/navigation";
import { getPostData, getSortedPostsData } from "@/lib/posts";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import Link from "next/link";
// import AdSense from "@/components/AdSense";
import { ChevronLeft, ChevronRight, Calendar, Tag, BookOpen, ArrowRight, Clock, List } from "lucide-react";
import type { Metadata } from "next";
import ShareButtons from "@/components/ShareButtons";
import NewsletterForm from "@/components/NewsletterForm";
import MedicalReferences from "@/components/MedicalReferences";
import MedicalReviewBadge from "@/components/MedicalReviewBadge";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import { getRoutineLinkForBodyPart } from "@/data/rehab-routines";
import { DOCTOR_PERSON_SCHEMA, ORGANIZATION_PUBLISHER_SCHEMA, extractTitleBadges, formatDisplayTitle, formatSeoDescription, formatSeoTitle } from "@/lib/seo";
import React from "react";

interface TocItem {
  id: string;
  level: 2 | 3;
  text: string;
}

const BODY_PART_GROUPS: string[][] = [
  ["무릎", "슬개골", "연골판", "십자인대", "인공관절", "러너스니", "장경인대", "SLR", "CPM"],
  ["어깨", "회전근개", "오십견", "견갑골", "날개뼈", "충돌증후군"],
  ["허리", "디스크", "요통", "척추", "코어"],
  ["목", "경추", "거북목", "일자목", "흉추"],
  ["고관절", "엉덩이", "사타구니", "골반", "둔근", "내전근"],
  ["발목", "발바닥", "족저근막염", "평발", "낙상"],
  ["손목", "손가락", "방아쇠수지", "삼각섬유연골", "TFCC"],
  ["팔꿈치", "테니스엘보", "골퍼스엘보", "건병증"],
  ["골다공증", "근감소증", "근력", "달리기", "유산소", "다이어트"],
];

function normalizeBoldMarkdown(markdown: string): string {
  const lines = markdown.split(/\r?\n/);
  let inCodeBlock = false;

  return lines
    .map((line) => {
      if (line.trim().startsWith("```")) {
        inCodeBlock = !inCodeBlock;
        return line;
      }
      if (inCodeBlock) return line;
      // 수평선(*** 등)은 그대로 유지
      if (/^\s*\*{3,}\s*$/.test(line)) return line;

      // 인라인 코드(`...`)는 건드리지 않고, 일반 텍스트 구간의 **...** 를 <strong>...</strong> 로 변환
      return line
        .split(/(`[^`]*`)/g)
        .map((segment, idx) => {
          if (idx % 2 === 1) return segment;
          return segment.replace(
            /(?<!\*)\*\*([^\s*](?:[^\n]*?[^\s*])?)\*\*(?!\*)/g,
            "<strong>$1</strong>"
          );
        })
        .join("");
    })
    .join("\n");
}

function cleanHeadingText(raw: string): string {
  return raw
    .replace(/<[^>]+>/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTocHeadings(markdown: string): TocItem[] {
  const items: TocItem[] = [];
  let inCodeBlock = false;
  let index = 0;

  for (const line of markdown.split(/\r?\n/)) {
    if (line.trim().startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = line.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/);
    if (!match) continue;
    const level = match[1].length as 2 | 3;
    const text = cleanHeadingText(match[2]);
    if (!text || text.includes("면책 조항")) continue;

    index += 1;
    items.push({ id: `section-${index}`, level, text });
  }

  return items;
}

function estimateReadingMinutes(markdown: string): number {
  const plain = markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/[#*_>`~|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return Math.max(2, Math.round(plain.length / 480));
}

function extractNodeText(children: React.ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(extractNodeText).join("");
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(children)) {
    return extractNodeText(children.props.children);
  }
  return "";
}

const BODY_PART_META: { slug: string; name: string; hasTimeline?: boolean; hasMri?: boolean }[] = [
  { slug: "knee", name: "무릎", hasTimeline: true, hasMri: true },
  { slug: "shoulder", name: "어깨", hasTimeline: true, hasMri: true },
  { slug: "waist", name: "허리", hasMri: true },
  { slug: "neck", name: "목·경추", hasMri: true },
  { slug: "hip", name: "고관절" },
  { slug: "ankle", name: "발목·발" },
  { slug: "wrist", name: "손목" },
  { slug: "elbow", name: "팔꿈치" },
  { slug: "systemic", name: "전신·근력" },
];

function getBodyPartIndices(text: string): Set<number> {
  const lower = text.toLowerCase();
  const matched = new Set<number>();
  BODY_PART_GROUPS.forEach((keywords, idx) => {
    if (keywords.some((kw) => lower.includes(kw.toLowerCase()))) {
      matched.add(idx);
    }
  });
  return matched;
}

interface BlogDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "placeholder") {
    return {
      title: "문서를 찾을 수 없습니다 | 바른관절 헬프센터",
      description: "요청하신 페이지를 찾을 수 없습니다.",
    };
  }
  
  const post = getPostData(slug);
  if (!post) {
    return {
      title: "글을 찾을 수 없습니다 | 바른관절 헬프센터",
      description: "요청하신 글이 존재하지 않습니다."
    };
  }

  const seoTitle = formatSeoTitle(post.title, post.seoTitle);
  const seoDescription = formatSeoDescription(post.summary, `${post.category || "관절·척추"} 재활`);

  return {
    title: seoTitle,
    description: seoDescription,
    alternates: {
      canonical: `https://cholinus-exerciseismedicine.com/blog/${slug}/`,
    },
    openGraph: {
      title: formatDisplayTitle(post.title),
      description: post.summary,
      type: "article",
      url: `https://cholinus-exerciseismedicine.com/blog/${slug}/`,
      images: post.thumbnail ? [
        {
          url: post.thumbnail.startsWith('http') ? post.thumbnail : `https://cholinus-exerciseismedicine.com${post.thumbnail}`,
          width: 1200,
          height: 630,
          alt: formatDisplayTitle(post.title),
        }
      ] : [
        {
          url: "https://cholinus-exerciseismedicine.com/hero-bg.jpg",
          width: 1200,
          height: 630,
          alt: "바른관절 헬프센터",
        }
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: formatDisplayTitle(post.title),
      description: post.summary,
      images: post.thumbnail ? [post.thumbnail.startsWith('http') ? post.thumbnail : `https://cholinus-exerciseismedicine.com${post.thumbnail}`] : ["https://cholinus-exerciseismedicine.com/hero-bg.jpg"],
    }
  };
}

export async function generateStaticParams() {
  const posts = getSortedPostsData();
  if (posts.length === 0) {
    return [{ slug: "placeholder" }];
  }
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;

  if (slug === "placeholder") {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="mb-6">
          <Link
            href="/blog/"
            className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-teal-600 transition"
          >
            <ChevronLeft className="h-4 w-4" />
            목록으로 돌아가기
          </Link>
        </div>
        <div className="text-center py-20 rounded-3xl border border-dashed border-slate-300 bg-white">
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">문서를 찾을 수 없습니다</h1>
          <p className="text-xs text-slate-400 mt-2">요청하신 건강 상식 포스트가 존재하지 않거나 이동되었습니다.</p>
        </div>
      </div>
    );
  }

  const post = getPostData(slug);

  if (!post) {
    notFound();
  }

  // 관련 포스트 추출 (동일 신체 부위·태그 일치 점수 기반 추천)
  const allPosts = getSortedPostsData();
  const currentIndex = allPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const postCategory = post.category?.replace(/"/g, "") || "";
  const currentTitleParts = getBodyPartIndices(post.title);
  const currentBodyParts = getBodyPartIndices(
    `${post.title} ${(post.tags || []).join(" ")} ${post.slug}`
  );
  const primaryPartIdx =
    currentTitleParts.size > 0
      ? Array.from(currentTitleParts)[0]
      : currentBodyParts.size > 0
        ? Array.from(currentBodyParts)[0]
        : 8;
  const primaryPart = BODY_PART_META[primaryPartIdx] || BODY_PART_META[8];
  const matchedRoutine =
    primaryPart.slug === "systemic"
      ? {
          href: "/tools/rehab-routine/machine/",
          shortLabel: "기본 헬스 머신 안전 루틴 (7동작)",
        }
      : getRoutineLinkForBodyPart(primaryPart.slug);
  const currentTagSet = new Set((post.tags || []).map((t) => t.toLowerCase()));

  const relatedPosts = allPosts
    .filter((p) => p.slug !== slug)
    .map((p) => {
      let score = 0;
      const candidateTitleParts = getBodyPartIndices(p.title);
      candidateTitleParts.forEach((partIdx) => {
        if (currentTitleParts.has(partIdx)) score += 6;
      });
      const candidateParts = getBodyPartIndices(
        `${p.title} ${(p.tags || []).join(" ")} ${p.slug}`
      );
      candidateParts.forEach((partIdx) => {
        if (currentBodyParts.has(partIdx)) score += 4;
      });
      if (p.tags) {
        for (const tag of p.tags) {
          if (currentTagSet.has(tag.toLowerCase())) score += 2;
        }
      }
      const pCategory = p.category?.replace(/"/g, "");
      if (pCategory && pCategory === postCategory) score += 1;
      return { post: p, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.post.date.localeCompare(a.post.date);
    })
    .slice(0, 3)
    .map((item) => item.post);

  const tocItems = extractTocHeadings(post.content);
  const readingMinutes = estimateReadingMinutes(post.content);
  const tocQueue = [...tocItems];
  const resolveHeadingId = (children: React.ReactNode): string | undefined => {
    const normalized = cleanHeadingText(extractNodeText(children));
    if (!normalized) return undefined;
    const matchIdx = tocQueue.findIndex((item) => item.text === normalized);
    if (matchIdx !== -1) {
      const [found] = tocQueue.splice(matchIdx, 1);
      return found.id;
    }
    return undefined;
  };

  const postUrl = `https://cholinus-exerciseismedicine.com/blog/${slug}/`;
  const postImage = post.thumbnail
    ? (post.thumbnail.startsWith("http") ? post.thumbnail : `https://cholinus-exerciseismedicine.com${post.thumbnail}`)
    : "https://cholinus-exerciseismedicine.com/hero-bg.jpg";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["BlogPosting", "MedicalWebPage"],
      "mainEntityOfPage": postUrl,
      "url": postUrl,
      "headline": post.title,
      "image": [postImage],
      "datePublished": post.date,
      "dateModified": post.date,
      "lastReviewed": post.date,
      "description": post.summary,
      "aspect": ["Rehabilitation", "Physical Therapy"],
      "citation": [
        "https://health.kdca.go.kr",
        "https://pubmed.ncbi.nlm.nih.gov",
        "https://www.koa.or.kr"
      ],
      "audience": {
        "@type": "MedicalAudience",
        "audienceType": "Patients"
      },
      "author": DOCTOR_PERSON_SCHEMA,
      "reviewedBy": DOCTOR_PERSON_SCHEMA,
      "publisher": ORGANIZATION_PUBLISHER_SCHEMA
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "홈", "item": "https://cholinus-exerciseismedicine.com/" },
        { "@type": "ListItem", "position": 2, "name": "재활 블로그", "item": "https://cholinus-exerciseismedicine.com/blog/" },
        { "@type": "ListItem", "position": 3, "name": post.title, "item": postUrl }
      ]
    }
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <ReadingProgressBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* 🧭 시각적 브레드크럼(Breadcrumb) 내비게이션 (구조적 SEO 강화) */}
      <nav aria-label="현재 위치" className="mb-6">
        <ol className="flex items-center space-x-2 text-xs sm:text-sm font-medium text-slate-500">
          <li>
            <Link href="/" className="hover:text-teal-600 transition">홈</Link>
          </li>
          <li>
            <ChevronRight className="h-4 w-4 text-slate-400" />
          </li>
          <li>
            <Link href="/blog/" className="hover:text-teal-600 transition">재활 블로그</Link>
          </li>
          {post.category && (
            <>
              <li>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </li>
              <li>
                <span className="text-slate-700 font-semibold">{post.category.replace(/"/g, "")}</span>
              </li>
            </>
          )}
        </ol>
      </nav>

      {/* 💰 구글 애드센스 상단 광고 (승인 후 실제 슬롯 ID로 활성화) */}
      {/* <AdSense slot="5556667770" /> */}

      {/* 본문 콘텐츠 카드 */}
      <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        {/* 헤더 영역 */}
        <header className="border-b border-slate-100 pb-6 mb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs mb-4">
            {extractTitleBadges(post.title).length > 0 ? (
              extractTitleBadges(post.title).map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1 rounded bg-teal-50 px-2.5 py-1 font-semibold text-teal-700"
                >
                  {badge}
                </span>
              ))
            ) : (
              <span className="inline-flex items-center gap-1 rounded bg-teal-50 px-2.5 py-1 font-semibold text-teal-700">
                {post.category}
              </span>
            )}
            <span className="flex items-center gap-1 text-slate-400">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {post.date}
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              약 {readingMinutes}분 읽기
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 sm:text-3xl leading-tight mb-6">
            {formatDisplayTitle(post.title)}
          </h1>
          {post.thumbnail && (
            <div className="relative w-full rounded-2xl overflow-hidden mb-6 shadow-sm bg-slate-50 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={post.thumbnail.startsWith('http') ? post.thumbnail : post.thumbnail} 
                alt={post.title} 
                className="w-full h-auto object-contain max-h-[700px]"
              />
            </div>
          )}
        </header>

        {/* 전문의 의학 검수 및 운동 중단 레드플래그 기준 (E-E-A-T 공통 블록) */}
        <MedicalReviewBadge reviewedDate={post.date} showRedFlags />

        {/* 긴 글 빠른 탐색용 접이식 목차 (3개 이상 소제목일 때 표시) */}
        {tocItems.length >= 3 && (
          <nav
            aria-label="글 목차"
            className="mb-8 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5"
          >
            <details open>
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-bold text-slate-800">
                <span className="inline-flex items-center gap-2">
                  <List className="h-4 w-4 text-teal-600" aria-hidden="true" />
                  이 글의 목차 ({tocItems.length}개 항목)
                </span>
                <span className="text-xs font-medium text-slate-400">접기/펼치기</span>
              </summary>
              <ol className="mt-3 space-y-1.5 border-t border-slate-200/80 pt-3 text-xs sm:text-sm">
                {tocItems.map((item) => (
                  <li
                    key={item.id}
                    className={item.level === 3 ? "pl-4 text-slate-600" : "font-medium text-slate-700"}
                  >
                    <a
                      href={`#${item.id}`}
                      className="inline-block py-0.5 hover:text-teal-700 hover:underline transition"
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
              </ol>
            </details>
          </nav>
        )}

        {/* 마크다운 렌더링 영역 */}
        <div className="prose max-w-none text-sm sm:text-base leading-relaxed text-slate-700">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw]}
            components={{
              h2: (props) => {
                const { node: _node, children, ...rest } = props;
                void _node;
                const headingId = resolveHeadingId(children);
                return (
                  <h2 id={headingId} className="scroll-mt-24" {...rest}>
                    {children}
                  </h2>
                );
              },
              h3: (props) => {
                const { node: _node, children, ...rest } = props;
                void _node;
                const headingId = resolveHeadingId(children);
                return (
                  <h3 id={headingId} className="scroll-mt-24" {...rest}>
                    {children}
                  </h3>
                );
              },
              a: ({ href, children }: { href?: string, children?: React.ReactNode }) => {
                if (href && (href.includes("youtube.com") || href.includes("youtu.be"))) {
                  const hasTimestamp = /[?&](?:t|start)=\d+/i.test(href);
                  let videoId = "";
                  if (!hasTimestamp) {
                    if (href.includes("youtu.be/")) {
                      videoId = href.split("youtu.be/")[1].split(/[?&]/)[0];
                    } else if (href.includes("v=")) {
                      videoId = href.split("v=")[1].split("&")[0];
                    } else if (href.includes("embed/")) {
                      videoId = href.split("embed/")[1].split(/[?&]/)[0];
                    }
                  }

                  if (videoId) {
                    const captionText = extractNodeText(children).trim();
                    return (
                      <span className="block my-6">
                        <span className="block relative pb-[56.25%] h-0 rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-slate-900">
                          <iframe
                            className="absolute top-0 left-0 w-full h-full"
                            src={`https://www.youtube.com/embed/${videoId}?rel=0`}
                            title={captionText || "바른관절 헬프센터 재활 시연 영상"}
                            loading="lazy"
                            style={{ border: 0 }}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                          />
                        </span>
                      </span>
                    );
                  }
                }
                const isExternal = href?.startsWith("http");
                return (
                  <a 
                    href={href} 
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="text-teal-600 font-medium hover:underline"
                  >
                    {children}
                  </a>
                );
              },
              table: (props) => {
                const { node: _node, children, ...rest } = props;
                void _node;
                return (
                  <div className="my-6 overflow-x-auto -mx-2 px-2 sm:mx-0 sm:px-0">
                    <table {...rest}>{children}</table>
                  </div>
                );
              },
              img: (props) => {
                const { node: _node, alt, ...rest } = props;
                void _node;
                return (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    {...rest}
                    alt={alt || ""}
                    referrerPolicy="no-referrer"
                    className="rounded-xl mx-auto block max-w-full h-auto"
                    loading="lazy"
                    decoding="async"
                  />
                );
              }
            }}
          >
            {normalizeBoldMarkdown(post.content)}
          </ReactMarkdown>
        </div>

        {/* 태그 영역 */}
        {post.tags && post.tags.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {Array.from(new Set(post.tags)).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
              >
                <Tag className="h-3 w-3" />
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* 부위별 맞춤 자가진단 · 통증 신호등 셀프 재활 · 실전 도구 완결 동선 */}
        <aside
          aria-label="맞춤 자가진단 및 셀프 재활 도구"
          className="mt-8 rounded-2xl border border-teal-200/80 bg-teal-50/50 p-5"
        >
          <p className="text-sm font-extrabold text-slate-900">
            {primaryPart.name} 증상 점검부터 셀프 재활까지 바로 이어서 확인하세요
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link
              href={`/diagnosis/${primaryPart.slug}/`}
              className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition"
            >
              {primaryPart.name} 1분 자가진단
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href={matchedRoutine.href}
              className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition"
            >
              {matchedRoutine.shortLabel}
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            {primaryPart.hasTimeline && (
              <Link
                href="/tools/rehab-timeline/"
                className="inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-white px-3.5 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-50 transition"
              >
                수술 후 재활 주차 계산기
              </Link>
            )}
            {primaryPart.hasMri && (
              <Link
                href="/tools/mri-decoder/"
                className="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-white px-3.5 py-2 text-xs font-bold text-sky-800 hover:bg-sky-50 transition"
              >
                MRI 판독지 쉬운 해석기
              </Link>
            )}
            <Link
              href="/disease/"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-teal-300 hover:text-teal-700 transition"
            >
              관절·척추 질환 사전
            </Link>
          </div>
        </aside>

        {/* 🩺 공통 의학적 면책 고지 (본문에 이미 면책 문구가 없을 때만 간결하게 표시) */}
        {!/(의학적\s*(안내|면책)|진단과\s*치료를\s*대신할\s*수\s*없)/.test(post.content) && (
          <aside
            aria-label="의학적 면책 고지"
            className="mt-7 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600"
          >
            <p>
              본 글은 일반 교육 목적의 의학 정보이며 대면 진단을 대신할 수 없습니다. 통증이나 저림이 지속되면 정형외과 전문의 진료를 받으시기 바랍니다.
            </p>
          </aside>
        )}

        {/* 📚 공신력 있는 의학 학술 참고문헌 및 기관 출처 (E-E-A-T 강화) */}
        <MedicalReferences 
          title={post.title} 
          category={post.category} 
          tags={post.tags} 
        />

        {/* 바이럴 공유 버튼 */}
        <div className="mt-8 flex justify-center border-t border-slate-100 pt-8">
          <ShareButtons 
            title={`${post.title} - 바른관절 헬프센터`} 
            text={post.summary} 
          />
        </div>

        {/* 💌 뉴스레터 구독 섹션 */}
        <div className="mt-10">
          <NewsletterForm />
        </div>

        {/* 이전 글 / 다음 글 네비게이션 */}
        <nav className="mt-12 flex flex-col sm:flex-row justify-between gap-4 border-t border-slate-100 pt-8" aria-label="이전 및 다음 글">
          {prevPost ? (
            <Link href={`/blog/${prevPost.slug}/`} className="group flex flex-1 flex-col items-start rounded-2xl border border-slate-200 bg-white p-4 hover:border-teal-500/50 hover:shadow-sm transition">
              <span className="text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1"><ChevronLeft className="h-3 w-3" aria-hidden="true" /> 이전 글</span>
              <span className="text-sm font-bold text-slate-800 line-clamp-1 group-hover:text-teal-700 transition">{formatDisplayTitle(prevPost.title)}</span>
            </Link>
          ) : (
            <div className="flex-1"></div>
          )}
          {nextPost ? (
            <Link href={`/blog/${nextPost.slug}/`} className="group flex flex-1 flex-col items-end rounded-2xl border border-slate-200 bg-white p-4 hover:border-teal-500/50 hover:shadow-sm transition text-right">
              <span className="text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1">다음 글 <ChevronRight className="h-3 w-3" aria-hidden="true" /></span>
              <span className="text-sm font-bold text-slate-800 line-clamp-1 group-hover:text-teal-700 transition">{formatDisplayTitle(nextPost.title)}</span>
            </Link>
          ) : (
            <div className="flex-1"></div>
          )}
        </nav>
      </article>

      {/* 추천 관련 칼럼 영역 (구조적 고립 탈피 및 내부 링크 순환) */}
      {relatedPosts.length > 0 && (
        <div className="mt-12 mb-8">
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-6 border-b border-slate-200 pb-3">
            <BookOpen className="h-5 w-5 text-teal-600" />
            추천 관련 재활 칼럼
          </h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {relatedPosts.map((relatedPost) => (
              <Link
                key={relatedPost.slug}
                href={`/blog/${relatedPost.slug}/`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md hover:border-teal-500/50"
              >
                <div>
                  <div className="flex items-center gap-2 text-[10px] text-slate-400 mb-2">
                    <span className="font-semibold text-teal-600">
                      {relatedPost.category?.replace(/"/g, "") || "기타"}
                    </span>
                    <span>•</span>
                    <span>{relatedPost.date}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 line-clamp-2 group-hover:text-teal-700 transition">
                    {formatDisplayTitle(relatedPost.title)}
                  </h4>
                </div>
                <div className="mt-4 flex items-center justify-end text-xs font-semibold text-teal-600 opacity-0 group-hover:opacity-100 transition">
                  읽어보기 <ArrowRight className="ml-1 h-3 w-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 💰 구글 애드센스 하단 광고 (승인 후 실제 슬롯 ID로 활성화) */}
      {/* <AdSense slot="9998887770" /> */}
    </div>
  );
}
