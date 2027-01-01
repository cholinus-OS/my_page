import Link from "next/link";
import { getSortedPostsData } from "@/lib/posts";
import { BookOpen, ShieldAlert } from "lucide-react";
import BlogListWithSearch from "@/components/BlogListWithSearch";
import MedicalReviewBadge from "@/components/MedicalReviewBadge";
import {
  DOCTOR_PERSON_SCHEMA,
  LATEST_MEDICAL_REVIEW_DATE,
  ORGANIZATION_PUBLISHER_SCHEMA,
  SITE_URL,
} from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "자가 재활 블로그 · 전문의 브리핑과 논문 해설 | 바른관절 헬프센터",
  description: "정형외과 전문의가 최신 임상 근거와 학회 지침을 바탕으로 정리하는 척추·관절 재활 운동, 수술 후 회복 로드맵 및 통증 관리 브리핑 모음입니다.",
  alternates: {
    canonical: `${SITE_URL}/blog/`,
  },
};

export default function BlogListPage() {
  const posts = getSortedPostsData();
  const pageUrl = `${SITE_URL}/blog/`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "자가 재활 블로그 | 바른관절 헬프센터",
      url: pageUrl,
      description:
        "정형외과 전문의가 최신 임상 근거와 학회 지침을 바탕으로 정리하는 척추·관절 재활 운동, 수술 후 회복 로드맵 및 통증 관리 브리핑 모음입니다.",
      author: DOCTOR_PERSON_SCHEMA,
      publisher: ORGANIZATION_PUBLISHER_SCHEMA,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "자가 재활 블로그", item: pageUrl },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* 상단 소개 헤더 */}
      <div className="border-b border-slate-200 pb-6 mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
          <BookOpen className="h-8 w-8 text-teal-600" />
          자가 재활 블로그
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          척추 및 관절 건강을 위해 업데이트되는 안전한 재활 및 건강 상식 리스트입니다.
        </p>
      </div>

      {/* 시각적 퀄리티를 높이는 히어로 배너 (애드센스 승인 전 빈 공간 방지) */}
      <div className="mb-8 w-full overflow-hidden rounded-3xl border border-slate-200/60 shadow-sm relative group">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src="/images/blog_hero_banner.png" 
          alt="바른관절 헬프센터 재활 블로그 배너" 
          className="w-full h-auto object-cover object-center max-h-[300px] transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-6 sm:p-8">
          <p className="text-white/90 text-sm sm:text-base font-medium max-w-lg leading-relaxed">
            전문적인 의학 지식을 바탕으로 통증 없는 건강한 일상을 디자인합니다.
          </p>
        </div>
      </div>

      {/* 💰 구글 애드센스 상단 광고 (승인 전 빈 공간 이슈로 임시 비활성화) */}
      {/* <AdSense slot="5556667770" /> */}

      {/* 검색 기능이 추가된 포스트 리스트 */}
      <BlogListWithSearch initialPosts={posts} />

      {/* 전문의 의학 감수 및 재활 블로그 활용 가이드 (고유 해설 600자+) */}
      <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-5">
        <MedicalReviewBadge reviewedDate={LATEST_MEDICAL_REVIEW_DATE} />
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            자가 재활 블로그 읽는 순서와 안전한 홈트레이닝 3원칙
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            바른관절 헬프센터 자가 재활 블로그는 정형외과 전문의가 외래 진료와 수술 후 재활 과정에서 환자들이 가장 자주 혼동하는 주제를 선별해 정리하는 전문 의학 칼럼 아카이브입니다.
            단순히 동작 이름만 나열하지 않고, 해부학적 원인, 수술 방식별 허용 시점, 흔한 보상 동작, 운동 중단 기준을 근거 논문과 함께 제시합니다.
            특히 통증이 있다고 무작정 쉬거나 반대로 아픈 관절을 억지로 꺾는 극단적인 관리로 인해 회복이 지연되는 사례를 줄이기 위해, 모든 칼럼을 급성기, 회복기, 일상 복귀기 단계로 구분해 실질적인 자가 관리 기준을 안내합니다.
          </p>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            글을 읽을 때는 먼저 상단 핵심 요약에서 자신의 증상이나 수술 주차가 해당 글의 적용 대상인지 확인하고, 운동 도중 통증 척도(VAS)가 3점을 넘거나 다음 날 아침 관절 붓기·열감이 남으면 즉시 강도를 한 단계 낮추는 원칙을 지켜야 합니다.
            특정 질환의 해부학적 배경을 먼저 파악하고 싶다면{" "}
            <Link href="/disease/" className="font-bold text-teal-700 hover:underline">
              30종 근골격계 질환 사전
            </Link>
            에서 원인 조직을 확인한 뒤 관련 재활 칼럼을 이어서 읽는 순서가 가장 효과적입니다.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 text-xs sm:text-sm text-slate-600">
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <h3 className="font-bold text-slate-900">1. 센터장 브리핑</h3>
            <p className="mt-1 leading-relaxed">
              무릎·어깨 수술 단계별 재활, 최신 정형외과 임상 논문 해설, 진료실에서 자주 묻는 주사·검사 쟁점을 깊이 있게 다룹니다.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <h3 className="font-bold text-slate-900">2. 우리 몸 사용 설명서</h3>
            <p className="mt-1 leading-relaxed">
              스포츠 부상 예방, 직장인·학생 바른 자세, 성장기·노년기 생애주기별 관절 관리법을 매주 체계적으로 정리합니다.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <h3 className="font-bold text-slate-900">3. 실전 도구 연계</h3>
            <p className="mt-1 leading-relaxed">
              영문 MRI 결과지 풀이는{" "}
              <Link href="/tools/mri-decoder/" className="font-bold text-teal-700 hover:underline">
                MRI 판독지 쉬운 해석기
              </Link>
              에서, 수술 날짜별 회복 단계는{" "}
              <Link href="/tools/rehab-timeline/" className="font-bold text-teal-700 hover:underline">
                재활 주차 계산기
              </Link>
              에서, 외래 질문 정리는{" "}
              <Link href="/tools/clinic-prep/" className="font-bold text-teal-700 hover:underline">
                진료실 준비 1장 요약표
              </Link>
              에서 함께 활용하실 수 있습니다.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-amber-200/70 bg-amber-50/50 p-4 text-xs text-amber-900 leading-relaxed flex items-start gap-2.5">
          <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <p>
            <strong>의학적 면책 고지:</strong> 본 블로그의 모든 칼럼은 일반 건강 교육 및 재활 참고 자료이며, 정형외과 전문의의 대면 진찰·영상 검사·처방을 대신할 수 없습니다. 운동 중 날카로운 통증·부종·신경 저림이 발생하면 즉시 중단하고 의료기관을 방문하세요.
          </p>
        </div>
      </section>
    </div>
  );
}
