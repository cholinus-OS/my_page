import Link from "next/link";
import { ChevronLeft, Mail, Clock, MessageSquare, ShieldCheck, ExternalLink, AlertCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "문의하기 · 콘텐츠 제보 및 오탈자 안내 | 바른관절 헬프센터",
  description: "바른관절 헬프센터 콘텐츠 정확성·오류 제보, 주간 뉴스레터 구독 및 해지, 저작권·출판·강연 협업을 위한 공식 이메일 연락처 안내 페이지입니다.",
  alternates: {
    canonical: "https://cholinus-exerciseismedicine.com/contact/",
  },
};

export default function ContactPage() {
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
        <div className="flex items-center gap-3 text-teal-600 mb-4">
          <Mail className="h-8 w-8" />
          <span className="text-sm font-semibold tracking-wider uppercase">Contact</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 sm:text-4xl leading-tight">
          문의하기
        </h1>
        <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          바른관절 헬프센터는 정형외과 전문의 조형준 원장이 운영하는 척추·관절 재활 교육 플랫폼입니다. 콘텐츠 수정 제안, 학술 출처 확인, 뉴스레터 구독 관리, 강연·출판 및 협업 문의는 아래 공식 이메일로 연락해 주시기 바랍니다.
        </p>
      </div>

      {/* 핵심 연락처 카드 */}
      <div className="grid gap-6 sm:grid-cols-2 mb-8">
        <div className="rounded-3xl border border-teal-200 bg-teal-50/50 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-teal-700 font-bold mb-3">
            <Mail className="h-5 w-5" />
            <span>공식 이메일 문의</span>
          </div>
          <a
            href="mailto:cholinus@naver.com"
            className="text-xl sm:text-2xl font-black text-teal-800 hover:underline break-all"
          >
            cholinus@naver.com
          </a>
          <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
            이메일 제목에 [콘텐츠 문의], [뉴스레터], [협업 제안] 중 해당하는 말머리를 적어 보내주시면 더 신속하게 확인해 답변드립니다.
          </p>
          <div className="mt-5">
            <a
              href="mailto:cholinus@naver.com?subject=%5B%EB%B0%94%EB%A5%B8%EA%B4%80%EC%A0%88%20%ED%97%AC%ED%94%84%EC%84%BC%ED%84%B0%20%EB%AC%B8%EC%9D%98%5D%20"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 transition"
            >
              <Mail className="h-4 w-4" />
              이메일 앱으로 바로 문의하기
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-slate-800 font-bold mb-3">
            <Clock className="h-5 w-5 text-teal-600" />
            <span>운영 및 회신 안내</span>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
            <li><strong>운영 책임자</strong>: 조형준 (정형외과 전문의 · 의학박사)</li>
            <li><strong>안내 기준일</strong>: 2026년 12월 11일</li>
            <li><strong>회신 기준</strong>: 영업일 기준 2-3일 이내 순차 답변</li>
            <li><strong>공식 채널</strong>:{" "}
              <a
                href="https://www.youtube.com/@cholinus-EIM"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 hover:underline inline-flex items-center gap-0.5"
              >
                유튜브 @cholinus-EIM
                <ExternalLink className="h-3 w-3" />
              </a>
              {" · "}
              <a
                href="https://blog.naver.com/cholinus"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 hover:underline inline-flex items-center gap-0.5"
              >
                네이버 블로그
                <ExternalLink className="h-3 w-3" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* 문의 가능 항목 및 주의 사항 */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10 space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 mb-3">
            <MessageSquare className="h-5 w-5 text-teal-600" />
            접수 가능한 문의 유형
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>콘텐츠 정확성 및 오류 제보</strong>: 오탈자, 깨진 링크, 학술 근거 보완 요청, 이미지 표시 오류 등 사이트 품질 개선을 위한 제보</li>
            <li><strong>주간 뉴스레터 구독 및 해지</strong>: 이메일 수신 오류, 주소 변경, 즉시 구독 해지 및 이메일 삭제 요청</li>
            <li><strong>주제 제안</strong>: 우리 몸 사용 설명서 또는 센터장 브리핑에서 다루었으면 하는 관절·척추 재활 주제 제안</li>
            <li><strong>저작권, 출판, 강연 및 기관 협업</strong>: 콘텐츠 인용 허가, 전자책·도서 관련 문의, 의학 교육 강연 및 협업 제안</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-700 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-amber-900 leading-relaxed">
              <p className="font-bold mb-1">개별 환자 진료·영상 판독 문의는 이메일로 답변드릴 수 없습니다</p>
              <p>
                현행 의료법 및 환자 안전 원칙상, 이메일을 통한 개인 MRI·X-ray 판독, 질환 확진, 약물·주사·수술 여부 결정 등 개별 의료 상담은 진행하지 않습니다. 통증이나 감각 저하가 지속될 경우 반드시 가까운 정형외과 전문의의 대면 진료를 받으시기 바랍니다.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-4 text-xs font-semibold text-slate-500">
          <Link href="/about/" className="inline-flex items-center gap-1 hover:text-teal-600 hover:underline">
            <ShieldCheck className="h-3.5 w-3.5" />
            운영자·전문의 소개
          </Link>
          <Link href="/disclaimer/" className="hover:text-teal-600 hover:underline">
            의학적 면책조항 보기
          </Link>
          <Link href="/privacy/" className="hover:text-teal-600 hover:underline">
            개인정보처리방침 보기
          </Link>
        </div>
      </div>
    </div>
  );
}
