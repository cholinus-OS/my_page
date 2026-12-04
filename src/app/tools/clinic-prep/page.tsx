import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, ClipboardCheck } from "lucide-react";
import ClinicPrepBuilder from "@/components/ClinicPrepBuilder";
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
  title: "진료실 준비 1장 요약표 | 바른관절 헬프센터 · 조형준 정형외과 전문의",
  description:
    "정형외과 외래 진료 전 1분만 체크하면 통증 부위·기간·강도·복용약과 전문의가 권하는 진료실 필수 질문 3가지를 A4 1장 또는 카카오톡 공유용으로 정리해 드립니다.",
  alternates: {
    canonical: `${SITE_URL}/tools/clinic-prep/`,
  },
  openGraph: {
    title: "진료실 준비 1장 요약표 | 바른관절 헬프센터",
    description:
      "의사에게 증상을 빠짐없이 전달하고 진단명·자연경과·재활 시점을 놓치지 않도록 돕는 무료 진료실 문진 요약 도구입니다.",
    type: "website",
    url: `${SITE_URL}/tools/clinic-prep/`,
    images: [
      {
        url: `${SITE_URL}/images/thumbnails/systemic/systemic_02.jpg`,
        width: 1200,
        height: 630,
        alt: "진료실 준비 1장 요약표 | 바른관절 헬프센터",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "진료실 준비 1장 요약표 | 바른관절 헬프센터",
    description:
      "통증 부위·강도·복용약과 진료실 필수 질문 3가지를 1장으로 정리해 드립니다.",
    images: [`${SITE_URL}/images/thumbnails/systemic/systemic_02.jpg`],
  },
};

export default function ClinicPrepPage() {
  const pageUrl = `${SITE_URL}/tools/clinic-prep/`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["MedicalWebPage", "WebApplication"],
      name: "진료실 준비 1장 요약표",
      url: pageUrl,
      applicationCategory: "HealthApplication",
      operatingSystem: "Any",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "KRW",
      },
      description:
        "정형외과 진료 전 통증 패턴, 기존 검사·치료, 복용약과 필수 질문 3가지를 1장으로 정리해 인쇄하거나 복사할 수 있는 무료 도구",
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
        { "@type": "ListItem", position: 2, name: "진료실 준비 1장 요약표", item: pageUrl },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 브레드크럼 (인쇄 시 숨김) */}
      <nav aria-label="현재 위치" className="mb-6 print:hidden">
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
            <span className="text-slate-700 font-semibold">진료실 준비 1장 요약표</span>
          </li>
        </ol>
      </nav>

      {/* 상단 헤더 (인쇄 시 숨김) */}
      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs mb-6 print:hidden">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 border border-teal-100">
          <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
          정형외과 전문의 감수 · 외래 진료 준비 도구
        </span>
        <h1 className="mt-4 text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          진료실 준비 1장 요약표
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
          짧은 외래 진료 시간 안에 아픈 부위, 기간, 복용약을 빠뜨리지 않고 전달할 수 있도록 1장으로 정리해 드립니다.
          부모님 병원 동행 시 미리 작성해 휴대폰 화면으로 보여주거나 A4 1장으로 인쇄해 가져가세요.
        </p>
      </header>

      <div className="print:hidden">
        <MedicalReviewBadge reviewedDate="2026-12-04" />
      </div>

      <ClinicPrepBuilder />

      {/* 공유 버튼 및 주간 뉴스레터 구독 전환 (인쇄 시 숨김) */}
      <div className="print:hidden">
        <div className="mt-8 flex justify-center border-t border-slate-100 pt-8">
          <ShareButtons
            title="진료실 준비 1장 요약표 - 바른관절 헬프센터"
            text="병원 가기 전 1분만 체크하면 의사에게 바로 보여줄 문진표와 필수 질문 3가지를 정리해 드립니다."
            url={pageUrl}
          />
        </div>
        <div className="mt-8">
          <NewsletterForm />
        </div>
      </div>
    </div>
  );
}
