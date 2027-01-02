import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Chatbot from "@/components/Chatbot";
import Link from "next/link";
import Script from "next/script";
import { Noto_Sans_KR } from "next/font/google";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://cholinus-exerciseismedicine.com"),
  title: "바른관절 헬프센터 | 정형외과 전문의 척추·관절 재활 가이드",
  description: "정형외과 전문의 조형준 원장이 최신 임상 근거와 학회 지침을 바탕으로 정리하는 척추·관절 질환 사전, 부위별 자가진단 및 단계별 홈 재활 운동 가이드입니다.",
  keywords: ["허리디스크 운동", "거북목 교정", "무릎 관절염 재활", "물리치료 스트레칭", "자세 교정"],
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "바른관절 헬프센터 | 정형외과 전문의가 알려주는 척추·관절 재활 가이드",
    description: "정형외과 전문의가 최신 임상 근거와 학회 지침을 바탕으로 정리하는 척추·관절 재활 운동 가이드입니다.",
    type: "website",
    locale: "ko_KR",
    url: "https://cholinus-exerciseismedicine.com/",
    images: [
      {
        url: "https://cholinus-exerciseismedicine.com/blog-banner.jpg",
        width: 1200,
        height: 630,
        alt: "바른관절 헬프센터 | 정형외과 전문의 척추·관절 재활 가이드",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "바른관절 헬프센터 | 정형외과 전문의 척추·관절 재활 가이드",
    description: "정형외과 전문의가 최신 임상 근거와 학회 지침을 바탕으로 정리하는 척추·관절 재활 운동 가이드입니다.",
    images: ["https://cholinus-exerciseismedicine.com/blog-banner.jpg"],
  },
  alternates: {
    types: {
      "application/rss+xml": "https://cholinus-exerciseismedicine.com/rss.xml",
    },
  },
  verification: {
    other: {
      "naver-site-verification": ["99442813d39bc5e4084de2796dd65657c2226df7"],
    },
  },
  other: {
    "google-adsense-account": "ca-pub-6115967537685539",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // 구글 애널리틱스 ID 가져오기 (애드센스 스크립트는 정책·404 페이지 제외를 위해 콘텐츠 레이아웃에서만 로드)
  const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-Z0MJR1HV78";

  const websiteJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "바른관절 헬프센터",
      "url": "https://cholinus-exerciseismedicine.com/",
      "description": "우리 몸의 최적의 상태를 유지하기 위한 재활 운동에 대한 정보"
    },
    {
      "@context": "https://schema.org",
      "@type": ["Organization", "MedicalOrganization"],
      "name": "바른관절 헬프센터",
      "url": "https://cholinus-exerciseismedicine.com/",
      "logo": "https://cholinus-exerciseismedicine.com/logo.png",
      "email": "cholinus@naver.com",
      "medicalSpecialty": ["Orthopedic", "Physiotherapy"],
      "description": "정형외과 전문의 조형준 원장이 검수하는 관절 척추 재활 가이드",
      "sameAs": [
        "https://www.youtube.com/@cholinus-EIM",
        "https://blog.naver.com/cholinus",
        "https://ebook-product.kyobobook.co.kr/dig/epd/ebook/E000013913758",
        "https://ebook-product.kyobobook.co.kr/ebook/E000014037612"
      ]
    }
  ];

  return (
    <html lang="ko" className="h-full">
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="바른관절 헬프센터 RSS 피드"
          href="https://cholinus-exerciseismedicine.com/rss.xml"
        />
        {/* 구글 애널리틱스 (GA4) 스크립트 등록 */}
        {gaId && gaId !== "나중에_입력" && (
          <>
            <Script
              id="ga-script-1"
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script
              id="ga-script-2"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${gaId}');
                `,
              }}
            />
          </>
        )}
      </head>
      <body className={`flex min-h-full flex-col bg-slate-50 text-slate-900 ${notoSansKr.className}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Header />
        
        {/* 메인 콘텐츠 영역 */}
        <main className="flex-1">
          {children}
        </main>

        {/* 푸터 영역 (모바일 우측 하단 안내 도우미 버튼 가림 방지 여백 포함) */}
        <footer className="border-t border-slate-200 bg-white pt-8 pb-24 md:pb-8 print:hidden">
          <div className="mx-auto max-w-6xl px-4 text-center text-sm text-slate-500 sm:px-6 flex flex-col items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="바른관절 헬프센터 로고" className="h-10 w-10 object-contain mb-3" />
            <p className="font-semibold text-slate-700">바른관절 헬프센터</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              본 사이트에서 제공하는 정보는 교육적 및 일반 정보 제공용입니다. 전문 의료인의 진단, 진료 및 치료를 대신할 수 없습니다.<br />
              통증이나 이상 증상이 있을 경우, 반드시 가까운 정형외과나 신경외과 등 전문 의료기관을 방문하시기 바랍니다.
            </p>
            <nav aria-label="핵심 재활 도구 바로가기" className="mt-4 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 text-xs font-bold text-teal-700">
              <Link href="/diagnosis/" className="hover:text-teal-900 transition hover:underline">
                부위별 1분 자가진단
              </Link>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <Link href="/tools/rehab-routine/" className="hover:text-teal-900 transition hover:underline">
                통증 신호등 셀프 재활 루틴
              </Link>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <Link href="/tools/rehab-timeline/" className="hover:text-teal-900 transition hover:underline">
                수술 후 재활 주차 계산기
              </Link>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <Link href="/tools/mri-decoder/" className="hover:text-teal-900 transition hover:underline">
                MRI 판독지 해석기
              </Link>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <Link href="/disease/" className="hover:text-teal-900 transition hover:underline">
                관절·척추 질환 사전
              </Link>
            </nav>
            <nav aria-label="사이트 정책 및 안내 링크" className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-semibold text-slate-500">
              <Link href="/knee-story/" className="hover:text-teal-600 transition hover:underline">
                무릎 이야기
              </Link>
              <span className="text-slate-300" aria-hidden="true">|</span>
              <Link href="/shoulder-story/" className="hover:text-teal-600 transition hover:underline">
                어깨 이야기
              </Link>
              <span className="text-slate-300" aria-hidden="true">|</span>
              <Link href="/books/" className="hover:text-teal-600 transition hover:underline">
                센터장 저서
              </Link>
              <span className="text-slate-300" aria-hidden="true">|</span>
              <Link href="/about/" className="hover:text-teal-600 transition hover:underline">
                전문의 소개
              </Link>
              <span className="text-slate-300" aria-hidden="true">|</span>
              <Link href="/privacy/" className="hover:text-teal-600 transition hover:underline">
                개인정보처리방침
              </Link>
              <span className="text-slate-300" aria-hidden="true">|</span>
              <Link href="/terms/" className="hover:text-teal-600 transition hover:underline">
                이용약관
              </Link>
              <span className="text-slate-300" aria-hidden="true">|</span>
              <Link href="/disclaimer/" className="hover:text-teal-600 transition hover:underline">
                의학적 면책조항
              </Link>
              <span className="text-slate-300" aria-hidden="true">|</span>
              <Link href="/contact/" className="hover:text-teal-600 transition hover:underline">
                문의하기
              </Link>
            </nav>
            <p className="mt-4 text-xs text-slate-400">
              {`© 2026–${Math.max(2027, new Date().getFullYear())} 바른관절 헬프센터. All rights reserved.`}
            </p>
          </div>
        </footer>

        <div className="print:hidden">
          <Chatbot />
        </div>
      </body>
    </html>
  );
}
