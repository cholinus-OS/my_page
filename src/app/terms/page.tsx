import Link from "next/link";
import { ChevronLeft, FileText } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "이용약관 · 서비스 이용 기준 및 저작권 안내 | 바른관절 헬프센터",
  description: "바른관절 헬프센터 웹사이트 서비스 이용 조건, 의학 정보의 교육적 활용 범위, 저작권 기준 및 면책 사항을 안내하는 공식 이용약관 페이지입니다.",
  alternates: {
    canonical: "https://cholinus-exerciseismedicine.com/terms/",
  },
};

export default function TermsOfServicePage() {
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
          <FileText className="h-8 w-8" />
          <span className="text-sm font-semibold tracking-wider uppercase">Terms of Service</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 sm:text-4xl leading-tight">
          이용약관
        </h1>
        <p className="mt-4 text-slate-500 text-sm leading-relaxed">
          시행일자: 2026년 6월 22일 (최종 개정: 2026년 12월 11일) <br />
          바른관절 헬프센터(이하 &apos;본 사이트&apos;)를 이용해 주셔서 감사합니다. 본 약관은 본 사이트가 제공하는 모든 정보 및 서비스의 이용 조건과 규칙을 규정합니다.
        </p>
      </div>

      {/* 본문 약관 */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10 prose max-w-none text-slate-700 text-sm sm:text-base leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900 mt-6 mb-4">제 1 조 (목적)</h2>
        <p>
          본 약관은 &apos;바른관절 헬프센터&apos;가 온라인으로 제공하는 건강, 척추, 관절 및 홈트레이닝 재활 정보 서비스(이하 &apos;서비스&apos;)를 이용함에 있어, 본 사이트와 이용자 간의 기본적인 권리, 의무 및 책임 사항을 규정하는 것을 목적으로 합니다.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">제 2 조 (용어의 정의)</h2>
        <ul>
          <li><strong>이용자</strong>: 본 사이트에 접속하여 본 사이트가 제공하는 정보와 콘텐츠를 열람하고 이용하는 모든 방문자를 의미합니다.</li>
          <li><strong>콘텐츠</strong>: 본 사이트가 작성하고 배포하는 텍스트, 이미지, 자가진단 사전, 분석 자료, 동영상 가이드 등의 정보 자산을 의미합니다.</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">제 3 조 (의학적 면책 고지 및 책임 제한 - 중요)</h2>
        <p className="font-semibold text-rose-600 bg-rose-50 p-4 rounded-xl border border-rose-100">
          ⚠️ 중요: 본 사이트에서 제공하는 모든 건강 상담, 자가진단 사전, 재활 운동 추천 등의 콘텐츠는 일반적인 교육 목적 및 상식 제공을 위해 기획되었습니다. 의사의 대면 진료, 의학적 소견, 정밀 진단 및 전문적인 치료법을 절대 대신할 수 없습니다. 
        </p>
        <ul>
          <li>이용자가 본 사이트에 수록된 정보 혹은 제안된 스트레칭 및 자세 교정 동작을 무리하게 실천하다가 발생한 근육통, 부상 등의 직·간접적 신체 손해에 대해 본 사이트는 어떠한 민·형사상 법적 책임도 지지 않습니다.</li>
          <li>특정 관절 부위의 심한 통증, 부종, 마비 또는 이상 증세가 관찰되는 경우에는 자가 관리를 중단하고, 즉시 정형외과나 재활의학과 등 전문 의료기관의 전문의와 상담하여 올바른 진단과 처방을 받으셔야 합니다.</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">제 4 조 (콘텐츠 저작권 및 이용제한)</h2>
        <ul>
          <li>본 사이트가 자체적으로 생성하거나 가공하여 게시한 모든 텍스트, 이미지, UI 등의 저작권은 본 사이트에 귀속됩니다.</li>
          <li>이용자는 본 사이트의 서면 동의 없이 콘텐츠를 무단 전재, 영리 목적으로 복제, 배포, 양도, 크롤링하여 상업적으로 이용할 수 없습니다. 비상업적 목적의 공유 시에는 반드시 출처(바른관절 헬프센터 주소)를 명확히 표기해야 합니다.</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">제 5 조 (제3자 서비스 및 광고 제공)</h2>
        <ul>
          <li>본 사이트는 안정적인 무료 정보 서비스 유지를 위해 구글 애드센스(Google AdSense) 등 공인된 제3자 광고 서비스를 게재할 수 있습니다.</li>
          <li>이용자가 외부 링크나 광고를 통해 연결된 제3자 사이트를 이용하거나 거래하여 발생하는 사항은 해당 제3자 서비스의 정책을 따릅니다.</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">제 6 조 (관할 법원 및 준거법)</h2>
        <p>
          본 약관의 해석 및 이용자와의 분쟁 발생 시에는 대한민국 법령을 준거법으로 하며, 소송이 제기될 경우 민사소송법상의 관할법원을 전속적 합의 관할 법원으로 합니다.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">제 7 조 (약관의 변경 및 고지)</h2>
        <p>
          본 사이트는 관련 법령의 개정이나 서비스 운영 정책의 변경에 따라 본 약관을 수정할 수 있습니다. 약관이 변경되는 경우 시행일자 및 개정 사유를 본 페이지 상단에 명시하여 사전에 고지합니다.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">부칙</h2>
        <p>본 약관은 2026년 12월 11일부터 개정 적용됩니다.</p>
      </div>
    </div>
  );
}
