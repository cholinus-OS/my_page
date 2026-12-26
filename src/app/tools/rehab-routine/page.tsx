import Link from "next/link";
import type { Metadata } from "next";
import {
  Activity,
  BookOpen,
  ChevronRight,
  Clock,
  ShieldAlert,
} from "lucide-react";
import { REHAB_ROUTINE_PARTS } from "@/data/rehab-routines";
import MedicalReviewBadge from "@/components/MedicalReviewBadge";
import NewsletterForm from "@/components/NewsletterForm";
import {
  DOCTOR_PERSON_SCHEMA,
  LATEST_MEDICAL_REVIEW_DATE,
  ORGANIZATION_PUBLISHER_SCHEMA,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  title:
    "관절별 통증 신호등 셀프 재활 루틴 | 바른관절 헬프센터 · 조형준 정형외과 전문의",
  description:
    "저서 정형외과 의사의 진짜 재활 처방전에 수록된 관절별 재활 운동을 일러스트, 버티기 타이머, 초록·노랑·빨강 통증 신호등 자가진단과 함께 무료로 따라 해 보세요.",
  alternates: {
    canonical: `${SITE_URL}/tools/rehab-routine/`,
  },
  openGraph: {
    title: "관절별 통증 신호등 셀프 재활 루틴 | 바른관절 헬프센터",
    description:
      "아픈 관절을 선택하고 일러스트와 타이머, 통증 신호등 체크를 따라 안전하게 집에서 재활 운동을 실천하세요.",
    type: "website",
    url: `${SITE_URL}/tools/rehab-routine/`,
    images: [
      {
        url: `${SITE_URL}/images/rehab-routine/knee/knee-01.webp`,
        width: 794,
        height: 489,
        alt: "관절별 통증 신호등 셀프 재활 루틴 | 바른관절 헬프센터",
      },
    ],
  },
};

export default function RehabRoutineHubPage() {
  const pageUrl = `${SITE_URL}/tools/rehab-routine/`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["MedicalWebPage", "WebApplication"],
      name: "관절별 통증 신호등 셀프 재활 루틴",
      url: pageUrl,
      applicationCategory: "HealthApplication",
      operatingSystem: "Any",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "KRW",
      },
      description:
        "정형외과 전문의 저서 기반 관절별 셀프 재활 운동 플레이어 및 초록·노랑·빨강 통증 신호등 자가 체크 도구",
      specialty: "Orthopedic",
      lastReviewed: LATEST_MEDICAL_REVIEW_DATE,
      author: DOCTOR_PERSON_SCHEMA,
      reviewedBy: DOCTOR_PERSON_SCHEMA,
      publisher: ORGANIZATION_PUBLISHER_SCHEMA,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "통증 신호등 셀프 재활 루틴",
          item: pageUrl,
        },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 브레드크럼 */}
      <nav aria-label="현재 위치" className="mb-6">
        <ol className="flex items-center space-x-2 text-xs sm:text-sm font-medium text-slate-500">
          <li>
            <Link href="/" className="hover:text-teal-600 transition">
              홈
            </Link>
          </li>
          <li>
            <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
          </li>
          <li>
            <span className="text-slate-700 font-semibold">
              통증 신호등 셀프 재활 루틴
            </span>
          </li>
        </ol>
      </nav>

      {/* 상단 헤더 */}
      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
          <Activity className="h-3.5 w-3.5" aria-hidden="true" />
          정형외과 의사의 진짜 재활 처방전 · 실전 따라하기
        </span>
        <h1 className="mt-4 text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          관절별 통증 신호등 셀프 재활 루틴
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
          재활 운동을 집에서 혼자 따라 할 때 가장 막막한 순간은 &ldquo;이 뻐근함이 괜찮은 자극인지, 멈춰야 하는 통증인지&rdquo; 판단이 서지 않을 때입니다.
          저서 『정형외과 의사의 진짜 재활 처방전』의 7장 전신 관절 재활 동작을 일러스트, 내장 타이머, 초록·노랑·빨강 통증 신호등 체크 카드로 옮겼습니다.
        </p>

        {/* 통증 신호등 3원칙 요약 */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3 text-xs sm:text-sm">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
            <p className="font-black text-emerald-800 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              초록불 · 계속 진행
            </p>
            <p className="mt-1 text-slate-700 leading-relaxed">
              목표 근육이 단단해지거나 기분 좋게 뻐근한 정상 자극입니다. 권장 세트를 이어가세요.
            </p>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
            <p className="font-black text-amber-900 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              노란불 · 강도와 각도 조절
            </p>
            <p className="mt-1 text-slate-700 leading-relaxed">
              관절 주변이 묵직하거나 보상 움직임이 나오는 신호입니다. 범위나 밴드 장력을 줄여 지켜봅니다.
            </p>
          </div>
          <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4">
            <p className="font-black text-rose-900 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              빨간불 · 즉시 중단
            </p>
            <p className="mt-1 text-slate-700 leading-relaxed">
              찌릿하거나 찢어지는 날카로운 통증, 뚝 소리, 관절 열감이 생기면 즉시 멈추고 진료를 권합니다.
            </p>
          </div>
        </div>
      </header>

      <MedicalReviewBadge reviewedDate={LATEST_MEDICAL_REVIEW_DATE} showYoutube={false} />

      {/* 관절별 루틴 선택 그리드 */}
      <section className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              전신 9개 영역 · 총 85개 동작을 관절 순서대로 선택하세요
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              목, 흉추, 어깨, 허리, 고관절, 무릎, 발목, 손목, 기본 헬스 머신까지 책에 수록된 모든 재활 동작을 무료로 따라 할 수 있습니다.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REHAB_ROUTINE_PARTS.map((part, index) => (
            <Link
              key={part.slug}
              href={`/tools/rehab-routine/${part.slug}/`}
              className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-xs hover:shadow-md hover:border-teal-400 transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-[11px] font-extrabold text-teal-800">
                    {index + 1}. {part.shortName} · {part.exercises.length}동작
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    약 {part.estimatedMinutes}분
                  </span>
                </div>
                <div className="mt-3 h-32 w-full overflow-hidden rounded-2xl border border-amber-100 bg-[#FAF6EC] flex items-center justify-center p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={part.thumbnail}
                    alt={`${part.name} 대표 일러스트`}
                    className="max-h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-3.5 text-lg font-black text-slate-900 group-hover:text-teal-700 transition">
                  {part.name}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {part.tagline}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm font-extrabold text-teal-700">
                <span>동작 플레이어 열기</span>
                <ChevronRight
                  className="h-4 w-4 transition group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 책 깊이 보기 안내 */}
      <section className="mt-10 rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50/90 via-white to-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              원본 도서 안내
            </span>
            <h2 className="text-xl font-black text-slate-900">
              동작을 넘어, 통증의 뿌리와 회복 원리를 책에서 더 깊이 만나보세요
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
              이 페이지에는 누구나 집에서 따라 할 수 있도록 책 속 재활 동작을 모두 공개합니다.
              각 동작이 왜 필요한지, 관절이 망가지는 근본 원인과 일상·스포츠 복귀까지 이어지는 전체 처방전은 『정형외과 의사의 진짜 재활 처방전』 본문에 훨씬 풍부하게 담겨 있습니다.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 shrink-0">
            <Link
              href="/books/real-rehab-prescription/"
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-amber-500 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-slate-950 hover:bg-amber-400 transition"
            >
              저서 상세 보기
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="https://ebook-product.kyobobook.co.kr/dig/epd/ebook/E000013913758"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-800 hover:bg-slate-50 transition"
            >
              교보문고 eBook
            </a>
          </div>
        </div>
      </section>

      {/* 면책 조항 */}
      <div className="mt-8 rounded-2xl border border-amber-200/70 bg-amber-50/50 p-5 text-xs text-amber-900 leading-relaxed flex items-start gap-3">
        <ShieldAlert
          className="h-5 w-5 text-amber-600 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div>
          <p className="font-bold mb-1">의학적 면책 고지</p>
          <p>
            본 셀프 재활 루틴은 일반적인 정형외과 재활 원칙을 바탕으로 제작된 교육용 안내 도구이며, 대면 진찰과 개별 처방을 대신하지 않습니다. 수술 직후이거나 급성 외상, 관절 붓기·열감, 야간 통증이 동반된 경우에는 반드시 담당 주치의와 상의한 뒤 허용된 범위 내에서만 시행하시기 바랍니다.
          </p>
        </div>
      </div>

      <div className="mt-8">
        <NewsletterForm />
      </div>
    </div>
  );
}
