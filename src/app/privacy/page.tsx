import Link from "next/link";
import { ChevronLeft, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "개인정보처리방침 · 쿠키 및 구독 정보 안내 | 바른관절 헬프센터",
  description: "바른관절 헬프센터의 개인정보 수집 항목, 뉴스레터 이메일 관리, Google 제3자 광고 쿠키 거부 방법 및 개인정보 보호책임자 안내 페이지입니다.",
  alternates: {
    canonical: "https://cholinus-exerciseismedicine.com/privacy/",
  },
};

export default function PrivacyPolicyPage() {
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
          <ShieldCheck className="h-8 w-8" />
          <span className="text-sm font-semibold tracking-wider uppercase">Privacy Policy</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 sm:text-4xl leading-tight">
          개인정보처리방침
        </h1>
        <p className="mt-4 text-slate-500 text-sm leading-relaxed">
          시행일자: 2026년 6월 22일 (최종 개정: 2026년 12월 28일) <br />
          바른관절 헬프센터(이하 &apos;본 사이트&apos;)는 이용자의 개인정보를 보호하고 관련 법령을 준수하기 위해 다음과 같은 개인정보처리방침을 수립·공개합니다.
        </p>
      </div>

      {/* 본문 약관 */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10 prose max-w-none text-slate-700 text-sm sm:text-base leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900 mt-6 mb-4">1. 개인정보의 수집 항목 및 방법</h2>
        <p>
          본 사이트는 방문자에게 뉴스레터 서비스를 제공하기 위해 최소한의 개인정보를 수집하고 있습니다. 
          그 외의 서비스는 회원가입 없이 개방형으로 이용하실 수 있습니다.
        </p>
        <ul>
          <li><strong>수집하는 개인정보 항목</strong>: 이메일 주소 (뉴스레터 구독 시)</li>
          <li><strong>자동 수집 항목</strong>: 접속 IP 정보, 쿠키(Cookie), 기기 정보 및 웹 브라우저 종류 (서비스 분석 및 광고 제공용)</li>
          <li><strong>수집 방법</strong>: 뉴스레터 구독 양식을 통한 자발적 입력 및 브라우저 로그 수집</li>
          <li><strong>이용자 기기 내 로컬 저장소(localStorage) 안내</strong>: 통증 신호등 셀프 재활 루틴의 세트 완료 여부, 통증 신호등 체크 기록, 연속 실천 일수는 외부 서버로 전송·수집되지 않고 이용자의 웹 브라우저 로컬 저장소에만 보관되며, 화면 내 초기화 버튼이나 브라우저 캐시 삭제로 언제든 즉시 지울 수 있습니다.</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">2. 개인정보의 수집 및 이용 목적</h2>
        <p>
          수집된 정보는 다음의 목적을 위해 활용됩니다.
        </p>
        <ul>
          <li><strong>서비스 개선 및 통계 분석</strong>: 구글 애널리틱스(Google Analytics)를 통해 이용자의 사이트 방문 통계, 머무른 시간, 유입 경로 등을 파악하여 양질의 건강 정보를 기획·보완하는 데 사용합니다.</li>
          <li><strong>맞춤형 광고 게재</strong>: 구글 애드센스(Google AdSense)를 통한 타겟팅 광고 송출 및 노출 효율 측정에 활용됩니다.</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">3. 구글 애드센스(Google AdSense) 및 쿠키 사용 고지</h2>
        <p>
          본 사이트는 신뢰할 수 있는 제3자 광고 파트너인 구글(Google)의 광고 서비스를 사용하고 있습니다. 이와 관련하여 방문자는 다음의 사항을 인지해야 합니다.
        </p>
        <ul>
          <li>구글을 포함한 제3자 제공업체는 사용자의 이전 웹사이트 방문 정보를 기반으로 광고를 게재하기 위해 쿠키를 사용합니다.</li>
          <li>구글의 <strong>DART 쿠키</strong> 사용을 통해 사용자가 본 사이트 및 인터넷상의 다른 사이트를 방문한 기록을 바탕으로 맞춤형 광고를 제공할 수 있습니다.</li>
          <li>사용자는 구글의 <a href="https://adssettings.google.com/authenticated" target="_blank" rel="noopener noreferrer" className="text-teal-600 font-semibold hover:underline">광고 설정</a> 페이지를 방문하여 맞춤설정 광고를 게재하지 않도록 차단할 수 있으며, 제3자 광고 네트워크의 맞춤형 광고는 <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-teal-600 font-semibold hover:underline">aboutads.info</a>에서 일괄 거부할 수 있습니다.</li>
          <li>기타 쿠키 비활성화는 사용하는 브라우저 설정(Chrome 설정 - 개인정보 및 보안 - 쿠키 및 기타 사이트 데이터)에서 수집을 직접 거부할 수 있습니다.</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">4. 개인정보의 보유 및 이용 기간</h2>
        <p>
          본 사이트는 이용자가 뉴스레터 구독을 유지하는 기간 동안에 한하여 이메일 주소를 보유 및 이용합니다. 
          이용자가 <strong>구독 해지를 요청하는 즉시 해당 이메일 정보는 복구 불가능한 방법으로 영구 파기</strong>됩니다. 
          제3자 서비스(구글 애드센스 및 애널리틱스)를 통해 수집된 비식별 통계 정보는 해당 서비스 운영사의 정책을 따릅니다.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">5. 의학 정보에 대한 면책 고지 (Medical Disclaimer)</h2>
        <p>
          본 사이트의 모든 건강 정보와 재활 칼럼은 정형외과 전문의가 최신 임상 근거와 학회 가이드라인을 바탕으로 작성·감수한 일반 교육 자료입니다. 이는 전문의의 대면 진단이나 처방을 대신할 수 없으며, 통증이나 신체 이상이 지속될 경우에는 반드시 정형외과 등 전문 의료기관에 내원하여 진료를 받으시기 바랍니다.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">6. 개인정보 보호 책임자 및 문의</h2>
        <p>
          본 사이트의 개인정보보호 관련 문의 및 건의사항이 있으실 경우 아래의 메일로 연락해 주시면 성실히 답변해 드리겠습니다.
        </p>
        <ul>
          <li>개인정보 보호책임자: 조형준 (바른관절 헬프센터 대표 에디터 · 정형외과 전문의)</li>
          <li>운영 부서: 바른관절 헬프센터 지원팀</li>
          <li>이메일 연락처: <a href="mailto:cholinus@naver.com" className="text-teal-600 font-semibold hover:underline">cholinus@naver.com</a></li>
        </ul>
      </div>
    </div>
  );
}
