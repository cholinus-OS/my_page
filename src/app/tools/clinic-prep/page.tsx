import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, ClipboardCheck, ShieldAlert } from "lucide-react";
import ClinicPrepBuilder from "@/components/ClinicPrepBuilder";
import MedicalReferences from "@/components/MedicalReferences";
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
  title: "진료실 준비 1장 요약표 · 증상 정리와 질문지 | 바른관절 헬프센터",
  description:
    "정형외과 외래 진료 전 1분만 체크하면 통증 부위·기간·강도·복용약과 전문의가 권하는 진료실 필수 질문 3가지를 A4 1장 또는 카카오톡 공유용으로 정리해 드립니다.",
  alternates: {
    canonical: `${SITE_URL}/tools/clinic-prep/`,
  },
  openGraph: {
    title: "진료실 준비 1장 요약표 · 증상 정리와 질문지 | 바른관절 헬프센터",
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
    title: "진료실 준비 1장 요약표 · 증상 정리와 질문지 | 바른관절 헬프센터",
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
        <MedicalReviewBadge reviewedDate={LATEST_MEDICAL_REVIEW_DATE} />
      </div>

      <ClinicPrepBuilder />

      {/* 정적 외래 진료 준비 가이드 · 공유 버튼 · 뉴스레터 (인쇄 시 숨김) */}
      <div className="print:hidden">
        <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              정형외과 5분 외래 진료에서 핵심을 놓치지 않는 3가지 준비
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              외래 진료실에서는 긴장감 때문에 통증 시작 시점이나 복용 중인 약을 빠뜨리기 쉽습니다.
              의사가 첫 30초 안에 통증의 위치·지속 기간·야간통 여부·기존 주사 이력을 정확히 파악하면 불필요한 중복 검사를 줄이고 현재 단계에 맞는 치료 옵션과 재활 시점을 충분히 설명받을 수 있습니다.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <h3 className="text-sm font-bold text-slate-900">1. 복용약 사진·처방전 챙기기</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                항혈전제(아스피린·와파린 등), 골다공증 주사·약제, 당뇨약 복용 여부는 관절 주사·시술·치과 발치 및 수술 일정을 결정하는 필수 정보입니다.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <h3 className="text-sm font-bold text-slate-900">2. 타 병원 영상(CD·USB) 지참</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                최근 6개월 이내 촬영한 X-ray·초음파·MRI 영상과 판독지를 함께 가져가면 시간 경과에 따른 연골·힘줄 변화 비교가 가능하고 중복 촬영 비용을 줄일 수 있습니다.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <h3 className="text-sm font-bold text-slate-900">3. 진료실 필수 질문 3가지</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                ① 정확한 추정 진단명, ② 비수술 관리 시 예상 회복 기간, ③ 지금 피해야 할 동작과 시작할 재활 운동을 질문하면 퇴실 후 혼란이 크게 줄어듭니다.
              </p>
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-5">
            <h3 className="text-base font-bold text-slate-900">진료실 준비 요약표 자주 묻는 질문</h3>
            <div className="grid gap-3 sm:grid-cols-2 text-xs sm:text-sm text-slate-600">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-bold text-slate-900">Q. 입력한 개인 증상과 약 정보가 저장되나요?</p>
                <p className="mt-1 leading-relaxed">
                  아니요. 회원가입이나 서버 전송 없이 현재 기기 안에서만 문서가 조합됩니다. 페이지를 닫으면 입력 내용은 남지 않으므로 필요 시 카카오톡 복사나 인쇄 기능을 이용해 주세요.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-bold text-slate-900">Q. 부모님 병원 방문을 대신 준비해 드릴 수 있나요?</p>
                <p className="mt-1 leading-relaxed">
                  네. 보호자가 미리 증상과 복용약을 체크한 뒤 &lsquo;A4 1장 인쇄&rsquo;로 출력해 드리거나 &lsquo;카카오톡 복사&rsquo;로 보내 두면, 어르신이 진료실에서 종이나 화면만 보여 주셔도 정확히 전달됩니다.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-bold text-slate-900">Q. 붉은 경고(레드플래그)가 뜨면 어떻게 해야 하나요?</p>
                <p className="mt-1 leading-relaxed">
                  야간 발열, 관절 심한 부종, 외상 후 체중 지지 불가, 팔다리 마비나 대소변 이상은 조기 정밀 평가가 필요한 신호입니다. 자가 스트레칭을 중단하고 즉시 정형외과 진료를 받으세요.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-bold text-slate-900">Q. 수술 후 외래 재진에도 쓸 수 있나요?</p>
                <p className="mt-1 leading-relaxed">
                  가능합니다. 무릎·어깨 수술 환자라면{" "}
                  <Link href="/tools/rehab-timeline/" className="font-bold text-teal-700 hover:underline">
                    수술 후 재활 주차 계산기
                  </Link>
                  로 현재 주차를 확인한 뒤 궁금한 동작을 추가 질문에 적어 가시면 좋습니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        <MedicalReferences
          title="진료실 준비 1장 요약표"
          category="외래 진료 준비"
          tags={["정형외과 진료", "근골격계 문진"]}
        />

        <div className="mt-8 rounded-2xl border border-amber-200/70 bg-amber-50/50 p-5 text-xs text-amber-900 leading-relaxed flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-bold mb-1">의학적 면책 고지 (대면 진료 대체 불가)</p>
            <p>
              본 진료실 준비 1장 요약표는 외래 상담 시 증상과 복용약을 빠짐없이 정리하도록 돕는 보조 도구이며, 정형외과 전문의의 대면 진찰·영상 검사·의학적 진단을 대신할 수 없습니다. 입력된 정보는 서버에 저장되지 않으며, 붉은 경고 신호(발열·극심한 부종·신경 마비·외상 후 보행 불가)가 있을 경우 즉시 의료기관을 방문하시기 바랍니다.
            </p>
          </div>
        </div>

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
