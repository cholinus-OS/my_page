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
    title: `${book.title} (${book.subtitle}) | 바른관절 헬프센터 센터장 저서`,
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

export default async function BookDetailPage({ params }: BookDetailPageProps) {
  const { slug } = await params;
  const book = getBookBySlug(slug);

  if (!book) {
    notFound();
  }

  const primaryStore = getPrimaryStore(book);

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
                className="h-full w-full object-cover min-h-[320px]"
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

          {/* 8개 부위 & 5단계 설명 통일 구조 */}
          <div className="rounded-2xl border border-teal-100 bg-teal-50/40 p-5 space-y-4">
            <div>
              <p className="text-xs font-bold text-teal-800 mb-2">
                7장 수록 8개 신체 부위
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
                모든 동작 5단계 통일 구성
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

        {/* 핵심 의학 원리 미리보기 (통증 신호등 & 재활 3원칙 해설 보강) */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="text-xl font-bold text-slate-900">
            책에서 강조하는 진료실 밖 재활 핵심 원리
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              많은 환자가 수술이나 주사 치료를 마친 뒤 통증이 조금 줄어들면 곧바로 예전 스포츠 활동으로 돌아가거나, 반대로 아플까 봐 관절을 전혀 움직이지 않는 양극단에 놓입니다. 이 책은 회복 단계에 맞지 않는 조기 과부하와 과도한 장기 휴식 모두가 근력 저하와 만성 통증을 부르는 원인임을 임상 사례로 설명합니다.
            </p>
            <p>
              특히 3장과 4장에서는 관절의 여력을 소비하는 경쟁적 스포츠(축구, 테니스, 장거리 산행)와 손상된 기능을 되살리는 의학적 재활 운동을 분명히 구분합니다. 운동 강도를 조절할 때는 주관적인 기분이 아니라 동작 중 통증 양상과 다음 날 아침의 붓기·뻣뻣함을 기준으로 삼는 통증 신호등 자가진단을 적용하도록 안내합니다.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4">
              <p className="text-xs font-extrabold text-emerald-800">초록 신호 · 유지 및 점진 진행</p>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                운동 중 가벼운 당김이나 뻐근함 정도이며, 휴식 후 수 시간 내 가라앉고 다음 날 아침 통증이 악화되지 않는 상태입니다. 현재 강도를 유지하며 천천히 횟수를 늘립니다.
              </p>
            </div>
            <div className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-4">
              <p className="text-xs font-extrabold text-amber-900">노랑 신호 · 강도·범위 조절</p>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                동작 후 뻐근함이 다음 날까지 남거나 관절이 약간 묵직하게 느껴지는 상태입니다. 가동 범위와 저항을 한 단계 낮추고 휴식 간격을 늘려 관절의 적응 속도에 맞춥니다.
              </p>
            </div>
            <div className="rounded-2xl border border-rose-200/80 bg-rose-50/50 p-4">
              <p className="text-xs font-extrabold text-rose-800">빨강 신호 · 즉시 중단 및 진료</p>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                관절 안쪽의 날카로운 찌름, 잠김·꺾임, 눈에 띄는 붓기와 열감, 팔·다리로 뻗치는 신경 저림이 동반되면 자가 운동을 즉시 멈추고 정형외과 진료를 받아야 합니다.
              </p>
            </div>
          </div>
        </section>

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
                  이 책을 쓰게 된 20년 전 헬스장의 기억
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
            <Link
              href="/tools/rehab-routine/"
              className="group rounded-2xl border border-emerald-200/90 bg-emerald-50/50 p-5 hover:border-emerald-400 transition"
            >
              <span className="inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 mb-2">
                저서 7장 공식 웹 부록
              </span>
              <p className="text-sm font-extrabold text-slate-900 group-hover:text-emerald-700">
                통증 신호등 셀프 재활 루틴
              </p>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                책에 수록된 전신 9개 영역 85개 동작을 일러스트, 버티기 타이머, 초록·노랑·빨강 신호등 체크로 직접 따라 합니다.
              </p>
            </Link>
            <Link
              href="/tools/rehab-timeline/"
              className="group rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-5 hover:border-indigo-300 transition"
            >
              <p className="text-sm font-extrabold text-slate-900 group-hover:text-indigo-700">
                무릎·어깨 수술 후 재활 주차 계산기
              </p>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                수술 날짜를 입력해 현재 경과 주차와 허용·금지 동작을 확인합니다.
              </p>
            </Link>
            <Link
              href="/tools/clinic-prep/"
              className="group rounded-2xl border border-teal-200/80 bg-teal-50/40 p-5 hover:border-teal-300 transition"
            >
              <p className="text-sm font-extrabold text-slate-900 group-hover:text-teal-700">
                진료실 준비 1장 요약표
              </p>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                외래 방문 전 통증 부위와 필수 질문 3가지를 1장으로 정리합니다.
              </p>
            </Link>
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
