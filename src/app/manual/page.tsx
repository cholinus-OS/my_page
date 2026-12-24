import Link from "next/link";
import { getSortedPostsData } from "@/lib/posts";
import { BookOpen, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import ManualListWithSearch from "@/components/ManualListWithSearch";
import MedicalReviewBadge from "@/components/MedicalReviewBadge";
import { LATEST_MEDICAL_REVIEW_DATE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "우리 몸 사용 설명서 - 생애주기별 관절 재활 가이드 | 바른관절 헬프센터",
  description: "스포츠 부상 예방, 일상 속 바른 자세, 생애주기별 관절 관리, 진단·치료 팩트체크까지 정형외과 전문의가 정리한 우리 몸 사용 설명서 모음입니다.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "https://cholinus-exerciseismedicine.com/manual/",
  },
};

export default function ManualPage() {
  const allPosts = getSortedPostsData();
  const manualPosts = allPosts.filter(post => {
    const cat = post.category?.replace(/"/g, "").trim();
    return cat === "사용 설명서" || (post.tags && post.tags.includes("우리몸사용설명서"));
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      {/* 상단 소개 헤더 */}
      <div className="border-b border-slate-200 pb-8 mb-12 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/10 px-4 py-1.5 text-xs font-semibold text-teal-600 border border-teal-500/20 mb-4">
          <BookOpen className="h-4 w-4" />
          The Body Manual
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
          우리 몸 사용 설명서
        </h1>
        <p className="mt-4 text-base text-slate-500 max-w-2xl mx-auto">
          스포츠 부상 예방부터 일상 속 바른 자세, 그리고 노화 방지까지. 요람에서 무덤까지 이어지는 생애주기별 자기 관리 가이드를 챕터별로 확인하세요.
        </p>
      </div>

      <ManualListWithSearch initialPosts={manualPosts} />

      {/* 우리 몸 사용 설명서 편집 원칙 및 4대 챕터 안내 (고유 해설 600자+) */}
      <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-5">
        <MedicalReviewBadge reviewedDate={LATEST_MEDICAL_REVIEW_DATE} />
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            우리 몸 사용 설명서, 4개 챕터는 어떻게 구성되나요?
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            관절과 척추 통증은 어느 날 갑자기 생기기보다 잘못된 운동 습관, 누적된 자세 불균형, 연령대별 근골격계 변화가 겹쳐 나타납니다.
            우리 몸 사용 설명서는 정형외과 전문의의 감수 아래 예방, 자세, 생애주기, 진단·치료 기준을 4개 챕터로 체계화해, 독자가 자신의 상황에 맞는 관리법을 스스로 찾도록 설계했습니다.
            모든 가이드는 목, 허리, 어깨, 팔꿈치, 손목, 고관절, 무릎, 발목 등 전신 주요 관절을 균형 있게 다루며, 집이나 사무실에서 별도 장비 없이 실천할 수 있는 구체적 자세와 반복 횟수, 피해야 할 보상 동작, 병원 내원 기준까지 함께 수록합니다.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 text-xs sm:text-sm text-slate-600">
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <h3 className="font-bold text-slate-900">Chapter 1. 스포츠 부상 예방</h3>
            <p className="mt-1 leading-relaxed">
              러닝, 웨이트, 구기 종목 등 활동적인 운동 중 흔한 인대·힘줄·연골 손상의 생체역학적 원인과 준비·보강 루틴을 다룹니다.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <h3 className="font-bold text-slate-900">Chapter 2. 일상 속 바른 자세</h3>
            <p className="mt-1 leading-relaxed">
              거북목, 라운드 숄더, 손목·손가락 과사용, 앉는 자세와 수면 환경 등 생활 습관 교정을 통해 만성 통증 재발을 줄입니다.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <h3 className="font-bold text-slate-900">Chapter 3. 생애주기별 관리</h3>
            <p className="mt-1 leading-relaxed">
              소아·청소년 성장판과 평발, 중장년 관절 퇴행, 노년기 골다공증·근감소증·낙상 예방까지 나이대별 핵심 기준을 제시합니다.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <h3 className="font-bold text-slate-900">Chapter 4. 진단·치료 팩트체크</h3>
            <p className="mt-1 leading-relaxed">
              연골주사·스테로이드 주사 비교, 연골판 수술 기준, 외래 필수 질문 등 환자가 병원 선택과 치료 결정 전에 꼭 알아야 할 의학적 팩트를 정리합니다. 내 증상이 궁금하다면{" "}
              <Link href="/diagnosis/" className="font-bold text-teal-700 hover:underline">
                부위별 1분 자가진단
              </Link>
              을 먼저 확인해 보세요.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-amber-200/70 bg-amber-50/50 p-4 text-xs text-amber-900 leading-relaxed flex items-start gap-2.5">
          <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <p>
            <strong>의학적 면책 고지:</strong> 우리 몸 사용 설명서의 모든 안내는 일반적인 예방·재활 교육 목적이며, 개인의 질환 진단이나 의학적 치료 처방을 대체하지 않습니다. 통증이 악화되거나 신경 저림·관절 부종이 동반되면 반드시 정형외과 전문의 진료를 받으시기 바랍니다.
          </p>
        </div>
      </section>
    </div>
  );
}
