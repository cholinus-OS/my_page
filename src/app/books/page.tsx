import Link from "next/link";
import type { Metadata } from "next";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  AlertCircle,
  Bookmark,
} from "lucide-react";
import { getAllBooks, getPrimaryStore } from "@/lib/books";
import BookStoreButton from "@/components/BookStoreButton";
import MedicalReviewBadge from "@/components/MedicalReviewBadge";
import MedicalReferences from "@/components/MedicalReferences";
import { DOCTOR_PERSON_SCHEMA, ORGANIZATION_PUBLISHER_SCHEMA, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "센터장 저서 · 다시 걷는 무릎 & 진짜 재활 처방전 | 바른관절 헬프센터",
  description:
    "정형외과 전문의 조형준 센터장이 직접 집필한 무릎 수술 후 재활 안내서 《다시 걷는 무릎》과 《정형외과 의사의 진짜 재활 처방전》 전자책(eBook)을 한곳에서 확인하세요.",
  alternates: {
    canonical: `${SITE_URL}/books/`,
  },
  openGraph: {
    title: "센터장 저서 · 다시 걷는 무릎 & 진짜 재활 처방전 | 바른관절 헬프센터",
    description:
      "정형외과 전문의 조형준 센터장이 직접 집필한 관절·무릎 수술 재활 도서 서재입니다.",
    url: `${SITE_URL}/books/`,
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: `${SITE_URL}/images/books/walking-knee-again.jpg`,
        alt: "다시 걷는 무릎 전자책 서점 목업 표지",
      },
      {
        url: `${SITE_URL}/images/books/real-rehab-prescription.jpg`,
        alt: "정형외과 의사의 진짜 재활 처방전 전자책 목업 표지",
      },
    ],
  },
};

export default function BooksPage() {
  const books = getAllBooks();
  const featuredBook = books[0];
  const otherBooks = books.slice(1);
  const featuredPrimaryStore = featuredBook
    ? getPrimaryStore(featuredBook)
    : undefined;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "센터장 저서 | 바른관절 헬프센터",
      url: `${SITE_URL}/books/`,
      description:
        "정형외과 전문의 조형준 센터장이 직접 집필한 재활 의학 도서 목록입니다.",
      author: DOCTOR_PERSON_SCHEMA,
      publisher: ORGANIZATION_PUBLISHER_SCHEMA,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: books.map((book, index) => {
          const primaryStore = getPrimaryStore(book);
          return {
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Book",
              name: book.title,
              alternateName: book.subtitle,
              author: DOCTOR_PERSON_SCHEMA,
              bookFormat: "https://schema.org/EBook",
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
          };
        }),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "센터장 저서", item: `${SITE_URL}/books/` },
      ],
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 상단 히어로 헤더 */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-amber-50/70 via-white to-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-200 px-3.5 py-1 text-xs font-bold text-amber-800">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            조형준 센터장 공식 저서 서재
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            진료실 밖에서 내 관절을 지키는{" "}
            <span className="text-teal-600">센터장 저서</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
            바른관절 헬프센터 조형준 정형외과 전문의가 직접 집필한 출간 도서를 한곳에 모았습니다.
            자체 판매 없이 공식 서점(교보문고) 링크로 안전하게 연결됩니다.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 mt-10 space-y-12">
        {/* 대표 최신 출간작 스포트라이트 */}
        {featuredBook && (
          <section aria-labelledby="featured-book-heading">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-3 py-1 text-xs font-extrabold text-slate-950">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  최신 출간 · 제{featuredBook.seriesNumber}권
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {featuredBook.format}
                </span>
              </div>
              <span className="text-xs text-slate-400">
                출간일 {featuredBook.publishedDate.replace(/-/g, ".")}
              </span>
            </div>

            <article className="overflow-hidden rounded-3xl border border-amber-200/80 bg-white shadow-md">
              <div className="grid md:grid-cols-12 items-stretch">
                {/* 왼쪽 목업 이미지 */}
                <div className="md:col-span-5 bg-slate-100 relative overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featuredBook.coverImage}
                    alt={featuredBook.coverAlt}
                    fetchPriority="high"
                    className="h-full w-full object-cover object-[center_62%] min-h-[300px] sm:min-h-[380px]"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center rounded-full bg-slate-900/80 backdrop-blur-sm px-3 py-1 text-xs font-bold text-amber-300">
                      {featuredBook.tagline}
                    </span>
                  </div>
                </div>

                {/* 오른쪽 상세 안내 */}
                <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <p className="text-sm font-bold text-teal-700">
                      &ldquo;{featuredBook.hookQuestion}&rdquo;
                    </p>
                    <h2
                      id="featured-book-heading"
                      className="mt-2 text-2xl sm:text-3xl font-black tracking-tight text-slate-900 leading-snug"
                    >
                      <Link
                        href={`/books/${featuredBook.slug}/`}
                        className="hover:text-teal-700 transition"
                      >
                        {featuredBook.title}
                      </Link>
                    </h2>
                    <p className="mt-1.5 text-base font-bold text-slate-600">
                      {featuredBook.subtitle}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {featuredBook.author} 지음 ({featuredBook.authorRole})
                    </p>

                    <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {featuredBook.shortSummary}
                    </p>

                    {/* 수록 영역 태그 */}
                    <div className="mt-5">
                      <p className="text-xs font-bold text-slate-700 mb-2">
                        {featuredBook.bodyPartsLabel ?? "주요 수록 영역"}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {featuredBook.bodyParts.map((part) => (
                          <span
                            key={part}
                            className="rounded-full bg-teal-50 border border-teal-200/70 px-2.5 py-0.5 text-xs font-semibold text-teal-700"
                          >
                            {part}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* 추천 독자 */}
                    <div className="mt-6 rounded-2xl bg-slate-50 border border-slate-100 p-4 sm:p-5">
                      <p className="text-xs font-bold text-slate-800 mb-2.5">
                        이런 분들께 권합니다
                      </p>
                      <ul className="space-y-1.5">
                        {featuredBook.recommendedFor.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs sm:text-sm text-slate-600"
                          >
                            <CheckCircle2
                              className="h-4 w-4 text-teal-600 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* 하단 액션 버튼 */}
                  <div className="mt-7 pt-5 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                    {featuredPrimaryStore && (
                      <BookStoreButton
                        url={featuredPrimaryStore.url}
                        storeName={featuredPrimaryStore.name}
                        formatLabel={featuredPrimaryStore.formatLabel}
                        bookSlug={featuredBook.slug}
                        bookTitle={featuredBook.title}
                        placement="books_list"
                        variant="primary"
                        className="flex-1"
                      />
                    )}
                    <Link
                      href={`/books/${featuredBook.slug}/`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-5 py-3 text-sm font-bold text-slate-700 transition"
                    >
                      <span>책 구성 자세히 보기</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* 2권 이상 출간 시 자동으로 채워지는 서재 목록 */}
        {otherBooks.length > 0 && (
          <section aria-labelledby="all-books-heading">
            <h2
              id="all-books-heading"
              className="text-xl font-bold text-slate-900 mb-5"
            >
              전체 출간 도서
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherBooks.map((book) => {
                const primaryStore = getPrimaryStore(book);
                return (
                  <article
                    key={book.slug}
                    className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition"
                  >
                    <Link
                      href={`/books/${book.slug}/`}
                      className="aspect-[4/3] w-full overflow-hidden bg-slate-100 block"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={book.coverImage}
                        alt={book.coverAlt}
                        className="h-full w-full object-cover object-[center_62%] transition-transform duration-500 hover:scale-105"
                        loading="lazy"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <span className="inline-flex items-center rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                          제{book.seriesNumber}권 · {book.format}
                        </span>
                        <h3 className="mt-2.5 text-lg font-extrabold text-slate-900">
                          <Link
                            href={`/books/${book.slug}/`}
                            className="hover:text-teal-700 transition"
                          >
                            {book.title}
                          </Link>
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-slate-500">
                          {book.subtitle}
                        </p>
                        <p className="mt-2.5 text-sm text-slate-600 line-clamp-3 leading-relaxed">
                          {book.shortSummary}
                        </p>
                      </div>
                      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                        <Link
                          href={`/books/${book.slug}/`}
                          className="text-xs font-bold text-teal-700 hover:underline inline-flex items-center gap-0.5"
                        >
                          자세히 보기
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        {primaryStore && (
                          <BookStoreButton
                            url={primaryStore.url}
                            storeName={primaryStore.name}
                            bookSlug={book.slug}
                            bookTitle={book.title}
                            placement="books_list"
                            variant="outline"
                            label={`${primaryStore.name} 이동`}
                            className="text-xs px-3 py-1.5"
                          />
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* 전문의 집필 원칙 및 재활 독서 활용 가이드 (고유 의학 해설 보강) */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-50 border border-teal-200 text-teal-700">
              <Bookmark className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                진료실 밖에서 재활 책을 안전하게 활용하는 3가지 원칙
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                바른관절 헬프센터의 저서는 단편적인 스트레칭 모음이 아니라, 정형외과 외래와 수술 현장에서 환자가 가장 자주 겪는 시행착오를 줄이기 위해 임상 가이드라인과 재활 의학 원리를 순서대로 정리한 환자 교육 자료입니다.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5">
              <p className="text-xs font-bold text-teal-700">원칙 1 · 진단 우선</p>
              <h3 className="mt-1 text-sm font-extrabold text-slate-900">통증의 원인을 먼저 구분합니다</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                같은 어깨·무릎 통증이라도 급성 염증기, 수술 직후 보호기, 만성 근력 저하기에 따라 허용되는 동작이 완전히 다릅니다. 자가 운동을 시작하기 전 먼저 전문의 진료를 통해 현재 단계와 금지 동작을 확인하는 것이 안전합니다.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5">
              <p className="text-xs font-bold text-teal-700">원칙 2 · 통증 신호등 점검</p>
              <h3 className="mt-1 text-sm font-extrabold text-slate-900">강도는 땀이 아니라 반응으로 정합니다</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                운동 중 날카로운 찌름이나 관절 걸림이 나타나거나, 다음 날 아침까지 붓기와 통증이 남는다면 부하가 과했다는 신호입니다. 모든 동작을 낮은 강도에서 시작해 관절의 다음 날 반응을 보며 점진적으로 올리는 원칙을 안내합니다.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5">
              <p className="text-xs font-bold text-teal-700">원칙 3 · 부위별 1동작 집중</p>
              <h3 className="mt-1 text-sm font-extrabold text-slate-900">불편한 부위만 골라 꾸준히 쌓습니다</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                처음부터 여러 동작을 한꺼번에 따라 하면 자세가 무너지고 어느 동작이 통증을 유발했는지 알기 어렵습니다. 불편한 관절 1곳의 기초 동작부터 준비 자세, 호흡과 템포, 흔한 실수를 점검하며 일상 루틴으로 정착시키는 방식을 권합니다.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 text-xs sm:text-sm">
            <p className="text-slate-600">
              저자의 상세 학력, 학회 활동 및 콘텐츠 의학 감수 기준은 소개 페이지에서 확인하실 수 있습니다.
            </p>
            <Link
              href="/about/"
              className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-slate-900 hover:bg-slate-800 px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition"
            >
              저자 프로필 및 감수 원칙 보기
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 전문의 검수 배지 및 학술 참고 기관 */}
        <MedicalReviewBadge
          reviewedDate={featuredBook?.publishedDate ?? "2026-12-07"}
          showRedFlags={false}
        />
        <MedicalReferences
          title="센터장 저서 · 관절·무릎 수술 후 재활 가이드"
          category="센터장 저서"
          tags={["관절재활", "무릎수술재활", "근골격계", "수술후재활"]}
        />

        {/* 의료 면책 안내 */}
        <div className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-slate-100/80 px-4 py-3.5 text-xs text-slate-600">
          <AlertCircle className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            {featuredBook?.disclaimer ??
              "본 서재에 소개된 도서는 전문 의료인의 진료를 대신하지 않습니다. 증상이 지속되면 먼저 진단을 받으세요."}
          </p>
        </div>
      </div>
    </div>
  );
}
