import Link from "next/link";
import { ChevronLeft, Info, Stethoscope, HeartPulse, Mail, UserCheck, Award, ExternalLink, PlayCircle, BookOpen } from "lucide-react";
import type { Metadata } from "next";
import {
  DOCTOR_PERSON_SCHEMA,
  LATEST_MEDICAL_REVIEW_DATE,
  NAVER_BLOG_URL,
  ORGANIZATION_PUBLISHER_SCHEMA,
  SITE_URL,
  YOUTUBE_CHANNEL_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "전문의·센터 소개 · 정형외과 재활 정보 기준 | 바른관절 헬프센터",
  description: "정형외과 전문의 조형준 원장이 대표 에디터로 검수하는 관절·척추 재활 의학 가이드 플랫폼 바른관절 헬프센터의 운영 원칙과 전문의 약력을 안내합니다.",
  alternates: {
    canonical: `${SITE_URL}/about/`,
  },
};

export default function AboutPage() {
  const medicalWebPageJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "url": `${SITE_URL}/about/`,
      "dateModified": LATEST_MEDICAL_REVIEW_DATE,
      "mainEntity": DOCTOR_PERSON_SCHEMA
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "name": "바른관절 헬프센터 소개",
      "description": "정형외과 전문의 조형준 대표가 운영 및 감수하는 안전하고 체계적인 관절 재활 운동 가이드.",
      "url": `${SITE_URL}/about/`,
      "lastReviewed": LATEST_MEDICAL_REVIEW_DATE,
      "reviewedBy": DOCTOR_PERSON_SCHEMA,
      "publisher": ORGANIZATION_PUBLISHER_SCHEMA,
      "aspect": ["Rehabilitation", "Orthopedics", "Physical Therapy"],
      "audience": {
        "@type": "MedicalAudience",
        "audienceType": "Patients seeking joint rehabilitation"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "홈", "item": `${SITE_URL}/` },
        { "@type": "ListItem", "position": 2, "name": "전문의·센터 소개", "item": `${SITE_URL}/about/` }
      ]
    }
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalWebPageJsonLd) }}
      />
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
          <Info className="h-8 w-8" />
          <span className="text-sm font-semibold tracking-wider uppercase">About Us</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 sm:text-4xl leading-tight">
          바른관절 헬프센터 소개
        </h1>
        <p className="mt-4 text-slate-500 text-sm sm:text-base leading-relaxed">
          바른관절 헬프센터는 현대인들이 일상 속에서 빈번히 겪는 척추 및 관절 통증을 올바르게 인지하고, 
          안전하고 체계적인 재활 운동을 통해 신체 기능을 스스로 회복·관리할 수 있도록 돕는 전문 의학 가이드 플랫폼입니다.
        </p>
      </div>

      {/* ✍️ 대표 에디터 & 의료진 프로필 카드 (E-E-A-T 통과를 위한 핵심 신뢰성 블록) */}
      <div className="rounded-3xl border border-teal-200/80 bg-gradient-to-br from-teal-50/60 via-white to-white p-8 shadow-sm mb-8">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-6">
          <UserCheck className="h-6 w-6 text-teal-600" />
          대표 에디터 및 감수자 소개
        </h2>
        
        <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
          {/* 원장님 공식 프로필 사진 */}
          <div className="h-28 w-24 sm:h-32 sm:w-28 shrink-0 overflow-hidden rounded-2xl border-2 border-teal-200 bg-white shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/doctor-jo-hyungjun.jpg"
              alt="조형준 정형외과 전문의 프로필 사진"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-2 justify-center md:justify-start">
              <span className="text-lg font-extrabold text-slate-800">조형준 대표 에디터</span>
              <span className="inline-flex max-w-max items-center rounded-full bg-teal-600 px-3 py-0.5 text-xs font-semibold text-white">
                정형외과 전문의 (Orthopedic Specialist)
              </span>
            </div>
            
            <div className="mt-4 grid gap-3 text-xs sm:text-sm text-slate-600 md:grid-cols-2">
              <div className="space-y-1.5">
                <p className="font-semibold text-slate-800 flex items-center gap-1.5 justify-center md:justify-start">
                  <Award className="h-4 w-4 text-teal-600 shrink-0" /> 자격 및 면허
                </p>
                <ul className="list-disc pl-5 text-slate-500 space-y-1 text-left">
                  <li><a href="https://www.mohw.go.kr" target="_blank" rel="noopener noreferrer" className="hover:text-teal-600 hover:underline">보건복지부</a> 공인 정형외과 전문의 자격 취득</li>
                  <li><a href="https://www.khu.ac.kr" target="_blank" rel="noopener noreferrer" className="hover:text-teal-600 hover:underline">경희대학교 의과대학</a> 졸업</li>
                  <li><a href="https://www.khmc.or.kr" target="_blank" rel="noopener noreferrer" className="hover:text-teal-600 hover:underline">경희의료원</a> 정형외과학 석사</li>
                  <li>경희의료원 정형외과학 박사</li>
                </ul>
              </div>
              
              <div className="space-y-1.5">
                <p className="font-semibold text-slate-800 flex items-center gap-1.5 justify-center md:justify-start">
                  <Award className="h-4 w-4 text-teal-600 shrink-0" /> 주요 소속 및 활동
                </p>
                <ul className="list-disc pl-5 text-slate-500 space-y-1 text-left">
                  <li>
                    현){" "}
                    <a
                      href="https://www.goodssen.kr/#doctors"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-teal-700 hover:underline"
                    >
                      굳쎈 정형외과 의원 원장 (의료진 공식 프로필)
                    </a>
                  </li>
                  <li>경희의료원 정형외과 레지던트 수료</li>
                  <li>경희의료원 정형외과 슬관절외과 전임의</li>
                  <li>경희대학교 의과대학 외래교수</li>
                  <li><a href="https://www.koa.or.kr" target="_blank" rel="noopener noreferrer" className="hover:text-teal-600 hover:underline">대한정형외과학회(KOA)</a> 정회원</li>
                  <li><a href="https://www.sportsmed.or.kr" target="_blank" rel="noopener noreferrer" className="hover:text-teal-600 hover:underline">대한정형외과 스포츠의학회</a> 정회원</li>
                  <li>대한슬관절학회 · 대한견주관절학회 · 대한관절경학회 · 대한고관절학회 정회원</li>
                  <li>
                    저서:{" "}
                    <Link href="/books/walking-knee-again/" className="font-semibold text-teal-700 hover:underline">
                      다시 걷는 무릎
                    </Link>
                    ,{" "}
                    <Link href="/books/real-rehab-prescription/" className="font-semibold text-teal-700 hover:underline">
                      정형외과 의사의 진짜 재활 처방전
                    </Link>{" "}
                    (교보문고 eBook)
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-teal-100 bg-white/90 p-4 text-left">
              <p className="text-xs font-bold text-slate-800 mb-2.5">
                센터장(감수자)이 직접 운영하는 공식 의학 채널
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={NAVER_BLOG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2 text-xs font-bold text-emerald-900 hover:bg-emerald-100 transition"
                >
                  <BookOpen className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                  <span>공식 네이버 블로그 (조형준 원장 의학 칼럼)</span>
                  <ExternalLink className="h-3 w-3 text-emerald-600 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/70 px-3.5 py-2 text-xs font-bold text-rose-900 hover:bg-rose-100 transition"
                >
                  <PlayCircle className="h-3.5 w-3.5 text-rose-600 shrink-0" aria-hidden="true" />
                  <span>공식 유튜브 바른관절 헬프센터 채널</span>
                  <ExternalLink className="h-3 w-3 text-rose-500 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <p className="mt-5 text-sm text-slate-500 leading-relaxed text-justify border-t border-slate-100 pt-4">
              &ldquo;관절 환자들이 극심한 손상을 겪고 수술대에 오르기 전, 일상 속에서 자신에게 맞는 올바른 재활 스트레칭과 근력 강화 동작을 인지하고 꾸준히 실천하는 것만으로도 대부분의 척추 및 관절 만성 통증을 예방할 수 있습니다. 바른관절 헬프센터의 모든 콘텐츠는 전문 학술 문헌과 대학병원 임상 재활 프로토콜에 근거하여 환자 친화적인 언어로 정제되어 작성됩니다.&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* 본문 소개 */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10 prose max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-8">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4">
            <HeartPulse className="h-5 w-5 text-teal-600" />
            핵심 가치 및 미션 (Our Mission)
          </h2>
          <p>
            많은 현대인들이 원인 불명의 요통, 목 통증, 어깨 결림, 무릎 관절염 등으로 고통받고 있으나, 
            정확한 정보의 부재로 질환을 악화시키거나 방치하는 경우가 많습니다. 본 센터는 아래의 핵심 가치를 지향합니다.
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><strong>의학적 신뢰성</strong>: 최신 정형외과 및 재활의학과 임상 가이드라인을 분석하여 올바른 상식을 제공합니다.</li>
            <li><strong>시각적 인지 우선</strong>: 질환의 발생 위치와 해부학적 비교 일러스트를 최상단에 배치하여 직관적으로 상태를 이해하도록 돕습니다.</li>
            <li><strong>안전한 재활 지침</strong>: 집에서 누구나 무리 없이 따라 할 수 있는 단계별 스트레칭 및 근력 강화 동작을 구성하여 관절 손상을 방지합니다.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4">
            <Stethoscope className="h-5 w-5 text-teal-600" />
            의학 감수 및 편집 원칙 (Editorial & Verification Policy)
          </h2>
          <p>
            바른관절 헬프센터의 모든 글과 재활 안내는 대한정형외과학회(KOA), 대한스포츠의학회, 미국정형외과학회(AAOS), 미국스포츠의학회(ACSM), PubMed 등재 임상 논문 및 대학병원 재활 프로토콜을 근거로 정형외과 전문의가 직접 검토·감수합니다.
            자가 운동 중 통증이 악화되거나 신경 증상이 동반될 때 즉시 중단하고 대면 진료를 받도록 모든 본문에 <strong>운동 중단 기준(Red Flags)과 의학적 면책 고지</strong>를 함께 표기하고 있습니다.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 not-prose">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <p className="text-xs font-bold text-teal-700">STEP 1 · 임상 근거 수집</p>
              <h3 className="mt-1 text-sm font-bold text-slate-900">1차 학술 문헌 및 학회 지침 우선</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                검증되지 않은 민간요법이나 자극적 체험담을 배제하고, 국내외 정형외과·재활의학 학회 가이드라인과 PubMed 등재 임상 연구를 기준으로 주제를 설계합니다.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <p className="text-xs font-bold text-teal-700">STEP 2 · 전문의 직접 감수</p>
              <h3 className="mt-1 text-sm font-bold text-slate-900">해부학적 정확성과 안전 기준 검증</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                조형준 정형외과 전문의가 동작의 관절 각도, 횟수, 금지 대상 질환, 응급 내원 신호(레드플래그)에 의학적 오류가 없는지 검토한 뒤 발행합니다.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <p className="text-xs font-bold text-teal-700">STEP 3 · 정기 갱신 및 오류 수정</p>
              <h3 className="mt-1 text-sm font-bold text-slate-900">최신 가이드라인 반영 및 독자 제보 처리</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                주요 질환 사전과 수술 재활 프로토콜은 정기적으로 검토일을 갱신합니다. 독자가 오탈자나 의학적 이견을 메일로 제보하면 확인 후 본문에 수정 사항을 반영합니다.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <p className="text-xs font-bold text-teal-700">STEP 4 · 광고와 편집의 분리</p>
              <h3 className="mt-1 text-sm font-bold text-slate-900">편집 독립성 및 비영리 환자 교육 원칙</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                본 사이트는 특정 의료기기·건강기능식품·특정 치료법의 유료 협찬 리뷰를 받지 않으며, 광고 게재 여부가 의학적 정보의 판단이나 권고 내용에 영향을 미치지 않습니다.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-6">
          <h2 className="text-xl font-bold text-slate-900 mb-3">
            바른관절 헬프센터 주요 무료 서비스
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
            <li><Link href="/disease/" className="font-semibold text-teal-700 hover:underline">관절별 통증 사전 (30대 주요 근골격계 질환)</Link>: 척추·상지·하지·전신 30개 질환의 해부학 일러스트, 원인, 비수술 재활법 제공</li>
            <li><Link href="/diagnosis/" className="font-semibold text-teal-700 hover:underline">부위별 1분 스마트 자가진단</Link>: 9개 신체 부위별 증상 체크리스트 및 응급 경고 기준 안내</li>
            <li><Link href="/tools/mri-decoder/" className="font-semibold text-teal-700 hover:underline">무릎·어깨·척추 MRI 판독지 쉬운 해석기</Link>: 영문 MRI 판독문의 정상 문맥과 주요 소견 52개 용어를 전문의 해설 및 진료실 질문으로 풀이</li>
            <li><Link href="/tools/rehab-routine/" className="font-semibold text-teal-700 hover:underline">관절별 통증 신호등 셀프 재활 루틴</Link>: 저서 7장 전신 9개 영역 85개 재활 동작을 일러스트, 버티기 타이머, 초록·노랑·빨강 신호등 체크로 직접 따라 하는 공식 웹 부록</li>
            <li><Link href="/tools/rehab-timeline/" className="font-semibold text-teal-700 hover:underline">무릎·어깨 수술 후 재활 주차 계산기</Link>: 수술 9종의 경과 주차별 허용·금지 동작 자동 계산</li>
            <li><Link href="/tools/clinic-prep/" className="font-semibold text-teal-700 hover:underline">진료실 준비 1장 요약표</Link>: 외래 방문 전 통증·복용약·필수 질문 3가지를 1장으로 정리</li>
            <li><Link href="/books/" className="font-semibold text-teal-700 hover:underline">센터장 저서 서재</Link>: 조형준 정형외과 전문의가 직접 집필한 출간 도서 및 교보문고 eBook 안내</li>
          </ul>
        </div>

        <div className="border-t border-slate-100 pt-6">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4">
            <Mail className="h-5 w-5 text-teal-600" />
            운영팀 문의 및 제안 (Contact Us)
          </h2>
          <p>
            콘텐츠 오류 수정 요청, 정형외과 자문 협업 제안, 광고 및 제휴 관련 문의 사항은 아래의 공식 채널을 통해 전달해 주시기 바랍니다. 
            영업일 기준 24시간 이내에 성실하게 답변해 드립니다.
          </p>
          <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-100 p-5">
            <ul className="space-y-2 text-sm text-slate-600">
              <li><strong>기관명</strong>: 바른관절 헬프센터 운영팀</li>
              <li><strong>대표 운영자</strong>: 조형준</li>
              <li><strong>공식 이메일</strong>: <a href="mailto:cholinus@naver.com" className="text-teal-600 font-semibold hover:underline">cholinus@naver.com</a></li>
              <li><strong>대표 도메인</strong>: <Link href="/" className="text-teal-600 font-semibold hover:underline">cholinus-exerciseismedicine.com</Link></li>
              <li><strong>공식 네이버 블로그</strong>: <a href={NAVER_BLOG_URL} target="_blank" rel="noopener noreferrer" className="text-teal-600 font-semibold hover:underline">blog.naver.com/cholinus</a></li>
              <li><strong>공식 유튜브 채널</strong>: <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="text-teal-600 font-semibold hover:underline">바른관절 헬프센터 (@cholinus-EIM)</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
