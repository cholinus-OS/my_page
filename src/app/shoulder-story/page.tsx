import Link from "next/link";
import diseasesData from "@/content/diseases/data.json";
import { getSortedPostsData } from "@/lib/posts";
import { ChevronRight, ArrowLeft, BookOpen, Activity, HeartPulse, Award, ShieldAlert } from "lucide-react";
import MedicalReviewBadge from "@/components/MedicalReviewBadge";
import { LATEST_MEDICAL_REVIEW_DATE, formatDisplayTitle } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "어깨 이야기 - 어깨 질환 맞춤형 재활 칼럼 | 바른관절 헬프센터 · 조형준 정형외과 전문의",
  description: "회전근개 파열, 오십견, 어깨 충돌증후군 등 주요 어깨 통증 질환의 원인, 보조기 관리법 및 정형외과 전문의의 안전한 단계별 재활 칼럼 모음입니다.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "https://cholinus-exerciseismedicine.com/shoulder-story/",
  },
};

export default function ShoulderStoryPage() {
  // 어깨 부위 질환 필터링
  const shoulderDiseases = diseasesData.filter((d) => d.part === "shoulder");

  // 어깨 관련 블로그 포스트 필터링
  const allPosts = getSortedPostsData();
  const shoulderPosts = allPosts.filter(
    (post) =>
      post.tags?.some((tag) => tag.includes("어깨") || tag.includes("오십견")) ||
      post.title.includes("어깨") ||
      shoulderDiseases.some((d) => post.slug.includes(d.id))
  ).slice(0, 5); // 최신 5개 포스트

  // 센터장 브리핑 in Shoulder 관련 포스트 필터링 (카테고리가 '브리핑'이고 어깨 키워드 포함)
  const shoulderBriefings = allPosts.filter(
    (post) =>
      post.category === "브리핑" &&
      (post.tags?.some((tag) => tag.includes("어깨") || tag.includes("오십견")) ||
        post.title.includes("어깨"))
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* 뒤로가기 링크 */}
      <Link 
        href="/" 
        className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-800 transition mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        메인 홈으로 돌아가기
      </Link>

      {/* 헤더 섹션 */}
      <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-orange-600 to-amber-500 p-6 sm:p-8 text-white shadow-md mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3.5 py-1 text-xs font-semibold text-white">
          <HeartPulse className="h-3.5 w-3.5" />
          Shoulder Story
        </span>
        <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">어깨 이야기</h1>
        <p className="mt-3 max-w-2xl text-base text-amber-50/90 leading-relaxed">
          우리 몸에서 가장 운동 범위가 넓고 자유로운 관절, 어깨! 오십견, 회전근개 파열 등 만성 어깨 통증 질환의 예방법과 안전한 홈 재활 솔루션을 소개합니다.
        </p>
      </div>

      {/* 0. 센터장 브리핑 in Shoulder 섹션 */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4 border-b border-slate-200 pb-3">
          <Award className="h-5 w-5 text-orange-600" />
          센터장 브리핑 in Shoulder
        </h2>
        {shoulderBriefings.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2">
            {shoulderBriefings.map((post) => (
              <article 
                key={post.slug}
                className="group relative flex flex-col justify-between rounded-2xl bg-gradient-to-br from-white to-slate-50 border border-orange-100 p-5 shadow-xs hover:shadow-md transition duration-200"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-block rounded-md bg-orange-50 px-2 py-0.5 text-xs font-semibold text-orange-700">
                      공식 브리핑
                    </span>
                    <span className="text-[11px] text-slate-400">{post.date.replace(/-/g, ".")}</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-orange-600 transition">
                    <Link href={`/blog/${post.slug}/`} className="hover:underline">
                      {formatDisplayTitle(post.title)}
                    </Link>
                  </h3>
                  <p className="mt-2 text-xs text-slate-500 leading-relaxed line-clamp-3">
                    {post.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="inline-flex items-center gap-0.5 text-xs font-semibold text-orange-600 hover:underline"
                  >
                    브리핑 읽기 <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-orange-200 bg-orange-50/20 p-6 text-center">
            <p className="text-sm font-semibold text-orange-850">
              ✍️ 추가 센터장 전문 브리핑 발행 대기
            </p>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              센터장이 직접 작성하고 해설하는 어깨 관절 임상 정보 및 재활 칼럼이 등록될 공간입니다.<br />
              보다 깊이 있는 의료 정보가 정기적으로 업데이트됩니다.
            </p>
          </div>
        )}
      </div>

      {/* 1. 어깨 관련 질병 사전 */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4 border-b border-slate-200 pb-3">
          <Activity className="h-5 w-5 text-orange-600" />
          어깨 관절 주요 질환 사전
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {shoulderDiseases.map((disease) => (
            <div key={disease.id} className="flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-5 shadow-sm hover:shadow-md transition duration-200">
              <div>
                <span className="inline-block rounded-md bg-orange-50 px-2 py-0.5 text-xs font-semibold text-orange-700">
                  {disease.partName} 관절
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{disease.name}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed line-clamp-3">
                  {disease.summary}
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 flex justify-end">
                <Link 
                  href={`/disease/${disease.id}/`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 hover:underline"
                >
                  상세 증상 및 진단 가이드 <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. 최신 어깨 재활 가이드 블로그 */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4 border-b border-slate-200 pb-3">
          <BookOpen className="h-5 w-5 text-orange-600" />
          최신 어깨 재활 운동 & 건강 가이드
        </h2>
        {shoulderPosts.length > 0 ? (
          <div className="space-y-4">
            {shoulderPosts.map((post) => (
              <article 
                key={post.slug}
                className="group relative flex flex-col sm:flex-row justify-between gap-4 rounded-2xl bg-white p-5 border border-slate-200 hover:shadow-md transition duration-200"
              >
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-xs text-slate-400">{post.date.replace(/-/g, ".")}</span>
                    <h3 className="mt-2 text-base font-bold text-slate-900 group-hover:text-orange-600 transition">
                      <Link href={`/blog/${post.slug}/`} className="focus:outline-none">
                        <span className="absolute inset-0 z-0" aria-hidden="true" />
                        {formatDisplayTitle(post.title)}
                      </Link>
                    </h3>
                    <p className="mt-2 text-xs text-slate-500 leading-relaxed line-clamp-2">
                      {post.summary}
                    </p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-100 flex justify-end relative z-10">
                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-orange-600">
                      글 읽기 <ChevronRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
                {post.thumbnail && (
                  <div className="w-full sm:w-28 sm:h-20 rounded-lg overflow-hidden bg-slate-50 flex-shrink-0 relative z-10 border border-slate-100 shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={post.thumbnail} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-white rounded-2xl border border-dashed border-slate-200 text-slate-400 text-sm">
            아직 관련 포스트가 등록되지 않았습니다.
          </div>
        )}
      </div>

      {/* 어깨 관절 전문의 임상 해설 및 면책 고지 (고유 해설 600자+) */}
      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-5">
        <MedicalReviewBadge reviewedDate={LATEST_MEDICAL_REVIEW_DATE} />
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            어깨 통증, 굳어서 아픈 &lsquo;오십견&rsquo;과 찢어져 아픈 &lsquo;회전근개&rsquo; 구분이 먼저입니다
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            어깨는 인체에서 가장 넓은 움직임을 만들어 내는 대신 뼈의 맞물림이 얕아, 관절낭(관절 주머니)과 회전근개(4개의 심부 힘줄), 견갑골(날개뼈) 근육의 정교한 협응으로 안정성을 유지합니다.
            따라서 통증 원인에 따라 재활 전략이 정반대로 갈립니다. 관절막이 굳은 오십견(유착성 관절낭염)은 통증을 조절하며 수동 스트레칭을 꾸준히 늘려야 회복되지만, 힘줄이 찢어진 회전근개 파열에 무리한 철봉 매달리기나 강제 꺾기를 하면 손상이 더 커질 수 있습니다.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 text-xs sm:text-sm text-slate-600">
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <h3 className="font-bold text-slate-900">어깨 재활의 기본: 보상 동작 억제와 외회전 강화</h3>
            <p className="mt-1 leading-relaxed">
              팔을 올릴 때 어깨가 귀 쪽으로 으쓱 올라가는 견갑골 거상 습관은 어깨 충돌증후군과 목 통증을 악화시킵니다. 거울을 보며 날개뼈를 안정화하고 가벼운 탄력밴드로 외회전 속근육을 깨우는 것이 안전합니다. 먼저{" "}
              <Link href="/diagnosis/shoulder/" className="font-bold text-orange-600 hover:underline">
                어깨 1분 자가진단
              </Link>
              으로 의심 질환을 점검해 보세요.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <h3 className="font-bold text-slate-900">어깨 MRI 판독 및 수술 후 수동·능동 전환</h3>
            <p className="mt-1 leading-relaxed">
              회전근개 봉합술과 관절와순(방카르트) 봉합술은 초기 6주간 힘줄 보호를 위해 수동 운동만 허용하는 반면, 오십견 관절막 유리술은 수술 직후부터 적극적인 스트레칭이 필수입니다. 영문 판독문 풀이는{" "}
              <Link href="/tools/mri-decoder/" className="font-bold text-orange-600 hover:underline">
                MRI 판독지 쉬운 해석기
              </Link>
              에서, 수술별 회복 일정은{" "}
              <Link href="/tools/rehab-timeline/" className="font-bold text-orange-600 hover:underline">
                무릎·어깨 수술 후 재활 주차 계산기
              </Link>
              에서 확인하실 수 있습니다.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-amber-200/70 bg-amber-50/50 p-4 text-xs text-amber-900 leading-relaxed flex items-start gap-2.5">
          <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <p>
            <strong>의학적 면책 고지:</strong> 어깨 이야기의 모든 정보는 일반 환자 교육 자료이며, 정형외과 전문의의 대면 진찰과 초음파·MRI 검사를 대신할 수 없습니다. 야간통으로 수면이 어렵거나, 팔에 힘이 빠져 스스로 들 수 없거나, 외상 후 변형이 보이면 즉시 의료기관을 방문하세요.
          </p>
        </div>
      </section>
    </div>
  );
}
