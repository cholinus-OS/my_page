import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Activity, ChevronRight, ShieldAlert } from "lucide-react";
import {
  REHAB_ROUTINE_PARTS,
  getReadyRehabRoutineParts,
  getRehabRoutinePart,
} from "@/data/rehab-routines";
import RehabRoutinePlayer from "@/components/RehabRoutinePlayer";
import MedicalReviewBadge from "@/components/MedicalReviewBadge";
import ShareButtons from "@/components/ShareButtons";
import NewsletterForm from "@/components/NewsletterForm";
import {
  DOCTOR_PERSON_SCHEMA,
  LATEST_MEDICAL_REVIEW_DATE,
  ORGANIZATION_PUBLISHER_SCHEMA,
  SITE_URL,
} from "@/lib/seo";

export function generateStaticParams() {
  return getReadyRehabRoutineParts().map((part) => ({
    part: part.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ part: string }>;
}): Promise<Metadata> {
  const { part: slug } = await params;
  const part = getRehabRoutinePart(slug);
  if (!part || part.status !== "ready") {
    return {
      title: "재활 루틴을 찾을 수 없습니다 | 바른관절 헬프센터",
    };
  }

  const pageUrl = `${SITE_URL}/tools/rehab-routine/${part.slug}/`;
  return {
    title: `${part.name} (통증 신호등 따라하기) | 바른관절 헬프센터 · 조형준 정형외과 전문의`,
    description: part.description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `${part.name} | 바른관절 헬프센터`,
      description: part.description,
      type: "website",
      url: pageUrl,
      images: [
        {
          url: `${SITE_URL}${part.thumbnail}`,
          width: 794,
          height: 489,
          alt: `${part.name} 일러스트`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${part.name} | 바른관절 헬프센터`,
      description: part.description,
      images: [`${SITE_URL}${part.thumbnail}`],
    },
  };
}

export default async function RehabRoutinePartPage({
  params,
}: {
  params: Promise<{ part: string }>;
}) {
  const { part: slug } = await params;
  const part = getRehabRoutinePart(slug);

  if (!part || part.status !== "ready") {
    notFound();
  }

  const pageUrl = `${SITE_URL}/tools/rehab-routine/${part.slug}/`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["MedicalWebPage", "WebApplication"],
      name: part.name,
      url: pageUrl,
      applicationCategory: "HealthApplication",
      operatingSystem: "Any",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "KRW",
      },
      description: part.description,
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
          item: `${SITE_URL}/tools/rehab-routine/`,
        },
        { "@type": "ListItem", position: 3, name: part.name, item: pageUrl },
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
      <nav aria-label="현재 위치" className="mb-4">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-500">
          <li>
            <Link href="/" className="hover:text-teal-600 transition">
              홈
            </Link>
          </li>
          <li>
            <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
          </li>
          <li>
            <Link
              href="/tools/rehab-routine/"
              className="hover:text-teal-600 transition"
            >
              셀프 재활 루틴
            </Link>
          </li>
          <li>
            <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
          </li>
          <li>
            <span className="text-slate-700 font-semibold">{part.name}</span>
          </li>
        </ol>
      </nav>

      {/* 전신 9개 관절 빠른 전환 바 (목 → 흉추 → 어깨 → 허리 → 고관절 → 무릎 → 발목 → 손목 → 기본 헬스) */}
      <nav
        aria-label="다른 관절 재활 루틴 바로가기"
        className="mb-6 flex items-center gap-1.5 overflow-x-auto pb-1"
      >
        {REHAB_ROUTINE_PARTS.map((item) => {
          const isCurrent = item.slug === part.slug;
          return (
            <Link
              key={item.slug}
              href={`/tools/rehab-routine/${item.slug}/`}
              aria-current={isCurrent ? "page" : undefined}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                isCurrent
                  ? "bg-teal-600 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-teal-700"
              }`}
            >
              {item.shortName} ({item.exercises.length})
            </Link>
          );
        })}
      </nav>

      {/* 상단 헤더 */}
      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-xs mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 border border-teal-100">
          <Activity className="h-3.5 w-3.5" aria-hidden="true" />
          {part.bookChapter} · 총 {part.exercises.length}동작 · 약 {part.estimatedMinutes}분
        </span>
        <h1 className="mt-4 text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {part.name}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
          {part.description}
        </p>
      </header>

      <MedicalReviewBadge reviewedDate={LATEST_MEDICAL_REVIEW_DATE} />

      {/* 인터랙티브 동작 플레이어 */}
      <div className="mt-6">
        <RehabRoutinePlayer part={part} />
      </div>

      {/* 정적 해설, 단계 비교표, 전체 동작 요약 및 FAQ (검색 노출 및 환자 교육용 상시 노출) */}
      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            {part.guideTitle}
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            {part.guideIntro}
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[560px] text-left text-xs sm:text-sm border-collapse">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                <th className="p-3.5 font-bold border-b border-slate-200">단계</th>
                <th className="p-3.5 font-bold border-b border-slate-200">포함 동작</th>
                <th className="p-3.5 font-bold border-b border-slate-200">핵심 목표</th>
                <th className="p-3.5 font-bold border-b border-slate-200">가장 흔한 실수</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              {part.stagesTable.map((row, idx) => (
                <tr key={idx}>
                  <td
                    className="p-3.5 font-bold text-slate-900 whitespace-nowrap"
                    dangerouslySetInnerHTML={{ __html: row.stage }}
                  />
                  <td
                    className="p-3.5 whitespace-nowrap"
                    dangerouslySetInnerHTML={{ __html: row.range }}
                  />
                  <td className="p-3.5">{row.goal}</td>
                  <td className="p-3.5">{row.mistake}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 전체 수록 동작 한눈에 보기 (검색엔진 색인 및 빠른 참고용) */}
        <div className="space-y-3 border-t border-slate-100 pt-5">
          <h3 className="text-base font-bold text-slate-900">
            {part.name} 전체 수록 동작 ({part.exercises.length}동작)
          </h3>
          <ol className="grid gap-2.5 sm:grid-cols-2 text-xs sm:text-sm">
            {part.exercises.map((ex) => (
              <li
                key={ex.id}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 space-y-1"
              >
                <p className="font-bold text-slate-900">
                  {ex.order}. {ex.title}
                </p>
                <p className="text-xs text-slate-600">
                  초록불: {ex.trafficLight.green}
                </p>
                <p className="text-xs text-rose-700">
                  빨간불: {ex.trafficLight.red}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-3 border-t border-slate-100 pt-5">
          <h3 className="text-base font-bold text-slate-900">
            {part.shortName} 셀프 재활 자주 묻는 질문
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 text-xs sm:text-sm text-slate-600">
            {part.faqs.map((faq, idx) => (
              <div key={idx} className="rounded-xl bg-slate-50 p-4">
                <p className="font-bold text-slate-900">{faq.q}</p>
                <p className="mt-1 leading-relaxed">{faq.a}</p>
              </div>
            ))}
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">
                Q. 운동 중 노란불이 계속 뜨면 어떻게 하나요?
              </p>
              <p className="mt-1 leading-relaxed">
                노란불은 현재 각도나 밴드·무게 강도가 내 관절에 조금 벅차다는 신호입니다. 안내된 대로 범위를 5도 줄이거나 강도를 낮춘 뒤 다시 시도하고, 그래도 묵직함이 남으면 그 동작은 하루 쉬어 가는 편이 낫습니다.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">
                Q. 하루에 몇 번, 얼마나 꾸준히 해야 효과가 나나요?
              </p>
              <p className="mt-1 leading-relaxed">
                한 번에 몰아서 무리하기보다 초록불 범위 안에서 하루 1-2회, 10-15분 안팎으로 매일 반복하는 편이 신경 조절과 근력 회복에 훨씬 유리합니다. 통증 원인이 궁금하다면{" "}
                <Link
                  href={part.relatedDiagnosisHref}
                  className="font-bold text-teal-700 hover:underline"
                >
                  부위별 1분 자가진단
                </Link>
                도 함께 확인해 보세요.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 관련 도구 연결 배너 */}
      <div className="mt-8 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-indigo-950">
            관절 수술을 받으셨거나 외래 진료를 앞두고 계신가요?
          </p>
          <p className="text-xs text-slate-600 mt-0.5">
            수술 날짜별 허용 동작을 계산하는 재활 주차 계산기와 진료실 1장 요약표도 함께 활용할 수 있습니다.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <Link
            href="/tools/rehab-timeline/"
            className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-indigo-700 transition"
          >
            재활 주차 계산기
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/tools/clinic-prep/"
            className="inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-indigo-700 hover:bg-indigo-50 transition"
          >
            진료실 1장 요약표
          </Link>
        </div>
      </div>

      {/* 의학적 면책 고지 */}
      <div className="mt-8 rounded-2xl border border-amber-200/70 bg-amber-50/50 p-5 text-xs text-amber-900 leading-relaxed flex items-start gap-3">
        <ShieldAlert
          className="h-5 w-5 text-amber-600 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div>
          <p className="font-bold mb-1">의학적 면책 고지 (주치의 처방 우선)</p>
          <p>
            본 셀프 재활 루틴과 통증 신호등 기준은 정형외과 재활 교육용 안내 자료이며, 개별 환자의 대면 진찰과 수술 집도의의 처방을 대신할 수 없습니다. 빨간불 신호(날카로운 통증, 관절 걸림, 뚝 소리, 열감·부종 악화)가 나타나면 즉시 운동을 중단하고 정형외과 전문의 진료를 받으시기 바랍니다.
          </p>
        </div>
      </div>

      {/* 공유 버튼 및 뉴스레터 */}
      <div className="mt-8 flex justify-center border-t border-slate-100 pt-8">
        <ShareButtons
          title={`${part.name} - 바른관절 헬프센터`}
          text={`일러스트, 버티기 타이머, 초록·노랑·빨강 통증 신호등 체크로 안전하게 따라 하는 ${part.name}`}
          url={pageUrl}
        />
      </div>
      <div className="mt-8">
        <NewsletterForm />
      </div>
    </div>
  );
}
