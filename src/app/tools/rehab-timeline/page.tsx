import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, CalendarClock, ShieldAlert } from "lucide-react";
import RehabTimelineCalculator from "@/components/RehabTimelineCalculator";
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

      <MedicalReviewBadge reviewedDate={LATEST_MEDICAL_REVIEW_DATE} />

      <RehabTimelineCalculator />

      {/* 정적 수술별 재활 핵심 기준표 및 FAQ (검색 엔진·환자 참고용 상시 노출) */}
      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            무릎·어깨 주요 관절 수술별 재활 원칙 한눈에 비교
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            같은 관절 수술이라도 꿰맨 조직(인대·연골판·힘줄)을 보호해야 하는 &lsquo;봉합·재건 수술&rsquo;과 굳은 관절을 바로 움직여야 하는 &lsquo;유리술·절제술·인공관절&rsquo;은 초기 6주 재활 방향이 정반대입니다. 아래 기준표를 참고하되, 실제 보조기 해제와 체중 부하 시점은 집도의의 수술 소견을 최우선으로 따릅니다.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[580px] text-left text-xs sm:text-sm border-collapse">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                <th className="p-3.5 font-bold border-b border-slate-200">수술 종류</th>
                <th className="p-3.5 font-bold border-b border-slate-200">보조기 기준</th>
                <th className="p-3.5 font-bold border-b border-slate-200">초기 체중·움직임 원칙</th>
                <th className="p-3.5 font-bold border-b border-slate-200">핵심 주의사항</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              <tr>
                <td className="p-3.5 font-bold text-slate-900 whitespace-nowrap">무릎 전방십자인대<br />재건술 (ACL)</td>
                <td className="p-3.5 whitespace-nowrap">0도 고정 6주</td>
                <td className="p-3.5">0도 신전 상태 조기 체중 부하, 3주차부터 90도 점진 굴곡</td>
                <td className="p-3.5">구부리기보다 완전 펴기(0도) 우선, 9-12개월 전 회전 스포츠 금지</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900 whitespace-nowrap">무릎 후방십자인대<br />재건술 (PCL)</td>
                <td className="p-3.5 whitespace-nowrap">0도 고정 6주</td>
                <td className="p-3.5">0도 신전 체중 부하 적극 권장, 초기 6주 굴곡 제한</td>
                <td className="p-3.5">누워서 하는 일반 CPM 금지(정강이뼈 뒤처짐 유발)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900 whitespace-nowrap">무릎 인공관절<br />전치환술 (TKA)</td>
                <td className="p-3.5 whitespace-nowrap">보행 시 2-3주</td>
                <td className="p-3.5">수술 직후 보행기 체중 부하 + 각도 제한 없는 신전·굴곡</td>
                <td className="p-3.5">초기 6주 내 관절 각도 확보, 감염·종아리 혈전(DVT) 주의</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900 whitespace-nowrap">반월상연골판<br />봉합술 vs 절제술</td>
                <td className="p-3.5 whitespace-nowrap">봉합 6주 / 절제 1-2주</td>
                <td className="p-3.5">봉합술(특히 뿌리·후각부)은 6주 목발 비체중, 절제술은 조기 보행</td>
                <td className="p-3.5">봉합술은 6주간 90도 초과 쪼그려 앉기 절대 금지</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900 whitespace-nowrap">어깨 회전근개<br />봉합술</td>
                <td className="p-3.5 whitespace-nowrap">외전 보조기 6주</td>
                <td className="p-3.5">초기 6주 수동 거상만 허용, 6주 이후 능동 거상 전환</td>
                <td className="p-3.5">6주 전 수술 팔 힘으로 들기 금지, 겨드랑이 위생·팔꿈치 스트레칭</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900 whitespace-nowrap">어깨 관절와순·방카르트<br />봉합술</td>
                <td className="p-3.5 whitespace-nowrap">보조기 4-6주</td>
                <td className="p-3.5">초기 4주 외회전·뒤로 젖힘 제한, 단계적 가동성 회복</td>
                <td className="p-3.5">탈구 유발 자세(팔 벌려 바깥 돌리기) 조기 금지</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900 whitespace-nowrap">어깨 관절막 유리술<br />(오십견 수술)</td>
                <td className="p-3.5 whitespace-nowrap">고정 최소화</td>
                <td className="p-3.5">수술 직후부터 적극적인 수동·능동 전 방향 스트레칭</td>
                <td className="p-3.5">아프다고 묶어 두면 재유착 발생, 진통제 복용 후 매일 스트레칭</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900 whitespace-nowrap">어깨 인공관절<br />치환술 (RTSA/TSA)</td>
                <td className="p-3.5 whitespace-nowrap">보조기 4-6주</td>
                <td className="p-3.5">초기 6주 수동 거상 중심, 6주 후 삼각근 기반 능동 거상</td>
                <td className="p-3.5">손 짚고 일어나기·등 뒤로 손 뻗기(내회전 신전) 초기 금지</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3 border-t border-slate-100 pt-5">
          <h3 className="text-base font-bold text-slate-900">재활 주차 계산기 자주 묻는 질문</h3>
          <div className="grid gap-3 sm:grid-cols-2 text-xs sm:text-sm text-slate-600">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">Q. 두 가지 수술을 동시에 받았는데 어떤 기준을 따르나요?</p>
              <p className="mt-1 leading-relaxed">
                예를 들어 전방십자인대 재건술과 반월상연골판 봉합술을 함께 받았다면, 항상 회복 보호 기준이 더 보수적인 수술(연골판 봉합술의 6주 비체중 부하·90도 제한)을 우선 따릅니다.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">Q. 수술 전 예정일을 넣어도 활용할 수 있나요?</p>
              <p className="mt-1 leading-relaxed">
                네. 미래의 수술 예정일을 입력하면 수술 전 근력과 관절 가동성을 끌어올리는 사전 재활(Pre-hab) 3가지 핵심 준비 사항을 자동으로 안내합니다.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">Q. 계산기 단계와 주치의 선생님 말씀이 다르면 어떻게 하나요?</p>
              <p className="mt-1 leading-relaxed">
                연골 손상 정도, 힘줄 파열 크기, 골질 상태에 따라 집도의가 보조기 기간을 1-2주 조정할 수 있습니다. 반드시 수술하신 주치의 처방을 최우선 기준으로 삼으세요.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">Q. 무릎·어깨 외 허리나 발목 수술도 계산할 수 있나요?</p>
              <p className="mt-1 leading-relaxed">
                현재 계산기는 무릎 5종과 어깨 4종 전용입니다. 허리·발목·손목 등 다른 부위 통증 관리는{" "}
                <Link href="/disease/" className="font-bold text-teal-700 hover:underline">
                  관절별 질환 사전
                </Link>
                과{" "}
                <Link href="/diagnosis/" className="font-bold text-teal-700 hover:underline">
                  부위별 1분 자가진단
                </Link>
                을 이용해 주세요.
              </p>
            </div>
          </div>
        </div>
      </section>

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

      <MedicalReferences
        title="무릎·어깨 수술 후 재활 주차 계산기"
        category="수술 후 재활"
        tags={["무릎 수술 재활", "어깨 수술 재활", "정형외과 프로토콜"]}
      />

      <div className="mt-8 rounded-2xl border border-amber-200/70 bg-amber-50/50 p-5 text-xs text-amber-900 leading-relaxed flex items-start gap-3">
        <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-bold mb-1">의학적 면책 고지 (주치의 처방 우선)</p>
          <p>
            본 재활 주차 계산기와 수술별 회복 기준표는 일반적인 정형외과 재활 프로토콜을 바탕으로 작성된 교육·참고 자료이며, 수술 집도의의 대면 진찰과 개별 재활 처방을 대신할 수 없습니다. 동반 손상이나 개인 회복 속도에 따라 보조기 기간·체중 부하 시점이 달라지므로 반드시 담당 주치의 지침을 최우선으로 따르시기 바랍니다.
          </p>
        </div>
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
