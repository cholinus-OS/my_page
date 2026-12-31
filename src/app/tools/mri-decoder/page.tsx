import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, FileSearch, ShieldAlert } from "lucide-react";
import MriReportDecoder from "@/components/MriReportDecoder";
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
  title: "무릎·어깨·척추 MRI 판독지 쉬운 해석기 | 바른관절 헬프센터",
  description:
    "병원에서 받은 무릎, 어깨, 목, 허리 MRI 판독지 영문 문장을 복사해 붙여넣으면 정형외과 전문의가 검수한 52개 핵심 용어 뜻과 수술 및 비수술 재활 기준을 쉽게 풀어 드립니다.",
  alternates: {
    canonical: `${SITE_URL}/tools/mri-decoder/`,
  },
  openGraph: {
    title: "무릎·어깨·척추 MRI 판독지 쉬운 해석기 | 바른관절 헬프센터",
    description:
      "어려운 영문 MRI 판독지를 붙여넣으면 서버 전송 없이 내 기기에서 즉시 정상 문맥(No tear, Intact)과 주요 소견을 구분해 쉽게 풀이합니다.",
    type: "website",
    url: `${SITE_URL}/tools/mri-decoder/`,
    images: [
      {
        url: `${SITE_URL}/images/thumbnails/knee/knee_01.jpg`,
        width: 1200,
        height: 630,
        alt: "무릎·어깨·척추 MRI 판독지 쉬운 해석기 | 바른관절 헬프센터",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "무릎·어깨·척추 MRI 판독지 쉬운 해석기 | 바른관절 헬프센터",
    description:
      "무릎, 어깨, 척추 MRI 판독지 영문 약어를 정형외과 전문의 눈높이로 쉽게 풀이하고 맞춤 재활 가이드를 연결합니다.",
    images: [`${SITE_URL}/images/thumbnails/knee/knee_01.jpg`],
  },
};

export default function MriDecoderPage() {
  const pageUrl = `${SITE_URL}/tools/mri-decoder/`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["MedicalWebPage", "WebApplication"],
      name: "무릎·어깨·척추 MRI 판독지 쉬운 해석기",
      url: pageUrl,
      applicationCategory: "HealthApplication",
      operatingSystem: "Any",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "KRW",
      },
      description:
        "무릎, 어깨, 목, 허리 MRI 판독지의 영문 의학 용어를 정형외과 전문의 해설과 연결해 쉽게 이해하고 진료실 질문을 준비하도록 돕는 무료 도구",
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
        { "@type": "ListItem", position: 2, name: "MRI 판독지 쉬운 해석기", item: pageUrl },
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
            <span className="text-slate-700 font-semibold">MRI 판독지 쉬운 해석기</span>
          </li>
        </ol>
      </nav>

      {/* 상단 헤더 */}
      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 border border-teal-100">
          <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
          정형외과 전문의 감수 · 무릎, 어깨, 척추 MRI 전용
        </span>
        <h1 className="mt-4 text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          무릎·어깨·척추 MRI 판독지 쉬운 해석기
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
          영문 의학 약어로 가득한 MRI 결과지를 받아 들고 혼자 검색하며 불안해하지 마세요.
          판독지 문장을 붙여넣거나 단어를 선택하면 정상 문구와 주요 소견을 구분해 알기 쉽게 풀어 드리고, 비수술 재활 기준과 진료실 질문까지 한 번에 연결해 드립니다.
        </p>
      </header>

      <MedicalReviewBadge reviewedDate={LATEST_MEDICAL_REVIEW_DATE} showYoutube={false} />

      <MriReportDecoder />

      {/* 정적 의학 가이드 섹션: MRI 판독지를 읽을 때 꼭 알아야 할 3가지 원칙 */}
      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            정형외과 전문의가 당부하는 MRI 판독지 읽는 3가지 원칙
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            MRI는 우리 몸의 연골, 인대, 힘줄, 신경을 정밀하게 보여주는 훌륭한 지도이지만, 판독지에 적힌 문장 하나만으로 수술 여부를 결정하지는 않습니다. 진료실에 들어가기 전 아래 세 가지를 기억하시면 불필요한 걱정을 크게 덜 수 있습니다.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="text-sm font-bold text-slate-900">1. 우리는 사진을 수술하지 않습니다</h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              통증이 전혀 없는 중장년층의 무릎, 어깨, 허리 MRI를 찍어도 연골판 퇴행, 회전근개 부분 마모, 디스크 팽윤은 흔하게 발견됩니다. 영상 소견이 지금 내가 아픈 위치와 실제로 일치하는지 의사의 손 진찰(이학적 검사)로 확인하는 과정이 가장 중요합니다.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="text-sm font-bold text-slate-900">2. 결론(Impression)을 먼저 보세요</h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              판독지 위쪽 본문(Findings)에는 정상 구조물(Intact, Unremarkable)과 사소한 노화 흔적까지 빠짐없이 나열됩니다. 가장 아래쪽의 Impression 또는 Conclusion에 번호로 정리된 1-3줄이 영상의학과 전문의가 꼽은 핵심 요약입니다.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="text-sm font-bold text-slate-900">3. Tear(파열)가 곧 수술은 아닙니다</h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              영어 Tear는 칼로 벤 것처럼 완전히 끊어진 상태뿐 아니라 옷감이 닳아 실금이 간 퇴행성 변화에도 폭넓게 쓰입니다. 파열의 깊이, 관절 잠김이나 신경 마비 유무에 따라 비수술 재활 운동이 1차 치료가 되는 경우가 훨씬 많습니다.
            </p>
          </div>
        </div>

        <div className="space-y-3 border-t border-slate-100 pt-5">
          <h3 className="text-base font-bold text-slate-900">MRI 판독지 해석기 자주 묻는 질문</h3>
          <div className="grid gap-3 sm:grid-cols-2 text-xs sm:text-sm text-slate-600">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">Q. 붙여넣은 병원 판독지 내용이 서버에 남나요?</p>
              <p className="mt-1 leading-relaxed">
                남지 않습니다. 외부 인공지능 서버로 문장을 보내지 않고 방문자 기기의 브라우저 안에서만 단어 사전을 대조하므로 이름이나 병원 정보가 섞여 있어도 외부로 전송되지 않습니다.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">Q. 왜 엑스레이나 손목, 발목 MRI는 제외되어 있나요?</p>
              <p className="mt-1 leading-relaxed">
                환자분들이 영문 약어 때문에 가장 큰 혼란을 겪고, 바른관절 헬프센터 내에 전문의 브리핑과 단계별 재활 가이드가 가장 풍부하게 구축된 무릎, 어깨, 척추 MRI 52개 핵심 용어부터 정확도를 높여 제공합니다.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">Q. 종이로만 받은 판독지도 쉽게 넣는 방법이 있나요?</p>
              <p className="mt-1 leading-relaxed">
                스마트폰 기본 카메라나 사진첩에서 판독지 사진을 열고 글자 부분을 길게 누르면 텍스트 복사(라이브 텍스트) 메뉴가 뜹니다. 복사해서 위 입력 칸에 붙여넣으시면 타자를 치지 않고도 바로 확인할 수 있습니다.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">Q. 해석 결과를 보고 병원 갈 준비는 어떻게 하나요?</p>
              <p className="mt-1 leading-relaxed">
                각 용어 카드에 적힌 진료실 추천 질문을 복사한 뒤{" "}
                <Link href="/tools/clinic-prep/" className="font-bold text-teal-700 hover:underline">
                  진료실 준비 1장 요약표
                </Link>
                의 메모 칸에 붙여넣어 가져가시면 짧은 외래 시간 안에 핵심 설명을 듣기 좋습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      <MedicalReferences
        title="무릎 어깨 척추 MRI 판독지 쉬운 해석기"
        category="정형외과 영상 판독 용어 가이드"
        tags={["무릎 MRI", "어깨 MRI", "척추 MRI", "정형외과 진료"]}
      />

      <div className="mt-8 rounded-2xl border border-amber-200/70 bg-amber-50/50 p-5 text-xs text-amber-900 leading-relaxed flex items-start gap-3">
        <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-bold mb-1">의학적 면책 고지 (영상 진단 및 대면 진료 대체 불가)</p>
          <p>
            본 MRI 판독지 쉬운 해석기는 판독문에 자주 등장하는 의학 용어의 일반적인 뜻을 환자가 이해하기 쉽게 풀이해 주는 교육용 사전 도구이며, 영상의학과 및 정형외과 전문의의 공식 판독이나 대면 진료를 대신할 수 없습니다. 동일한 문구라도 실제 MRI 영상 단면, 나이, 다친 경위, 신체 검진 소견에 따라 임상적 의미와 치료 방침이 완전히 달라질 수 있으므로 최종 진단과 치료 결정은 반드시 담당 주치의와 상의하시기 바랍니다.
          </p>
        </div>
      </div>

      <div className="mt-8 flex justify-center border-t border-slate-100 pt-8">
        <ShareButtons
          title="무릎·어깨·척추 MRI 판독지 쉬운 해석기 - 바른관절 헬프센터"
          text="어려운 영어 MRI 판독지 문장을 붙여넣으면 정형외과 전문의 해설과 진료실 질문까지 한눈에 풀어 드립니다."
          url={pageUrl}
        />
      </div>

      <div className="mt-8">
        <NewsletterForm />
      </div>
    </div>
  );
}
