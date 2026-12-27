import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Activity, ChevronRight, ShieldAlert } from "lucide-react";
import {
  REHAB_ROUTINE_PARTS,
  getReadyRehabRoutineParts,
  getRehabRoutinePart,
} from "@/data/rehab-routines";
import RehabPartQuickNav from "@/components/RehabPartQuickNav";
import RehabRoutinePlayer from "@/components/RehabRoutinePlayer";
import MedicalReferences from "@/components/MedicalReferences";
import MedicalReviewBadge from "@/components/MedicalReviewBadge";
import ShareButtons from "@/components/ShareButtons";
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
          width: part.thumbnailWidth,
          height: part.thumbnailHeight,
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

      {/* 전신 9개 관절 빠른 전환 바 (모바일에서 현재 관절 자동 중앙 스크롤) */}
      <RehabPartQuickNav
        items={REHAB_ROUTINE_PARTS.map((item) => ({
          slug: item.slug,
          shortName: item.shortName,
          count: item.exercises.length,
        }))}
        currentSlug={part.slug}
      />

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
        <p className="mt-2 text-xs text-slate-500">
          저자 조형준 전문의 공식 웹 부록 ({part.bookChapter})
        </p>
      </header>

      <MedicalReviewBadge reviewedDate={LATEST_MEDICAL_REVIEW_DATE} showRedFlags={false} showYoutube={false} />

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

        <div>
          <p className="mb-1.5 text-[11px] font-semibold text-slate-500 sm:hidden">
            ← 표는 좌우로 밀어서 전체 내용을 확인하세요 →
          </p>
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
        </div>

        {/* 전체 수록 동작 상세 처방전 (검색엔진 정적 색인 및 한눈에 참고용) */}
        <div className="space-y-3 border-t border-slate-100 pt-5">
          <h3 className="text-base font-bold text-slate-900">
            {part.name} 전체 동작 가이드 ({part.exercises.length}동작)
          </h3>
          <ol className="space-y-2.5 text-xs sm:text-sm">
            {part.exercises.map((ex) => (
              <li
                key={ex.id}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/60 overflow-hidden"
              >
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3.5 font-bold text-slate-900 select-none hover:bg-slate-100/70 transition [&::-webkit-details-marker]:hidden">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-md bg-teal-100/80 px-2 py-0.5 text-[11px] font-extrabold text-teal-800">
                        {ex.order}
                      </span>
                      <span>{ex.title}</span>
                      {ex.subtitle && (
                        <span className="text-xs font-medium text-slate-500">
                          ({ex.subtitle})
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-semibold text-slate-500 shrink-0">
                      {ex.stage}
                    </span>
                  </summary>
                  <div className="border-t border-slate-200/70 bg-white px-4 py-4 space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <p className="font-bold text-slate-900 mb-1">준비 자세</p>
                        <ul className="list-disc pl-4 space-y-1">
                          {ex.setup.map((line, i) => (
                            <li key={i}>{line}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 mb-1">실행 동작</p>
                        <ul className="list-disc pl-4 space-y-1">
                          {ex.execution.map((line, i) => (
                            <li key={i}>{line}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 mb-1">호흡 및 권장 횟수</p>
                      <ul className="list-disc pl-4 space-y-1">
                        {ex.breathingTempo.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-3 text-xs">
                      <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/70 p-2.5">
                        <p className="font-bold text-emerald-800">초록불</p>
                        <p className="mt-0.5 text-slate-700">{ex.trafficLight.green}</p>
                      </div>
                      <div className="rounded-xl bg-amber-50/70 border border-amber-200/70 p-2.5">
                        <p className="font-bold text-amber-900">노란불 대처</p>
                        <p className="mt-0.5 text-slate-700">
                          {ex.trafficLight.yellow} → {ex.trafficLight.yellowAction}
                        </p>
                      </div>
                      <div className="rounded-xl bg-rose-50/70 border border-rose-200/70 p-2.5">
                        <p className="font-bold text-rose-900">빨간불 중단</p>
                        <p className="mt-0.5 text-slate-700">{ex.trafficLight.red}</p>
                      </div>
                    </div>
                    <div>
                      <p className="font-bold text-rose-900 mb-1">흔한 실수 및 주의사항</p>
                      <ul className="list-disc pl-4 space-y-1">
                        {ex.commonMistakes.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-3 border-t border-slate-100 pt-5">
          <h3 className="text-base font-bold text-slate-900">
            {part.shortName} 셀프 재활 핵심 질문
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 text-xs sm:text-sm text-slate-600">
            {part.faqs.map((faq, idx) => (
              <div key={idx} className="rounded-xl bg-slate-50 p-4">
                <p className="font-bold text-slate-900">{faq.q}</p>
                <p className="mt-1 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-semibold text-teal-700 pt-1">
            <Link href={part.relatedDiagnosisHref} className="hover:underline">
              {part.shortName} 1분 자가진단 →
            </Link>
            <Link href="/tools/rehab-routine/" className="hover:underline">
              전체 9개 관절 허브 →
            </Link>
            <Link href="/tools/rehab-timeline/" className="hover:underline">
              수술 재활 계산기 →
            </Link>
            <Link href="/tools/clinic-prep/" className="hover:underline">
              진료실 1장 요약표 →
            </Link>
          </div>
        </div>
      </section>

      <MedicalReferences
        title={part.name}
        partName={part.shortName}
        tags={[part.shortName, part.bookChapter]}
      />

      <div className="mt-6 rounded-2xl border border-amber-200/70 bg-amber-50/50 p-4 text-xs text-amber-900 leading-relaxed flex items-start gap-2.5">
        <ShieldAlert
          className="h-4 w-4 text-amber-600 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p>
          <strong>{part.shortName} 안전 안내:</strong> 교육용 참고 자료이며 대면 진료를 대신하지 않습니다. 급성 통증·부종 시 중단 후 진료받으세요.{" "}
          <Link href="/disclaimer/" className="underline font-semibold">
            면책조항
          </Link>
        </p>
      </div>

      {/* 공유 버튼 */}
      <div className="mt-8 flex justify-center border-t border-slate-100 pt-8">
        <ShareButtons
          title={`${part.name} - 바른관절 헬프센터`}
          text={`일러스트, 버티기 타이머, 초록·노랑·빨강 통증 신호등 체크로 안전하게 따라 하는 ${part.name}`}
          url={pageUrl}
        />
      </div>
    </div>
  );
}
