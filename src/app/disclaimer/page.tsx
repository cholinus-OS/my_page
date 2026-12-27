import Link from "next/link";
import { ChevronLeft, AlertTriangle, Stethoscope, ShieldAlert, PhoneCall } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "의학적 면책조항 | 바른관절 헬프센터 · 조형준 정형외과 전문의",
  description: "바른관절 헬프센터에서 제공하는 척추·관절 질환 정보, 자가진단, 재활 운동 가이드의 의학적 범위와 한계, 응급 내원 기준을 안내합니다.",
  alternates: {
    canonical: "https://cholinus-exerciseismedicine.com/disclaimer/",
  },
};

export default function MedicalDisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      {/* 뒤로가기 */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-teal-600 transition"
        >
          <ChevronLeft className="h-4 w-4" />
          홈으로 돌아가기
        </Link>
      </div>

      {/* 헤더 */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10 mb-8">
        <div className="flex items-center gap-3 text-rose-600 mb-4">
          <AlertTriangle className="h-8 w-8" />
          <span className="text-sm font-semibold tracking-wider uppercase">Medical Disclaimer</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 sm:text-4xl leading-tight">
          의학적 면책조항
        </h1>
        <p className="mt-4 text-slate-500 text-sm leading-relaxed">
          시행일자: 2026년 12월 11일 (최종 개정: 2026년 12월 28일) · 감수: 조형준 정형외과 전문의<br />
          바른관절 헬프센터의 모든 글, 질환 사전, 부위별 자가진단, 재활 운동 가이드, 안내 도우미 응답을 이용하기 전에 아래 원칙과 한계를 반드시 확인하시기 바랍니다.
        </p>
      </div>

      {/* 본문 */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10 prose max-w-none text-slate-700 text-sm sm:text-base leading-relaxed">
        <div className="not-prose rounded-2xl border border-rose-200 bg-rose-50 p-5 mb-8">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-rose-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-rose-900 leading-relaxed">
              <p className="font-bold mb-1">핵심 안내: 대면 진료 및 의학적 진단 대체 불가</p>
              <p>
                본 사이트에 수록된 모든 텍스트, 도표, 이미지, 자가진단 결과, 재활 타임라인 및 안내 도우미 답변은 일반적인 의학 교육과 건강 정보 제공을 목적으로 합니다. 이는 정형외과 전문의의 대면 진찰, 영상 검사(X-ray, 초음파, MRI), 확진을 비롯한 개별 맞춤 처방을 대신할 수 없습니다.
              </p>
            </div>
          </div>
        </div>

        <h2 className="text-xl font-bold text-slate-900 mt-6 mb-4">1. 정보의 성격과 적용 범위</h2>
        <p>
          바른관절 헬프센터는 정형외과 전문의 조형준 원장이 대한정형외과학회, 미국정형외과학회(AAOS), 미국스포츠의학회(ACSM) 등 공인된 학술 문헌과 임상 경험을 토대로 집필·감수하는 근골격계 교육 플랫폼입니다. 같은 진단명이라도 환자의 연령, 기저 질환, 골밀도, 파열 크기, 수술 방식과 봉합 장력에 따라 허용되는 관절 가동 범위와 체중 부하 시점이 크게 달라집니다.
        </p>
        <p>
          특히 수술 후 재활 시기(보조기 착용 기간, 목발 해제 시점, 스포츠 복귀 기준 등)는 반드시 집도의가 수술 중 직접 확인한 조직 상태와 개별 프로토콜을 최우선으로 따라야 합니다.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">2. 부위별 자가진단, 셀프 재활 루틴 및 안내 도우미의 한계</h2>
        <ul>
          <li><strong>부위별 1분 자가진단</strong>: 통증 위치와 양상을 정리해 진료 전 의심 질환군을 이해하도록 돕는 참고 도구입니다. 결과 화면에 표시되는 질환명은 확진이 아니며, 유사 증상을 보이는 다른 내과적·신경과적·류마티스 질환을 배제하지 않습니다.</li>
          <li><strong>관절별 통증 신호등 셀프 재활 루틴</strong>: 정형외과 전문의 저서를 바탕으로 제작한 일반 운동 실습 가이드입니다. 초록·노랑·빨강 통증 신호등 자가 체크는 운동 강도 조절을 돕는 참고 기준일 뿐 의학적 진단을 대신하지 않으며, 빨간불 증상이 나타나면 즉시 중단하고 진료를 받으셔야 합니다.</li>
          <li><strong>사이트 안내 도우미(챗봇)</strong>: 사이트 내 메뉴와 자주 묻는 질문을 연결하는 안내 기능으로, 개별 환자의 증상을 진단하거나 약물·주사·수술 여부를 처방하지 않습니다.</li>
          <li><strong>재활 타임라인 및 진료 준비 도구</strong>: 일반적인 임상 평균치를 참고할 수 있도록 구성된 보조 도구이며, 개인별 회복 속도에 따라 주치의 판단으로 조정되어야 합니다.</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">3. 운동 즉시 중단 및 병원 내원 기준 (Red Flags)</h2>
        <p>
          사이트에 소개된 스트레칭이나 근력 운동을 따라 하는 도중 아래 경고 증상 중 하나라도 나타나면 즉시 동작을 중단하고 가까운 정형외과, 신경외과, 재활의학과 또는 응급실 진료를 받으셔야 합니다.
        </p>
        <ul>
          <li>운동 중 또는 직후 날카롭게 찌르는 통증(VAS 4점 이상)이 생기거나 다음 날까지 붓기와 열감이 가라앉지 않는 경우</li>
          <li>팔, 다리, 손가락, 발가락의 감각 저하, 저림 악화, 발목이나 손목에 힘이 빠지는 마비 증상이 동반되는 경우</li>
          <li>외상(낙상, 충돌, 비틀림) 직후 관절이 심하게 붓거나 체중을 전혀 실을 수 없고, 뚝 하는 파열음이 들린 경우</li>
          <li>수술 부위 발적, 고름, 심한 박동성 통증, 38도 이상의 발열 등 감염 의심 소견이 나타나는 경우</li>
          <li>허리 통증과 함께 대소변 조절 장애, 회음부 감각 이상(마미증후군 의심)이 발생하는 응급 상황</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">4. 법적 책임의 한계</h2>
        <p>
          본 사이트는 의학적 근거에 기반해 정확하고 최신의 정보를 유지하고자 정기적으로 콘텐츠를 점검하고 검수일을 표기합니다. 그러나 의학 지식은 새로운 연구에 따라 지속적으로 발전하므로 모든 정보의 완전성이나 개별 환자에 대한 특정 치료 결과를 보증하지 않습니다. 이용자가 전문의 상담 없이 본 사이트의 정보만으로 자가 진단·자가 치료를 진행하거나 무리한 운동을 시행해 발생한 신체적 손상 및 직·간접적 손해에 대해 본 사이트는 법적 책임을 부담하지 않습니다.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">5. 외부 링크 및 제3자 정보</h2>
        <p>
          본 사이트는 독자의 이해를 돕기 위해 PubMed 학술 논문, 학회 공식 가이드라인, 유튜브 시연 영상 및 관련 도서 안내 링크를 포함할 수 있습니다. 외부 사이트의 정책이나 내용 변경에 대해서는 해당 운영 기관의 기준이 적용됩니다.
        </p>

        <div className="not-prose mt-10 grid gap-4 sm:grid-cols-2">
          <Link
            href="/about/"
            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 hover:border-teal-300 hover:bg-teal-50/40 transition"
          >
            <Stethoscope className="h-5 w-5 text-teal-600 flex-shrink-0" />
            <div>
              <p className="text-sm font-bold text-slate-900">감수 전문의 프로필 확인</p>
              <p className="text-xs text-slate-500">조형준 정형외과 전문의 약력 및 학회 활동</p>
            </div>
          </Link>
          <Link
            href="/contact/"
            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 hover:border-teal-300 hover:bg-teal-50/40 transition"
          >
            <PhoneCall className="h-5 w-5 text-teal-600 flex-shrink-0" />
            <div>
              <p className="text-sm font-bold text-slate-900">콘텐츠 오류 신고 및 문의</p>
              <p className="text-xs text-slate-500">공식 이메일 및 운영팀 문의 안내</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
