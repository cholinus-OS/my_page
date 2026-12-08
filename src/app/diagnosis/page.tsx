import Link from "next/link";
import type { Metadata } from "next";
import diseasesData from "@/content/diseases/data.json";
import { DIAGNOSIS_PARTS } from "@/lib/diagnosis";
import MedicalReviewBadge from "@/components/MedicalReviewBadge";
import { LATEST_MEDICAL_REVIEW_DATE } from "@/lib/seo";
import { Activity, ChevronRight, Stethoscope, ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "부위별 1분 관절 자가진단 | 바른관절 헬프센터 · 조형준 정형외과 전문의(cholinus)",
  description: "목, 허리, 어깨, 팔꿈치, 손목, 고관절, 무릎, 발목, 전신 질환까지 통증 부위별 1분 자가진단 테스트를 바로 이용해 보세요.",
  alternates: {
    canonical: "/diagnosis/",
  },
};

export default function DiagnosisIndexPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "부위별 1분 관절 자가진단",
      "url": "https://cholinus-exerciseismedicine.com/diagnosis/",
      "description": "목, 허리, 어깨, 팔꿈치, 손목, 고관절, 무릎, 발목, 전신 질환별 1분 자가진단 안내 페이지",
      "specialty": "Orthopedic",
      "lastReviewed": LATEST_MEDICAL_REVIEW_DATE,
      "reviewedBy": {
        "@type": "Person",
        "name": "조형준",
        "alternateName": "cholinus",
        "jobTitle": "정형외과 전문의",
        "url": "https://cholinus-exerciseismedicine.com/about/"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "홈",
          "item": "https://cholinus-exerciseismedicine.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "자가진단",
          "item": "https://cholinus-exerciseismedicine.com/diagnosis/"
        }
      ]
    }
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center space-x-2 text-xs sm:text-sm font-medium text-slate-500">
          <li>
            <Link href="/" className="hover:text-teal-600 transition">홈</Link>
          </li>
          <li>
            <ChevronRight className="h-4 w-4 text-slate-400" />
          </li>
          <li>
            <span className="text-slate-700 font-semibold">부위별 자가진단</span>
          </li>
        </ol>
      </nav>

      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 border border-teal-100">
          <Activity className="h-3.5 w-3.5" />
          정형외과 전문의 검수 · 1분 자가진단
        </span>
        <h1 className="mt-4 text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          통증 부위별 1분 스마트 자가진단
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
          지금 불편한 관절이나 신체 부위를 선택하시면, 해당 부위의 대표 증상 체크리스트를 통해 의심되는 질환과 맞춤 재활 가이드를 바로 확인하실 수 있습니다.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DIAGNOSIS_PARTS.map((info) => {
          const partDiseases = diseasesData.filter((d) => d.part === info.part);
          return (
            <Link
              key={info.part}
              href={`/diagnosis/${info.part}/`}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
                    <Stethoscope className="h-3.5 w-3.5" />
                    {info.partName} 자가진단
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    질환 {partDiseases.length}종
                  </span>
                </div>
                <h2 className="text-lg font-extrabold text-slate-900 group-hover:text-teal-700 transition">
                  {info.partName} 통증 증상 체크
                </h2>
                <p className="mt-2 text-xs text-slate-500 leading-relaxed line-clamp-2">
                  {partDiseases.map((d) => d.name).join(" · ")}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-teal-600">
                <span>1분 테스트 시작하기</span>
                <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* 정적 전문의 자가진단 활용 가이드 (방문자 및 검색 엔진용 핵심 해설) */}
      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
        <MedicalReviewBadge reviewedDate={LATEST_MEDICAL_REVIEW_DATE} />
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            관절 통증 자가진단, 병원 가기 전 이렇게 활용하세요
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            근골격계 통증은 아픈 위치가 비슷해도 원인 조직(근육·힘줄·인대·연골·신경)에 따라 대처가 완전히 달라집니다.
            예를 들어 어깨가 아플 때 오십견(관절막 구축)은 통증을 조절하며 스트레칭을 늘려야 하지만, 회전근개 파열은 무리한 당김이 손상을 키울 수 있습니다.
            부위별 체크리스트를 통해 내 증상이 어느 질환군에 가까운지 미리 파악해 두면, 외래 진료에서 의사에게 핵심 증상을 정확히 전달하는 데 도움이 됩니다.
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-slate-900 mb-3">
            급성 통증과 만성 통증의 초기 대처 비교
          </h3>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[520px] text-left text-xs sm:text-sm border-collapse">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="p-3.5 font-bold border-b border-slate-200">구분</th>
                  <th className="p-3.5 font-bold border-b border-slate-200">주요 양상</th>
                  <th className="p-3.5 font-bold border-b border-slate-200">초기 권장 관리</th>
                  <th className="p-3.5 font-bold border-b border-slate-200">주의할 행동</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr>
                  <td className="p-3.5 font-bold text-slate-900 whitespace-nowrap">급성 손상<br />(48-72시간 이내)</td>
                  <td className="p-3.5">접질림·낙상·갑작스러운 붓기와 열감, 찌르는 통증</td>
                  <td className="p-3.5">안정·얼음찜질(15분)·압박·거상, 필요 시 조기 X-ray 확인</td>
                  <td className="p-3.5">온찜질·사우나·강한 마사지·통증 참고 스트레칭</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-900 whitespace-nowrap">만성 과사용<br />(4주 이상 지속)</td>
                  <td className="p-3.5">아침 뻣뻣함, 특정 자세·반복 작업 후 뻐근함 누적</td>
                  <td className="p-3.5">가벼운 온찜질, 관절 가동성 회복, 단계적 근력 강화</td>
                  <td className="p-3.5">장기간 완전 고정(근위축 유발), 진통제만으로 방치</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-900 whitespace-nowrap">신경 압박 의심<br />(목·허리·손목)</td>
                  <td className="p-3.5">팔·다리·손가락 저림, 전기 통하는 느낌, 근력 저하</td>
                  <td className="p-3.5">신경 자극 자세 회피 및 정형외과 전문의 이학적 진찰</td>
                  <td className="p-3.5">목·허리 과도한 꺾기, 무리한 도수·견인 자가 시도</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="text-sm font-bold text-slate-900">1. 통증 유발 동작 기록</h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              &ldquo;그냥 아파요&rdquo;보다 &ldquo;계단 내려갈 때 무릎 앞쪽이 시큰하다&rdquo;, &ldquo;밤에 팔을 뒤로 돌릴 때 깬다&rdquo;처럼 구체적 동작을 체크하면 감별 정확도가 높아집니다.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="text-sm font-bold text-slate-900">2. 레드플래그(응급 신호) 우선 확인</h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              발열·관절 심한 부종·외상 후 체중 지지 불가·대소변 장애·갑작스러운 힘 빠짐이 있다면 자가 운동을 멈추고 즉시 의료기관을 방문해야 합니다.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="text-sm font-bold text-slate-900">3. 진료실 요약표로 연계</h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              자가진단 후 내원이 필요하다면{" "}
              <Link href="/tools/clinic-prep/" className="font-bold text-teal-700 hover:underline">
                진료실 준비 1장 요약표
              </Link>
              에 복용약과 기간을 정리해 가면 짧은 외래 시간에도 정확한 상담을 받을 수 있습니다.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-5 space-y-3">
          <h3 className="text-base font-bold text-slate-900">자가진단 관련 자주 묻는 질문</h3>
          <div className="space-y-3 text-xs sm:text-sm text-slate-600">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">Q. 체크 결과가 여러 질환으로 나오면 어떤 병원을 가야 하나요?</p>
              <p className="mt-1 leading-relaxed">
                목디스크와 회전근개 질환, 혹은 허리 협착증과 고관절염처럼 인접 관절 질환은 증상이 겹치는 경우가 많습니다. 먼저 정형외과 전문의에게 기본 X-ray와 이학적 검사를 받아 주원인 부위를 감별한 뒤 필요한 경우 초음파·MRI를 진행하는 순서가 안전합니다.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">Q. 입력한 증상 정보가 서버에 저장되나요?</p>
              <p className="mt-1 leading-relaxed">
                아니요. 모든 자가진단 체크는 사용자의 휴대폰이나 PC 브라우저 안에서만 즉시 계산되며, 개인 건강 정보는 외부 서버로 전송되거나 저장되지 않습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-8 rounded-2xl border border-amber-200/70 bg-amber-50/50 p-5 text-xs text-amber-900 leading-relaxed flex items-start gap-3">
        <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold mb-1">의학적 면책 고지</p>
          <p>
            본 자가진단 테스트는 일반적인 의학 정보 제공 및 참고용이며, 정형외과 전문의의 대면 진찰과 영상 검사를 대신할 수 없습니다. 통증이 지속되거나 팔다리 저림·힘 빠짐 등 신경 증상이 동반된다면 즉시 의료기관을 방문하시기 바랍니다.
          </p>
        </div>
      </div>
    </div>
  );
}
