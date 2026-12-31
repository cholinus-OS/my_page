import Link from "next/link";
import diseasesData from "@/content/diseases/data.json";
import { getSortedPostsData } from "@/lib/posts";
import { ChevronRight, ArrowLeft, BookOpen, Activity, HeartPulse, Award, ShieldAlert } from "lucide-react";
import MedicalReviewBadge from "@/components/MedicalReviewBadge";
import { LATEST_MEDICAL_REVIEW_DATE, formatDisplayTitle } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "무릎 이야기 - 무릎 질환 맞춤형 재활 칼럼 | 바른관절 헬프센터 · 조형준 정형외과 전문의",
  description: "퇴행성 무릎 관절염, 반월상연골판 파열, 십자인대 재건술까지 무릎 주요 질환 정보와 정형외과 전문의의 단계별 재활 브리핑을 한데 모았습니다.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "https://cholinus-exerciseismedicine.com/knee-story/",
  },
};

export default function KneeStoryPage() {
  // 무릎 부위 질환 필터링
  const kneeDiseases = diseasesData.filter((d) => d.part === "knee");

  // 무릎 관련 블로그 포스트 필터링
  const allPosts = getSortedPostsData();
  const kneePosts = allPosts.filter(
    (post) =>
      post.tags?.some((tag) => tag.includes("무릎") || tag.includes("관절염")) ||
      post.title.includes("무릎") ||
      kneeDiseases.some((d) => post.slug.includes(d.id))
  ).slice(0, 5); // 최신 5개 포스트

  // 센터장 브리핑 in Knee 관련 포스트 필터링 (카테고리가 '브리핑'이고 무릎 키워드 포함)
  const kneeBriefings = allPosts.filter(
    (post) =>
      post.category === "브리핑" &&
      (post.tags?.some((tag) => tag.includes("무릎") || tag.includes("관절염")) ||
        post.title.includes("무릎"))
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
      <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-blue-600 to-teal-500 p-6 sm:p-8 text-white shadow-md mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3.5 py-1 text-xs font-semibold text-white">
          <HeartPulse className="h-3.5 w-3.5" />
          Knee Story
        </span>
        <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">무릎 이야기</h1>
        <p className="mt-3 max-w-2xl text-base text-blue-50/90 leading-relaxed">
          우리 몸의 충격을 흡수하고 보행을 가능하게 하는 핵심 관절, 무릎! 퇴행성 관절염부터 십자인대 파열까지 무릎 관절 관련 상세 질환과 운동 재활법을 한 곳에 모았습니다.
        </p>
      </div>

      {/* 0. 센터장 브리핑 in Knee 섹션 */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4 border-b border-slate-200 pb-3">
          <Award className="h-5 w-5 text-teal-600" />
          센터장 브리핑 in Knee
        </h2>
        {kneeBriefings.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2">
            {kneeBriefings.map((post) => (
              <article 
                key={post.slug}
                className="group relative flex flex-col justify-between rounded-2xl bg-gradient-to-br from-white to-slate-50 border border-teal-100 p-5 shadow-xs hover:shadow-md transition duration-200"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-block rounded-md bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-700">
                      공식 브리핑
                    </span>
                    <span className="text-[11px] text-slate-400">{post.date.replace(/-/g, ".")}</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-teal-600 transition">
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
                    className="inline-flex items-center gap-0.5 text-xs font-semibold text-teal-600 hover:underline"
                  >
                    브리핑 읽기 <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-teal-200 bg-teal-50/20 p-6 text-center">
            <p className="text-sm font-semibold text-teal-850">
              ✍️ 추가 센터장 전문 브리핑 발행 대기
            </p>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              센터장이 직접 작성하고 해설하는 무릎 관절 임상 정보 및 재활 칼럼이 등록될 공간입니다.<br />
              보다 깊이 있는 의료 정보가 정기적으로 업데이트됩니다.
            </p>
          </div>
        )}
      </div>

      {/* 1. 무릎 관련 질병 사전 */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4 border-b border-slate-200 pb-3">
          <Activity className="h-5 w-5 text-teal-600" />
          무릎 관절 주요 질환 사전
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {kneeDiseases.map((disease) => (
            <div key={disease.id} className="flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-5 shadow-sm hover:shadow-md transition duration-200">
              <div>
                <span className="inline-block rounded-md bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-700">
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
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 hover:underline"
                >
                  상세 증상 및 진단 가이드 <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. 최신 무릎 재활 가이드 블로그 */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4 border-b border-slate-200 pb-3">
          <BookOpen className="h-5 w-5 text-teal-600" />
          최신 무릎 재활 운동 & 건강 가이드
        </h2>
        {kneePosts.length > 0 ? (
          <div className="space-y-4">
            {kneePosts.map((post) => (
              <article 
                key={post.slug}
                className="group relative flex flex-col sm:flex-row justify-between gap-4 rounded-2xl bg-white p-5 border border-slate-200 hover:shadow-md transition duration-200"
              >
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-xs text-slate-400">{post.date.replace(/-/g, ".")}</span>
                    <h3 className="mt-2 text-base font-bold text-slate-900 group-hover:text-teal-600 transition">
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
                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-teal-600">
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

      {/* 무릎 관절 전문의 임상 해설 및 면책 고지 (고유 해설 600자+) */}
      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-5">
        <MedicalReviewBadge reviewedDate={LATEST_MEDICAL_REVIEW_DATE} />
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            무릎 통증, 연령대와 손상 구조에 따라 관리 방향이 완전히 다릅니다
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            무릎은 체중을 지탱하며 굽힘과 폄을 반복하는 복합 관절로, 뼈 끝의 관절 연골, 완충판 역할을 하는 반월상연골판, 앞뒤 흔들림을 막는 전·후방 십자인대, 그리고 앞무릎을 보호하는 슬개대퇴관절이 맞물려 작동합니다.
            20-30대 활동기에는 스포츠 중 급성 십자인대·연골판 파열과 슬개건염이 흔하고, 40-50대에는 퇴행성 반월상연골판 파열과 연골 결손이, 60대 이후에는 퇴행성 관절염과 보행 근력 저하가 주된 원인이 됩니다.
            특히 계단을 내려갈 때 앞무릎이 시큰거리는 슬개대퇴 통증과, 쪼그려 앉거나 방향을 틀 때 무릎 안쪽이 걸리는 연골판 손상은 초기 운동 처방이 다르므로 통증 위치와 유발 동작을 정확히 구분하는 것이 중요합니다.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 text-xs sm:text-sm text-slate-600">
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <h3 className="font-bold text-slate-900">비수술 재활의 핵심: 대퇴사두근과 0도 신전</h3>
            <p className="mt-1 leading-relaxed">
              무릎에 물이 차거나 통증이 오래되면 허벅지 앞쪽 근육이 빠르게 위축됩니다. 깊은 스쿼트보다 누워서 무릎을 완전히 펴고 허벅지에 힘을 주는 운동(SLR·Q-setting)과 체중 부담이 적은 평지 보행·실내 자전거가 안전합니다. 증상 감별은{" "}
              <Link href="/diagnosis/knee/" className="font-bold text-teal-700 hover:underline">
                무릎 1분 자가진단
              </Link>
              에서 시작해 보세요.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <h3 className="font-bold text-slate-900">무릎 MRI 판독 및 수술 후 단계별 재활</h3>
            <p className="mt-1 leading-relaxed">
              전방·후방 십자인대 재건술, 반월상연골판 봉합술·절제술, 무릎 인공관절 수술은 시기별 체중 부하와 보조기 고정 기준이 서로 다릅니다. 영문 결과지 풀이는{" "}
              <Link href="/tools/mri-decoder/" className="font-bold text-teal-700 hover:underline">
                MRI 판독지 쉬운 해석기
              </Link>
              에서, 수술 날짜별 허용·금지 동작은{" "}
              <Link href="/tools/rehab-timeline/" className="font-bold text-teal-700 hover:underline">
                무릎·어깨 수술 후 재활 주차 계산기
              </Link>
              에서 바로 확인하실 수 있습니다.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-amber-200/70 bg-amber-50/50 p-4 text-xs text-amber-900 leading-relaxed flex items-start gap-2.5">
          <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <p>
            <strong>의학적 면책 고지:</strong> 무릎 이야기의 모든 질환 정보와 재활 칼럼은 일반 교육 목적이며 대면 진찰과 영상 검사를 대신할 수 없습니다. 무릎이 심하게 붓고 열이 나거나, 관절이 걸려 펴지지 않거나, 외상 후 디딜 수 없다면 즉시 정형외과 진료를 받으시기 바랍니다.
          </p>
        </div>
      </section>
    </div>
  );
}
