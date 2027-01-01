import Link from "next/link";
import diseasesData from "@/content/diseases/data.json";
import DiseaseDictionary from "@/components/DiseaseDictionary";
import MedicalReviewBadge from "@/components/MedicalReviewBadge";
import {
  DOCTOR_PERSON_SCHEMA,
  LATEST_MEDICAL_REVIEW_DATE,
  ORGANIZATION_PUBLISHER_SCHEMA,
  SITE_URL,
} from "@/lib/seo";
import { ShieldAlert } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "관절·척추 질환 사전 · 30가지 증상과 재활 정보 | 바른관절 헬프센터",
  description: "목, 허리, 어깨, 팔꿈치, 손목, 고관절, 무릎, 발목 및 전신 질환 30종의 증상, 원인, 감별 기준과 단계별 홈 재활 가이드를 한눈에 확인하세요.",
  alternates: {
    canonical: `${SITE_URL}/disease/`,
  },
};

export default function DiseaseDictionaryPage() {
  const pageUrl = `${SITE_URL}/disease/`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "관절·척추 질환 사전 | 바른관절 헬프센터",
      url: pageUrl,
      description:
        "목, 허리, 어깨, 팔꿈치, 손목, 고관절, 무릎, 발목 및 전신 질환 30종의 증상, 원인, 감별 기준과 단계별 홈 재활 가이드를 한눈에 확인하세요.",
      author: DOCTOR_PERSON_SCHEMA,
      publisher: ORGANIZATION_PUBLISHER_SCHEMA,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "질환 사전", item: pageUrl },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* 1. 상단 타이틀 영역 */}
      <div className="border-b border-slate-200 pb-6 mb-8 text-center sm:text-left">
        <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 mb-3 border border-teal-100">
          Exercise Is Medicine
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          질환 사전
        </h1>
        <p className="mt-3 text-base text-slate-500 max-w-2xl">
          척추 및 주요 관절 부위의 통증 원인과 대표적인 질환들을 한눈에 확인하세요. 전문적인 의학 정보를 바탕으로 정확한 자가 체크 가이드를 제공합니다.
        </p>
      </div>

      {/* 2. 클라이언트 컴포넌트 호출 (통증 사전) */}
      <DiseaseDictionary diseases={diseasesData} />

      {/* 30대 주요 근골격계 질환 사전 활용 안내 (고유 해설 600자+) */}
      <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-5">
        <MedicalReviewBadge reviewedDate={LATEST_MEDICAL_REVIEW_DATE} />
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            관절별 통증 사전 30종, 내 증상에 맞게 찾는 방법
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            바른관절 헬프센터 질환 사전은 정형외과 외래에서 가장 빈번히 진단되는 30가지 근골격계 질환을 척추, 상지, 하지, 전신 4개 대분류와 9개 세부 관절 부위로 정리했습니다.
            각 질환 페이지마다 해부학 일러스트, 발생 기전, 대표 증상 체크리스트, 비수술적 보존 치료 및 단계별 홈 재활 운동, 응급 경고 기준을 함께 제공합니다.
          </p>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            같은 부위가 아프더라도 근육과 힘줄의 염증인지, 인대·연골의 구조적 파열인지, 혹은 척추 신경 압박에 의한 방사통인지에 따라 권장되는 스트레칭과 금지 동작이 정반대로 달라집니다.
            따라서 질환명을 미리 단정하기보다 상단 부위 필터로 의심되는 2-3개 질환의 증상 양상을 비교한 뒤, 외래 진료 시 필요한 질문은{" "}
            <Link href="/tools/clinic-prep/" className="font-bold text-teal-700 hover:underline">
              진료실 준비 1장 요약표
            </Link>
            에 정리해 방문하시는 것을 권장합니다.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-xs sm:text-sm text-slate-600">
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <h3 className="font-bold text-slate-900">척추 질환 (6종)</h3>
            <p className="mt-1 leading-relaxed">
              거북목,{" "}
              <Link href="/disease/cervical-herniation/" className="text-teal-700 hover:underline">목 디스크</Link>, 허리 디스크,{" "}
              <Link href="/disease/opll/" className="text-teal-700 hover:underline">후종인대골화증</Link>,{" "}
              <Link href="/disease/spondylolisthesis/" className="text-teal-700 hover:underline">척추전방전위증</Link>,{" "}
              <Link href="/disease/spinal-stenosis/" className="text-teal-700 hover:underline">척추관 협착증</Link>의 신경 압박 양상과 감별 포인트를 다룹니다.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <h3 className="font-bold text-slate-900">상지 관절 (10종)</h3>
            <p className="mt-1 leading-relaxed">
              회전근개 파열·건염, 오십견, 관절와순 파열,{" "}
              <Link href="/disease/cubital-tunnel/" className="text-teal-700 hover:underline">팔꿈치터널증후군</Link>,{" "}
              <Link href="/disease/carpal-tunnel/" className="text-teal-700 hover:underline">손목터널증후군</Link>, 방아쇠 수지의 비수술 관리 원칙을 정리했습니다.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <h3 className="font-bold text-slate-900">하지 관절 (10종)</h3>
            <p className="mt-1 leading-relaxed">
              고관절 충돌·무혈성 괴사, 무릎 관절염·연골 결손·십자인대·반월상연골판 파열,{" "}
              <Link href="/disease/ankle-sprain/" className="text-teal-700 hover:underline">발목 염좌</Link>·{" "}
              <Link href="/disease/ankle-instability/" className="text-teal-700 hover:underline">발목 불안정증</Link>·무지외반증을 안내합니다.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <h3 className="font-bold text-slate-900">전신 대사·면역 (4종)</h3>
            <p className="mt-1 leading-relaxed">
              골다공증, 근감소증,{" "}
              <Link href="/disease/rheumatoid-arthritis/" className="text-teal-700 hover:underline">류마티스 관절염</Link>,{" "}
              <Link href="/disease/gout/" className="text-teal-700 hover:underline">통풍</Link>의 진단 기준을 안내합니다. 부위별 증상 체크는{" "}
              <Link href="/diagnosis/" className="font-bold text-teal-700 hover:underline">
                1분 자가진단
              </Link>
              을 이용해 보세요.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-amber-200/70 bg-amber-50/50 p-4 text-xs text-amber-900 leading-relaxed flex items-start gap-2.5">
          <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <p>
            <strong>의학적 면책 고지:</strong> 질환 사전에 수록된 정보는 환자 이해를 돕기 위한 일반 의학 참고 자료이며, 정형외과 전문의의 대면 진찰과 영상 검사를 대체할 수 없습니다. 통증 지속·야간통·저림·근력 저하가 있다면 의료기관에서 정확한 진단을 받으세요.
          </p>
        </div>
      </section>
    </div>
  );
}
