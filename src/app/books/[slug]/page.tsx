import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ListChecks,
  UserCheck,
} from "lucide-react";
import { getAllBooks, getBookBySlug, getPrimaryStore } from "@/lib/books";
import BookStoreButton from "@/components/BookStoreButton";
import MedicalReviewBadge from "@/components/MedicalReviewBadge";
import MedicalReferences from "@/components/MedicalReferences";
import { DOCTOR_PERSON_SCHEMA, SITE_URL } from "@/lib/seo";

interface BookDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllBooks().map((book) => ({
    slug: book.slug,
  }));
}

export async function generateMetadata({
  params,
}: BookDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = getBookBySlug(slug);

  if (!book) {
    return {
      title: "도서를 찾을 수 없습니다 | 바른관절 헬프센터",
    };
  }

  return {
    title: `${book.title} (${book.subtitle}) | 바른관절 헬프센터`,
    description: book.shortSummary,
    keywords: book.keywords,
    alternates: {
      canonical: `${SITE_URL}/books/${book.slug}/`,
    },
    openGraph: {
      title: `${book.title} - ${book.subtitle}`,
      description: book.shortSummary,
      url: `${SITE_URL}/books/${book.slug}/`,
      type: "book",
      locale: "ko_KR",
      images: [
        {
          url: `${SITE_URL}${book.coverImage}`,
          alt: book.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${book.title} - ${book.subtitle}`,
      description: book.shortSummary,
      images: [`${SITE_URL}${book.coverImage}`],
    },
  };
}

const PRINCIPLE_CARD_STYLES = {
  emerald: {
    box: "border-emerald-200/80 bg-emerald-50/50",
    badge: "text-emerald-800",
  },
  amber: {
    box: "border-amber-200/80 bg-amber-50/50",
    badge: "text-amber-900",
  },
  rose: {
    box: "border-rose-200/80 bg-rose-50/50",
    badge: "text-rose-800",
  },
  teal: {
    box: "border-teal-200/80 bg-teal-50/50",
    badge: "text-teal-800",
  },
  indigo: {
    box: "border-indigo-200/80 bg-indigo-50/50",
    badge: "text-indigo-800",
  },
} as const;

const COMPANION_TOOLS = [
  {
    slug: "rehab-routine" as const,
    href: "/tools/rehab-routine/",
    title: "통증 신호등 셀프 재활 루틴",
    description:
      "전신 9개 영역 85개 재활 동작을 일러스트, 버티기 타이머, 초록·노랑·빨강 신호등 체크로 직접 따라 합니다.",
    defaultBox:
      "border-emerald-200/90 bg-emerald-50/50 hover:border-emerald-400",
    hoverText: "group-hover:text-emerald-700",
    badgeStyle: "bg-emerald-100 text-emerald-800",
  },
  {
    slug: "rehab-timeline" as const,
    href: "/tools/rehab-timeline/",
    title: "무릎·어깨 수술 후 재활 주차 계산기",
    description:
      "수술 날짜를 입력해 현재 경과 주차와 허용·금지 동작을 한눈에 확인합니다.",
    defaultBox:
      "border-indigo-200/80 bg-indigo-50/40 hover:border-indigo-300",
    hoverText: "group-hover:text-indigo-700",
    badgeStyle: "bg-indigo-100 text-indigo-800",
  },
  {
    slug: "clinic-prep" as const,
    href: "/tools/clinic-prep/",
    title: "진료실 준비 1장 요약표",
    description:
      "외래 방문 전 통증 부위와 필수 질문 3가지를 1장으로 정리합니다.",
    defaultBox: "border-teal-200/80 bg-teal-50/40 hover:border-teal-300",
    hoverText: "group-hover:text-teal-700",
    badgeStyle: "bg-teal-100 text-teal-800",
  },
];

export default async function BookDetailPage({ params }: BookDetailPageProps) {
  const { slug } = await params;
  const book = getBookBySlug(slug);

  if (!book) {
    notFound();
  }

  const primaryStore = getPrimaryStore(book);
  const orderedTools = [...COMPANION_TOOLS].sort((a, b) => {
    if (a.slug === book.recommendedToolSlug) return -1;
    if (b.slug === book.recommendedToolSlug) return 1;
    return 0;
  });

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Book",
      name: book.title,
      alternateName: book.subtitle,
      author: DOCTOR_PERSON_SCHEMA,
      bookFormat: "https://schema.org/EBook",
      datePublished: book.publishedDate,
      inLanguage: "ko",
      ...(book.isbn ? { isbn: book.isbn } : {}),
      ...(book.publisher
        ? {
            publisher: {
              "@type": "Organization",
              name: book.publisher,
            },
          }
        : {}),
      description: book.description.join(" "),
      image: `${SITE_URL}${book.coverImage}`,
      url: `${SITE_URL}/books/${book.slug}/`,
      ...(primaryStore
        ? {
            offers: {
              "@type": "Offer",
              url: primaryStore.url,
              availability: "https://schema.org/InStock",
            },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "홈",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "센터장 저서",
          item: `${SITE_URL}/books/`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: book.title,
          item: `${SITE_URL}/books/${book.slug}/`,
        },
      ],
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-8">
        {/* 브레드크럼 및 목록 돌아가기 */}
        <div className="flex items-center justify-between text-xs sm:text-sm text-slate-500">
          <Link
            href="/books/"
            className="inline-flex items-center gap-1 font-semibold hover:text-teal-700 transition"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            센터장 저서 목록으로
          </Link>
          <span className="hidden sm:inline text-slate-400">
            제{book.seriesNumber}권 · {book.format}
          </span>
        </div>

        {/* 상단 도서 히어로 카드 */}
        <section className="overflow-hidden rounded-3xl border border-amber-200/80 bg-white shadow-md">
          <div className="grid md:grid-cols-12 items-stretch">
            <div className="md:col-span-5 bg-slate-100 relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={book.coverImage}
                alt={book.coverAlt}
                fetchPriority="high"
                className="h-full w-full object-cover object-[center_62%] min-h-[320px]"
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-amber-100 border border-amber-200 px-3 py-0.5 text-xs font-bold text-amber-900">
                    {book.format}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-teal-50 border border-teal-200 px-3 py-0.5 text-xs font-bold text-teal-700">
                    {book.tagline}
                  </span>
                </div>

                <h1 className="mt-4 text-2xl sm:text-3xl font-black tracking-tight text-slate-900 leading-snug">
                  {book.title}
                </h1>
                <p className="mt-1.5 text-base sm:text-lg font-bold text-teal-700">
                  {book.subtitle}
                </p>

                <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 text-xs sm:text-sm text-slate-600 border-y border-slate-100 py-3">
                  <div>
                    <dt className="inline text-slate-400 mr-1.5">저자</dt>
                    <dd className="inline font-semibold text-slate-800">
                      {book.author} ({book.authorRole})
                    </dd>
                  </div>
                  <div>
                    <dt className="inline text-slate-400 mr-1.5">출간</dt>
                    <dd className="inline font-semibold text-slate-800">
                      {book.publishedDate.replace(/-/g, ".")}
                    </dd>
                  </div>
                  {book.publisher && (
                    <div>
                      <dt className="inline text-slate-400 mr-1.5">출판사</dt>
                      <dd className="inline font-semibold text-slate-800">
                        {book.publisher}
                      </dd>
                    </div>
                  )}
                </dl>

                <blockquote className="mt-5 rounded-2xl bg-amber-50/70 border-l-4 border-amber-400 px-4 py-3 text-sm sm:text-base font-bold text-slate-800">
                  &ldquo;{book.hookQuestion}&rdquo;
                </blockquote>

                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  {book.shortSummary}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5">
                <div className="flex flex-wrap gap-3">
                  {book.stores.map((store) => (
                    <BookStoreButton
                      key={store.name}
                      url={store.url}
                      storeName={store.name}
                      formatLabel={store.formatLabel}
                      bookSlug={book.slug}
                      bookTitle={book.title}
                      placement="book_detail_top"
                      variant={store.primary ? "primary" : "outline"}
                      className="flex-1 sm:flex-none"
                    />
                  ))}
                </div>
                <p className="text-[11px] text-slate-400">
                  본 사이트에서는 자체 결제 없이 교보문고 공식 판매 페이지로 이동합니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 책 소개 본문 */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900 mb-4">
            <BookOpen className="h-5 w-5 text-teal-600" aria-hidden="true" />
            책 소개
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            {book.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* 책 구성 안내 */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
            <ListChecks className="h-5 w-5 text-teal-600" aria-hidden="true" />
            책 구성 한눈에 보기
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            {book.partStructure.map((part) => (
              <div
                key={part.label}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
              >
                <span className="inline-flex items-center rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-bold text-teal-800">
                  {part.label}
                </span>
                <h3 className="mt-2.5 text-base font-extrabold text-slate-900">
                  {part.title}
                </h3>
                <ul className="mt-3 space-y-2">
                  {part.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-600"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 수록 영역 & 단계 구성 */}
          <div className="rounded-2xl border border-teal-100 bg-teal-50/40 p-5 space-y-4">
            <div>
              <p className="text-xs font-bold text-teal-800 mb-2">
                {book.bodyPartsLabel ?? "주요 수록 영역"}
              </p>
              <div className="flex flex-wrap gap-2">
                {book.bodyParts.map((part) => (
                  <span
                    key={part}
                    className="rounded-full bg-white border border-teal-200 px-3 py-1 text-xs font-bold text-teal-800 shadow-2xs"
                  >
                    {part}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-teal-800 mb-2">
                {book.exerciseStepsLabel ?? "핵심 단계 구성"}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700">
                {book.exerciseSteps.map((step, idx) => (
                  <div key={step} className="inline-flex items-center gap-1.5">
                    <span className="rounded-lg bg-white border border-slate-200 px-2.5 py-1">
                      {idx + 1}. {step}
                    </span>
                    {idx < book.exerciseSteps.length - 1 && (
                      <ChevronRight
                        className="h-3.5 w-3.5 text-teal-500"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 핵심 의학 원리 미리보기 (도서별 맞춤 해설) */}
        {book.corePrinciples && (
          <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="text-xl font-bold text-slate-900">
              {book.corePrinciples.heading}
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              {book.corePrinciples.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {book.corePrinciples.cards.map((card) => {
                const style = PRINCIPLE_CARD_STYLES[card.tone];
                return (
                  <div
                    key={card.badge}
                    className={`rounded-2xl border p-4 ${style.box}`}
                  >
                    <p className={`text-xs font-extrabold ${style.badge}`}>
                      {card.badge}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 이런 분들께 권합니다 */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4">
            이런 분들께 권합니다
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {book.recommendedFor.map((target) => (
              <li
                key={target}
                className="flex items-start gap-2.5 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-700"
              >
                <CheckCircle2
                  className="h-5 w-5 text-teal-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{target}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 저자 소개 미니 카드 */}
        <section className="rounded-3xl border border-teal-200/80 bg-gradient-to-br from-teal-50/50 via-white to-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <div className="h-24 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-teal-200 bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/doctor-jo-hyungjun.jpg"
                alt="조형준 정형외과 전문의 프로필 사진"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-center sm:justify-start">
                <h2 className="text-lg font-extrabold text-slate-900 flex items-center justify-center sm:justify-start gap-1.5">
                  <UserCheck className="h-5 w-5 text-teal-600" aria-hidden="true" />
                  저자 조형준
                </h2>
                <span className="inline-flex self-center sm:self-auto rounded-full bg-teal-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                  정형외과 전문의 · 의학박사
                </span>
              </div>
              <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                현 굳쎈 정형외과 의원 원장, 경희대학교 의과대학 외래교수, 바른관절 헬프센터 센터장.
                15년 임상 경험을 바탕으로 진료실 밖에서도 환자가 스스로 관절을 지킬 수 있는 재활 정보를 정리합니다.
              </p>
              <Link
                href="/about/"
                className="mt-3 inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-teal-700 hover:underline"
              >
                저자 전체 약력 보기
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 저자의 집필 이야기 브리핑 연결 (있는 경우) */}
        {book.storyPostSlug && (
          <section className="rounded-3xl border border-amber-200/80 bg-gradient-to-r from-amber-50/70 via-white to-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center rounded-full bg-amber-100 border border-amber-200 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                  센터장 브리핑 · 집필 이야기
                </span>
                <h2 className="mt-2 text-lg font-extrabold text-slate-900">
                  {book.storyPostHeading ?? "이 책의 집필 이야기"}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {book.storyPostTitle ??
                    "진료실 밖 재활 50%의 의미와 이 책의 집필 계기를 브리핑으로 먼저 읽어보세요."}
                </p>
              </div>
              <Link
                href={`/blog/${book.storyPostSlug}/`}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 px-5 py-3 text-sm font-bold text-white transition"
              >
                <span>집필 브리핑 읽기</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        )}

        {/* 함께 쓰면 좋은 바른관절 무료 도구 */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            책과 함께 활용하면 좋은 무료 도구
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {orderedTools.map((tool) => {
              const isHighlighted = tool.slug === book.recommendedToolSlug;
              return (
                <Link
                  key={tool.slug}
                  href={tool.href}
                  className={`group rounded-2xl border p-5 transition ${tool.defaultBox}`}
                >
                  {isHighlighted && book.recommendedToolBadge && (
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold mb-2 ${tool.badgeStyle}`}
                    >
                      {book.recommendedToolBadge}
                    </span>
                  )}
                  <p className={`text-sm font-extrabold text-slate-900 ${tool.hoverText}`}>
                    {tool.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {tool.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 전문의 검수 배지 및 학술 참고 기관 */}
        <MedicalReviewBadge reviewedDate={book.publishedDate} showRedFlags />
        <MedicalReferences
          title={book.title}
          category="센터장 저서"
          tags={book.keywords}
        />

        {/* 하단 구매 안내 및 면책 문구 */}
        {primaryStore && (
          <section className="rounded-3xl bg-slate-900 p-6 sm:p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-bold text-amber-400">
                {book.format} · {primaryStore.name}
              </p>
              <h2 className="mt-1 text-lg sm:text-xl font-extrabold">
                {book.title}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-300">
                교보문고에서 책 상세 정보와 미리보기를 바로 확인해 보세요.
              </p>
            </div>
            <BookStoreButton
              url={primaryStore.url}
              storeName={primaryStore.name}
              formatLabel={primaryStore.formatLabel}
              bookSlug={book.slug}
              bookTitle={book.title}
              placement="book_detail_bottom"
              variant="primary"
              className="w-full sm:w-auto"
            />
          </section>
        )}

        <div className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-slate-100/80 px-4 py-3.5 text-xs text-slate-600">
          <AlertCircle className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{book.disclaimer}</p>
        </div>
      </div>
    </div>
  );
}
