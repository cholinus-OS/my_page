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
import MedicalReferences from "@/components/MedicalReferences";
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
    "통증 신호등 셀프 재활 루틴 · 부위별 홈 재활 85동작 | 바른관절 헬프센터",
  description:
    "정형외과 전문의 저서 기반 부위별 홈 재활 루틴 9개 영역 85동작을 일러스트, 버티기 타이머, 초록·노랑·빨강 통증 신호등 체크와 함께 무료로 따라 해 보세요.",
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
      copyrightHolder: DOCTOR_PERSON_SCHEMA,
      reviewedBy: DOCTOR_PERSON_SCHEMA,
      publisher: ORGANIZATION_PUBLISHER_SCHEMA,
      isBasedOn: [
        `${SITE_URL}/books/real-rehab-prescription/`,
        "https://www.koa.or.kr",
        "https://pubmed.ncbi.nlm.nih.gov",
      ],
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
          저자 조형준 정형외과 전문의가 출간 도서 『정형외과 의사의 진짜 재활 처방전』의 7장 전신 관절 재활 동작을 독자 실습용으로 직접 무료 공개한 공식 웹 부록입니다.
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
                    width={part.thumbnailWidth}
                    height={part.thumbnailHeight}
                    className="max-h-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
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

      {/* 9개 부위별 동작 요약표 및 자주 묻는 질문 (검색 유입 및 한눈에 비교) */}
      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <h2 className="text-xl font-black text-slate-900">
            전신 9개 부위별 홈 재활 루틴 한눈에 비교
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            모든 부위별 홈 재활 루틴은 1단계 가동성·이완에서 시작해 2단계 정렬 인지, 3단계 근력 안정화 순서로 이어집니다. 하루에 전 동작을 다 채우려 하기보다 각 부위의 핵심 3동작(약 5분)부터 초록불 범위에서 시작해 보세요.
          </p>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="rehab-routine-summary-caption"
          className="overflow-x-auto max-w-full rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
        >
          <table className="w-full min-w-[600px] text-left text-xs sm:text-sm border-separate border-spacing-0">
            <caption id="rehab-routine-summary-caption" className="sr-only">
              전신 9개 부위별 통증 신호등 홈 재활 루틴 동작 수, 소요 시간 및 핵심 목표 요약표
            </caption>
            <thead className="sticky top-0 z-10 bg-slate-50 text-slate-700">
              <tr>
                <th scope="col" className="p-3.5 font-bold border-b border-slate-200 whitespace-nowrap">
                  관절·영역
                </th>
                <th scope="col" className="p-3.5 font-bold border-b border-slate-200 whitespace-nowrap">
                  구성 · 시간
                </th>
                <th scope="col" className="p-3.5 font-bold border-b border-slate-200">
                  핵심 재활 목표 및 순서
                </th>
                <th scope="col" className="p-3.5 font-bold border-b border-slate-200 whitespace-nowrap">
                  사전 점검
                </th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              {REHAB_ROUTINE_PARTS.map((part, idx) => (
                <tr key={part.slug} className="hover:bg-slate-50/70 transition">
                  <th
                    scope="row"
                    className="sticky left-0 z-[1] bg-white p-3.5 font-bold text-slate-900 border-b border-slate-100 whitespace-nowrap"
                  >
                    <Link
                      href={`/tools/rehab-routine/${part.slug}/`}
                      className="text-teal-700 hover:text-teal-900 hover:underline"
                    >
                      {idx + 1}. {part.shortName} 루틴
                    </Link>
                  </th>
                  <td className="p-3.5 border-b border-slate-100 whitespace-nowrap font-semibold text-slate-700">
                    {part.exercises.length}동작 · 약 {part.estimatedMinutes}분
                  </td>
                  <td className="p-3.5 border-b border-slate-100 leading-relaxed">
                    {part.tagline}
                  </td>
                  <td className="p-3.5 border-b border-slate-100 whitespace-nowrap">
                    <Link
                      href={part.relatedDiagnosisHref}
                      className="font-semibold text-slate-700 hover:text-teal-700 hover:underline"
                    >
                      1분 자가진단 →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-3 border-t border-slate-100 pt-5">
          <h3 className="text-base font-bold text-slate-900">
            통증 신호등 셀프 재활 자주 묻는 질문
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 text-xs sm:text-sm text-slate-600">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">
                Q. 운동 중 노란불이 계속 뜨면 어떻게 하나요?
              </p>
              <p className="mt-1 leading-relaxed">
                노란불은 현재 각도나 밴드, 무게 강도가 내 관절에 조금 벅차다는 신호입니다. 안내된 대로 범위를 줄이거나 강도를 낮춘 뒤 다시 시도하고, 그래도 묵직함이 남으면 그 동작은 하루 쉬어 가는 편이 낫습니다.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">
                Q. 하루에 몇 번, 얼마나 꾸준히 해야 효과가 나나요?
              </p>
              <p className="mt-1 leading-relaxed">
                한 번에 몰아서 무리하기보다 초록불 범위 안에서 하루 1-2회, 10-15분 안팎으로 매일 반복하는 편이 신경 조절과 근력 회복에 유리합니다. 통증 원인이 궁금하다면{" "}
                <Link href="/diagnosis/" className="font-bold text-teal-700 hover:underline">
                  부위별 1분 자가진단
                </Link>
                도 함께 확인해 보세요.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 sm:col-span-2">
              <p className="font-bold text-slate-900">
                Q. 수술 직후이거나 MRI에서 부분파열 진단을 받았는데 바로 따라 해도 되나요?
              </p>
              <p className="mt-1 leading-relaxed">
                수술 직후 초기 보호기(보통 0-6주)에는 봉합 조직 보호를 위해 집도의 처방이 최우선입니다. 먼저{" "}
                <Link href="/tools/rehab-timeline/" className="font-bold text-teal-700 hover:underline">
                  무릎·어깨 수술 후 재활 주차 계산기
                </Link>
                로 현재 주차의 허용 범위를 확인하세요. 비수술 관리 중인 부분파열이나 퇴행성 통증이라면{" "}
                <Link href="/tools/mri-decoder/" className="font-bold text-teal-700 hover:underline">
                  MRI 판독지 쉬운 해석기
                </Link>
                로 내 소견을 점검한 뒤 통증이 없는 1단계 이완·등척성 동작부터 초록불 범위 안에서 시작하시기 바랍니다.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">
                Q. 내가 체크한 통증 신호등 기록은 외부 서버에 저장되나요?
              </p>
              <p className="mt-1 leading-relaxed">
                아니요. 세트 완료 여부와 통증 신호등 기록은 회원가입이나 서버 전송 없이 현재 사용 중인 기기의 브라우저 저장소(localStorage)에만 보관됩니다. 상단의 초기화 버튼으로 언제든 바로 지울 수 있습니다.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">
                Q. 책에 수록된 동작을 무료로 공개해도 저작권 문제가 없나요?
              </p>
              <p className="mt-1 leading-relaxed">
                이 사이트와 『정형외과 의사의 진짜 재활 처방전』 모두 조형준 정형외과 전문의가 직접 집필하고 저작권을 보유하고 있습니다. 독자와 환자가 집에서 타이머를 보며 안전하게 따라 할 수 있도록 공식 웹 부록 형태로 직접 제공합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 책 깊이 보기 안내 */}
      <section className="mt-8 rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50/90 via-white to-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              저자 직영 공식 웹 부록 · 원본 도서 안내
            </span>
            <h2 className="text-xl font-black text-slate-900">
              동작을 넘어, 통증의 뿌리와 회복 원리를 책에서 더 깊이 만나보세요
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
              이 페이지에는 누구나 집에서 따라 할 수 있도록 저자 본인이 책 속 7장 재활 동작을 모두 공개합니다.
              각 동작이 왜 필요한지, 관절이 망가지는 근본 원인과 일상, 스포츠 복귀까지 이어지는 전체 처방전은 『정형외과 의사의 진짜 재활 처방전』 1-6장 본문에 자세히 담겨 있습니다.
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

      <MedicalReferences
        title="관절별 통증 신호등 셀프 재활 루틴"
        category="재활 운동"
        tags={["정형외과 재활", "근골격계 운동", "통증 관리"]}
      />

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
