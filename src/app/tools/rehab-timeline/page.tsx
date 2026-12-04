import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, CalendarClock } from "lucide-react";
import RehabTimelineCalculator from "@/components/RehabTimelineCalculator";
import MedicalReviewBadge from "@/components/MedicalReviewBadge";
import ShareButtons from "@/components/ShareButtons";
import NewsletterForm from "@/components/NewsletterForm";
import {
  DOCTOR_PERSON_SCHEMA,
  LATEST_MEDICAL_REVIEW_DATE,
  ORGANIZATION_PUBLISHER_SCHEMA,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "무릎·어깨 수술 후 재활 주차 계산기 | 바른관절 헬프센터 · 조형준 정형외과 전문의",
  description:
    "무릎(십자인대·인공관절·연골판)과 어깨(회전근개·관절와순·오십견 유리술·인공관절) 수술 날짜를 입력하면 오늘의 경과 주차와 허용 운동·금지 동작을 자동 계산합니다.",
  alternates: {
    canonical: `${SITE_URL}/tools/rehab-timeline/`,
  },
  openGraph: {
    title: "무릎·어깨 수술 후 재활 주차 계산기 | 바른관절 헬프센터",
    description:
      "수술 종류와 날짜만 입력하면 오늘의 재활 단계, 권장 운동, 주의·금지 동작, 실밥 제거·외래 일정을 한눈에 확인합니다.",
    type: "website",
    url: `${SITE_URL}/tools/rehab-timeline/`,
    images: [
      {
        url: `${SITE_URL}/images/thumbnails/knee/knee_01.jpg`,
        width: 1200,
        height: 630,
        alt: "무릎·어깨 수술 후 재활 주차 계산기 | 바른관절 헬프센터",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "무릎·어깨 수술 후 재활 주차 계산기 | 바른관절 헬프센터",
    description:
      "수술 종류와 날짜만 입력하면 오늘의 재활 단계, 권장 운동, 주의·금지 동작을 한눈에 확인합니다.",
    images: [`${SITE_URL}/images/thumbnails/knee/knee_01.jpg`],
  },
};

export default function RehabTimelinePage() {
  const pageUrl = `${SITE_URL}/tools/rehab-timeline/`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["MedicalWebPage", "WebApplication"],
      name: "수술 후 재활 주차 계산기",
      url: pageUrl,
      applicationCategory: "HealthApplication",
      operatingSystem: "Any",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "KRW",
      },
      description:
        "정형외과 관절 수술(ACL, PCL, 회전근개 봉합술, 무릎 인공관절, 반월상연골판 봉합·절제술) 후 경과 주차별 재활 운동 및 주의사항을 계산하는 무료 안내 도구",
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
        { "@type": "ListItem", position: 2, name: "수술 후 재활 주차 계산기", item: pageUrl },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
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
            <span className="text-slate-700 font-semibold">수술 후 재활 주차 계산기</span>
          </li>
        </ol>
      </nav>

      {/* 상단 헤더 */}
      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 border border-teal-100">
          <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
          무릎 5종 · 어깨 4종 전용 · 정형외과 전문의 감수
        </span>
        <h1 className="mt-4 text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          무릎·어깨 수술 후 재활 주차 계산기
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
          무릎과 어깨 관절 수술 후 가장 많이 헷갈리는 질문이 &ldquo;지금 몇 주차이고, 오늘부터 이 운동을 해도 되나요?&rdquo;입니다.
          무릎 수술(5종) 또는 어깨 수술(4종)을 선택하고 날짜를 입력하면 오늘 기준 경과 주차와 현재 단계의 권장 운동·금지 동작을 바로 확인하실 수 있습니다.
        </p>
      </header>

      <MedicalReviewBadge reviewedDate="2026-12-04" />

      <RehabTimelineCalculator />

      <div className="mt-8 rounded-2xl border border-teal-200 bg-teal-50/50 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-teal-900">외래 진료나 재진 방문을 앞두고 계신가요?</p>
          <p className="text-xs text-slate-600 mt-0.5">
            증상·복용약과 진료실 필수 질문 3가지를 1장으로 정리해 주는 도구를 함께 이용해 보세요.
          </p>
        </div>
        <Link
          href="/tools/clinic-prep/"
          className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-teal-600 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-teal-700 transition"
        >
          진료실 준비 1장 요약표
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* 공유 버튼 및 주간 뉴스레터 구독 전환 */}
      <div className="mt-8 flex justify-center border-t border-slate-100 pt-8">
        <ShareButtons
          title="무릎·어깨 수술 후 재활 주차 계산기 - 바른관절 헬프센터"
          text="무릎·어깨 수술 날짜만 넣으면 오늘의 재활 주차와 허용·금지 운동을 바로 계산합니다."
          url={pageUrl}
        />
      </div>
      <div className="mt-8">
        <NewsletterForm />
      </div>
    </div>
  );
}
