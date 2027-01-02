import Link from "next/link";
import diseasesData from "@/content/diseases/data.json";
import NewsletterForm from "@/components/NewsletterForm";
import SelfDiagnosis from "@/components/SelfDiagnosis";
import BookStoreButton from "@/components/BookStoreButton";
import AdSenseScript from "@/components/AdSenseScript";
import { getSortedPostsData } from "@/lib/posts";
import { getPublishedBooks, getPrimaryStore } from "@/lib/books";
import { formatDisplayTitle } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://cholinus-exerciseismedicine.com/",
  },
};
import { 
  ChevronRight, 
  Sparkles, 
  ArrowRight,
  ExternalLink,
  Youtube,
  BookOpen,
  Play,
  CheckCircle2
} from "lucide-react";

export default function Home() {
  // 실제 마크다운 데이터베이스에서 최신 정예 글 6편 가져오기
  const allPosts = getSortedPostsData();
  const latestPosts = allPosts.slice(0, 6);
  const publishedBooks = getPublishedBooks();
  const featuredBook = publishedBooks[0];
  const featuredBookStore = featuredBook ? getPrimaryStore(featuredBook) : undefined;
  const homeGridBooks = publishedBooks.slice(0, 3);

  return (
    <div className="flex flex-col">
      <AdSenseScript />
      {/* 1. 영웅(Hero) 섹션 */}
      <section 
        className="relative overflow-hidden py-20 text-white sm:py-28 bg-cover bg-center" 
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-slate-950/45 pointer-events-none" />
        
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/10 px-4 py-1.5 text-xs font-semibold text-teal-400 border border-teal-500/20">
            <Sparkles className="h-3 w-3" />
            정형외과 전문의의 척추·관절 재활 & 바른 자세 가이드
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-5xl leading-tight">
            내 몸을 건강하게 오래 쓰는 법,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-300">우리 몸 사용 설명서</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-slate-300 sm:text-lg">
            스포츠 부상 예방부터 일상 속 바른 자세, 생애주기별 관절 관리까지 최신 임상 근거에 기반한 재활 가이드입니다.
          </p>
        </div>
      </section>

      {/* 2. 우리 몸 사용 설명서 (핵심 카테고리 안내) */}
      <section className="bg-white py-16" id="manual-categories">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              우리가 알아야 할 <span className="text-teal-600">몸의 사용법</span>
            </h2>
            <p className="mt-4 text-slate-500">
              통증 예방부터 삶의 질을 높이는 자세 교정까지, 목적에 맞는 가이드를 확인하세요.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* 카테고리 1 */}
            <Link href="/manual/#chapter-1" className="block rounded-2xl bg-slate-50 p-8 text-center border border-slate-100 hover:shadow-lg hover:border-emerald-200 transition-all duration-300 group">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 mb-6 group-hover:scale-110 transition-transform">
                <span className="text-3xl">🏃</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">스포츠 부상 예방</h3>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                안전하게 스포츠를 즐기기 위한 필수 스트레칭과 각 관절 보호 요령을 배웁니다.
              </p>
            </Link>
            {/* 카테고리 2 */}
            <Link href="/manual/#chapter-2" className="block rounded-2xl bg-slate-50 p-8 text-center border border-slate-100 hover:shadow-lg hover:border-teal-200 transition-all duration-300 group">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 mb-6 group-hover:scale-110 transition-transform">
                <span className="text-3xl">🧘</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors">일상 속 바른 자세</h3>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                거북목, 라운드숄더 등 현대인의 고질병을 해결하는 매일 5분 자세 교정 루틴.
              </p>
            </Link>
            {/* 카테고리 3 */}
            <Link href="/manual/#chapter-3" className="block rounded-2xl bg-slate-50 p-8 text-center border border-slate-100 hover:shadow-lg hover:border-rose-200 transition-all duration-300 group">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 mb-6 group-hover:scale-110 transition-transform">
                <span className="text-3xl">👨‍👩‍👧‍👦</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-rose-700 transition-colors">생애주기별 관리</h3>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                성장기 아이부터 관절염이 걱정되는 노년층까지 연령대별 노화 방지 솔루션.
              </p>
            </Link>
            {/* 카테고리 4 */}
            <Link href="/manual/#chapter-4" className="block rounded-2xl bg-slate-50 p-8 text-center border border-slate-100 hover:shadow-lg hover:border-indigo-200 transition-all duration-300 group">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 mb-6 group-hover:scale-110 transition-transform">
                <span className="text-3xl">🩺</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">진단·치료 팩트체크</h3>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                병원에서 들은 MRI 소견, 진단명, 주사·수술 기준을 전문의 시선으로 쉽게 풀어드립니다.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. 맞춤형 큐레이션 미니 퀴즈 (UI) */}
      <section className="bg-slate-900 py-12 text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-bold mb-4">나에게 맞는 &apos;사용 설명서&apos; 찾기</h2>
          <p className="text-slate-400 mb-8 text-sm">현재 당신의 고민은 무엇인가요?</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-2xl mx-auto">
            <Link 
              href="/manual/?search=Chapter 1"
              className="flex items-center justify-center px-6 py-3.5 rounded-full bg-slate-800 border border-slate-700 hover:bg-teal-600 hover:border-teal-500 transition-colors text-sm font-medium"
            >
              🏃 운동 전후 부상이 걱정돼요
            </Link>
            <Link 
              href="/manual/?search=Chapter 2"
              className="flex items-center justify-center px-6 py-3.5 rounded-full bg-slate-800 border border-slate-700 hover:bg-teal-600 hover:border-teal-500 transition-colors text-sm font-medium"
            >
              💻 굽은 등과 목을 펴고 싶어요
            </Link>
            <Link 
              href="/manual/?search=Chapter 4"
              className="flex items-center justify-center px-6 py-3.5 rounded-full bg-slate-800 border border-slate-700 hover:bg-indigo-600 hover:border-indigo-500 transition-colors text-sm font-medium"
            >
              🩺 병원에서 들은 진단·치료법이 궁금해요
            </Link>
            <Link 
              href="/tools/rehab-timeline/"
              className="flex items-center justify-center px-6 py-3.5 rounded-full bg-slate-800 border border-slate-700 hover:bg-rose-600 hover:border-rose-500 transition-colors text-sm font-medium"
            >
              📅 수술 후 몇 주차 재활인지 궁금해요
            </Link>
          </div>
        </div>
      </section>

      {/* 3-2. 센터장 저서 섹터 (사용 설명서 찾기와 관절 자가진단 사이 배치) */}
      {featuredBook && (
        <section className="bg-gradient-to-b from-amber-50/60 via-white to-white py-14 border-t border-amber-100/80" id="author-books">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-200 px-3 py-1 text-xs font-bold text-amber-900">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  {publishedBooks.length === 1
                    ? "센터장 저서 · NEW eBook"
                    : `센터장 저서 · 총 ${publishedBooks.length}권 출간`}
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  {publishedBooks.length === 1 ? (
                    <>
                      조형준 센터장이 직접 쓴 <span className="text-teal-600">재활 처방전</span>
                    </>
                  ) : (
                    <>
                      조형준 센터장이 직접 쓴 <span className="text-teal-600">관절·무릎 재활 저서</span>
                    </>
                  )}
                </h2>
              </div>
              <Link
                href="/books/"
                className="inline-flex items-center gap-1 text-sm font-bold text-teal-700 hover:text-teal-800 whitespace-nowrap"
              >
                {publishedBooks.length > 1
                  ? `전체 ${publishedBooks.length}권 서재 보기`
                  : "저서 서재 전체 보기"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {publishedBooks.length === 1 ? (
              /* 1권일 때: 안 3 (목업 세로 비율 최적화 + 추천 독자 4항목 + 5단계 운동 구성 한 줄) */
              <div className="overflow-hidden rounded-3xl border border-amber-200/80 bg-white shadow-md">
                <div className="grid md:grid-cols-12 items-stretch">
                  {/* 왼쪽 목업 이미지 (세로 비율 미세 다듬기) */}
                  <Link
                    href={`/books/${featuredBook.slug}/`}
                    className="md:col-span-5 bg-slate-100 relative overflow-hidden block group max-h-[380px] md:max-h-[470px]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={featuredBook.coverImage}
                      alt={featuredBook.coverAlt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute top-4 left-4 inline-flex items-center rounded-full bg-slate-900/80 backdrop-blur-sm px-3 py-1 text-xs font-bold text-amber-300">
                      {featuredBook.format}
                    </span>
                  </Link>

                  {/* 오른쪽 도서 핵심 안내 */}
                  <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4">
                    <div className="space-y-3.5">
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-teal-700">
                          &ldquo;{featuredBook.hookQuestion}&rdquo;
                        </p>
                        <h3 className="mt-1.5 text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                          <Link
                            href={`/books/${featuredBook.slug}/`}
                            className="hover:text-teal-700 transition"
                          >
                            {featuredBook.title}
                          </Link>
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm font-bold text-slate-600">
                          {featuredBook.subtitle} · {featuredBook.author} 지음
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {featuredBook.shortSummary}
                      </p>

                      {/* 8개 수록 부위 태그 */}
                      <div className="flex flex-wrap gap-1.5">
                        {featuredBook.bodyParts.map((part) => (
                          <span
                            key={part}
                            className="rounded-full bg-teal-50 border border-teal-200/70 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700"
                          >
                            {part}
                          </span>
                        ))}
                      </div>

                      {/* 이런 분들께 권합니다 4항목 체크리스트 */}
                      <div className="rounded-2xl bg-slate-50 border border-slate-100 p-3.5 sm:p-4">
                        <p className="text-xs font-bold text-slate-800 mb-2">
                          이런 분들께 권합니다
                        </p>
                        <ul className="grid gap-1.5 sm:grid-cols-2">
                          {featuredBook.recommendedFor.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-1.5 text-xs text-slate-600 leading-snug"
                            >
                              <CheckCircle2
                                className="h-3.5 w-3.5 text-teal-600 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* 모든 동작 5단계 통일 구성 한 줄 배지 */}
                      <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-amber-50/70 border border-amber-200/60 px-3 py-2 text-[11px] font-semibold text-slate-700">
                        <span className="font-extrabold text-amber-900 mr-1">
                          7장 5단계 통일 구성:
                        </span>
                        {featuredBook.exerciseSteps.map((step, idx) => (
                          <span key={step} className="inline-flex items-center gap-1">
                            <span>{step}</span>
                            {idx < featuredBook.exerciseSteps.length - 1 && (
                              <span className="text-amber-500" aria-hidden="true">→</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
                      {featuredBookStore && (
                        <BookStoreButton
                          url={featuredBookStore.url}
                          storeName={featuredBookStore.name}
                          formatLabel={featuredBookStore.formatLabel}
                          bookSlug={featuredBook.slug}
                          bookTitle={featuredBook.title}
                          placement="home"
                          variant="primary"
                          className="flex-1"
                        />
                      )}
                      <Link
                        href={`/books/${featuredBook.slug}/`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-5 py-3 text-sm font-bold text-slate-700 transition"
                      >
                        <span>책 소개 자세히 보기</span>
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* 2권 이상 출간 시: 대안 1 컴팩트 진열대 그리드 (최대 3권 표시 + 전체 서재 연결) */
              <div
                className={`grid gap-6 ${
                  homeGridBooks.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
                }`}
              >
                {homeGridBooks.map((book, index) => {
                  const primaryStore = getPrimaryStore(book);
                  return (
                    <article
                      key={book.slug}
                      className="flex flex-col overflow-hidden rounded-2xl border border-amber-200/80 bg-white shadow-sm hover:shadow-md transition"
                    >
                      <Link
                        href={`/books/${book.slug}/`}
                        className="aspect-[4/3] w-full overflow-hidden bg-slate-100 relative block group"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={book.coverImage}
                          alt={book.coverAlt}
                          className="h-full w-full object-cover object-[center_62%] transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-slate-900/80 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                          {index === 0 ? "NEW · " : ""}제{book.seriesNumber}권 · {book.format}
                        </span>
                      </Link>
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                            <Link
                              href={`/books/${book.slug}/`}
                              className="hover:text-teal-700 transition"
                            >
                              {book.title}
                            </Link>
                          </h3>
                          <p className="mt-1 text-xs font-semibold text-teal-700">
                            {book.subtitle}
                          </p>
                          <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                            {book.shortSummary}
                          </p>
                        </div>
                        <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                          <Link
                            href={`/books/${book.slug}/`}
                            className="inline-flex items-center gap-0.5 text-xs font-bold text-slate-700 hover:text-teal-700"
                          >
                            자세히 보기
                            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                          {primaryStore && (
                            <BookStoreButton
                              url={primaryStore.url}
                              storeName={primaryStore.name}
                              bookSlug={book.slug}
                              bookTitle={book.title}
                              placement="home"
                              variant="outline"
                              label={`${primaryStore.name} 이동`}
                              className="text-xs px-3 py-1.5"
                            />
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. 1분 스마트 자가진단 테스트 (인터랙티브 컴포넌트) */}
      <SelfDiagnosis diseases={diseasesData} />

      {/* 4-2. 무료 실전 재활·진료 도구 4종 배너 */}
      <section className="bg-slate-50 py-10 border-t border-slate-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 text-center">
            <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">
              무료 실전 재활 · 진료 도구
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
              진료 전후 바로 써먹는 맞춤 도구
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <Link
              href="/tools/mri-decoder/"
              className="group flex flex-col justify-between gap-4 rounded-3xl border border-sky-200/90 bg-gradient-to-br from-sky-50/90 via-white to-white p-6 sm:p-7 shadow-sm hover:shadow-md hover:border-sky-300 transition"
            >
              <div className="space-y-2">
                <span className="inline-flex items-center rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-800">
                  NEW · 무릎, 어깨, 척추 52개 용어
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-sky-700 transition">
                  무릎·어깨·척추 MRI 판독지 쉬운 해석기
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  어려운 영어 MRI 판독문을 복사해 붙여넣으면 정상 문맥(No tear, Intact)과 주요 소견을 구분해 쉽게 풀이하고 맞춤 재활 가이드를 연결합니다.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-sky-700">
                MRI 판독지 해석하기
                <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/tools/rehab-routine/"
              className="group flex flex-col justify-between gap-4 rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50/90 via-white to-white p-6 sm:p-7 shadow-sm hover:shadow-md hover:border-emerald-300 transition"
            >
              <div className="space-y-2">
                <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                  저서 실전 따라하기
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-emerald-700 transition">
                  통증 신호등 셀프 재활 루틴
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  책 속 관절별 재활 운동을 일러스트, 버티기 타이머, 초록·노랑·빨강 통증 신호등 자가 체크로 안전하게 따라 합니다.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700">
                재활 루틴 시작하기
                <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/tools/rehab-timeline/"
              className="group flex flex-col justify-between gap-4 rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/90 via-white to-white p-6 sm:p-7 shadow-sm hover:shadow-md hover:border-indigo-300 transition"
            >
              <div className="space-y-2">
                <span className="inline-flex items-center rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
                  무릎 5종 · 어깨 4종 전용
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-indigo-700 transition">
                  무릎·어깨 수술 후 재활 주차 계산기
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  무릎(십자인대·인공관절·연골판)과 어깨(회전근개·방카르트·유리술·인공관절) 수술 날짜를 입력하면 오늘의 경과 주차와 허용 운동·금지 동작을 자동 계산합니다.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-indigo-700">
                재활 주차 계산하기
                <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/tools/clinic-prep/"
              className="group flex flex-col justify-between gap-4 rounded-3xl border border-teal-200/80 bg-gradient-to-br from-teal-50/90 via-white to-white p-6 sm:p-7 shadow-sm hover:shadow-md hover:border-teal-300 transition"
            >
              <div className="space-y-2">
                <span className="inline-flex items-center rounded-full bg-teal-100 px-2.5 py-0.5 text-[11px] font-bold text-teal-700">
                  외래 진료 전 1분 준비
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-teal-700 transition">
                  진료실 준비 1장 요약표
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  통증 부위·강도·복용약과 전문의 권장 진료실 필수 질문 3가지를 체크해 휴대폰 화면이나 A4 1장 인쇄본으로 정리합니다.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-teal-700">
                1장 요약표 만들기
                <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. 관절별 질환 사전 바로가기 (Shortcut) */}
      <section className="bg-white py-16 border-t border-slate-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              관절별 <span className="text-teal-600">통증 사전</span>
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              통증 부위에 맞는 질환 정보를 빠르고 정확하게 찾아보세요.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
            {/* 전체보기 */}
            <Link href="/disease/" className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-lg hover:border-slate-300">
              <div className="aspect-square w-full overflow-hidden bg-slate-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/disease_all.png" alt="전체 질환 사전" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full p-4 sm:p-5 text-center">
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-teal-300 transition-colors">전체 질환 보기</h3>
                <span className="mt-1 inline-flex items-center text-[10px] sm:text-xs text-white/80 group-hover:text-white transition">바로가기 <ChevronRight className="ml-0.5 h-3 w-3" /></span>
              </div>
            </Link>

            {/* 척추 및 전신질환 */}
            <Link href="/disease/#spine" className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-lg hover:border-slate-300">
              <div className="aspect-square w-full overflow-hidden bg-slate-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/disease_spine.png" alt="척추 및 전신 질환" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full p-4 sm:p-5 text-center">
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-teal-300 transition-colors">척추 및 전신질환</h3>
                <span className="mt-1 inline-flex items-center text-[10px] sm:text-xs text-white/80 group-hover:text-white transition">바로가기 <ChevronRight className="ml-0.5 h-3 w-3" /></span>
              </div>
            </Link>

            {/* 상지 관절 */}
            <Link href="/disease/#upper" className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-lg hover:border-slate-300">
              <div className="aspect-square w-full overflow-hidden bg-slate-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/disease_upper.png" alt="상지 관절 질환" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full p-4 sm:p-5 text-center">
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-teal-300 transition-colors">상지 관절</h3>
                <span className="mt-1 inline-flex items-center text-[10px] sm:text-xs text-white/80 group-hover:text-white transition">바로가기 <ChevronRight className="ml-0.5 h-3 w-3" /></span>
              </div>
            </Link>

            {/* 하지 관절 */}
            <Link href="/disease/#lower" className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-lg hover:border-slate-300">
              <div className="aspect-square w-full overflow-hidden bg-slate-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/disease_lower.png" alt="하지 관절 질환" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full p-4 sm:p-5 text-center">
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-teal-300 transition-colors">하지 관절</h3>
                <span className="mt-1 inline-flex items-center text-[10px] sm:text-xs text-white/80 group-hover:text-white transition">바로가기 <ChevronRight className="ml-0.5 h-3 w-3" /></span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 🎯 니 숄더 이야기 홍보 배너 (관절별 통증 사전 바로 아래) */}
      <section className="bg-slate-50 py-12 border-t border-slate-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div id="knee-shoulder-banner" className="scroll-mt-28 relative mx-auto w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/knee-shoulder-banner.png" alt="니 숄더 이야기 배너" className="w-full h-auto object-cover" />
            
            {/* 무릎 이야기 버튼 */}
            <Link 
              href="/knee-story/" 
              className="absolute left-[6.5%] top-[13%] w-[32%] h-[75%] rounded-full cursor-pointer transition-all duration-300 border border-dashed border-teal-400/40 bg-teal-500/5 hover:scale-[1.03] hover:border-solid hover:border-teal-400 hover:bg-teal-500/20 hover:shadow-[0_0_30px_10px_rgba(20,184,166,0.6)] focus:outline-none flex items-center justify-center group"
              aria-label="무릎 이야기 페이지로 이동"
            >
              <span className="relative flex h-8 w-8 transition-transform duration-300 group-hover:scale-110">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-8 w-8 bg-teal-600 border border-white items-center justify-center shadow-md">
                  <span className="text-[9px] font-extrabold text-white tracking-tighter">GO</span>
                </span>
              </span>
            </Link>

            {/* 어깨 이야기 버튼 */}
            <Link 
              href="/shoulder-story/" 
              className="absolute right-[6.5%] top-[13%] w-[32%] h-[75%] rounded-full cursor-pointer transition-all duration-300 border border-dashed border-orange-400/40 bg-orange-500/5 hover:scale-[1.03] hover:border-solid hover:border-orange-400 hover:bg-orange-500/20 hover:shadow-[0_0_30px_10px_rgba(249,115,22,0.6)] focus:outline-none flex items-center justify-center group"
              aria-label="어깨 이야기 페이지로 이동"
            >
              <span className="relative flex h-8 w-8 transition-transform duration-300 group-hover:scale-110">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-8 w-8 bg-orange-600 border border-white items-center justify-center shadow-md">
                  <span className="text-[9px] font-extrabold text-white tracking-tighter">GO</span>
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. 최신 전문의 재활 브리핑 목록 섹션 */}
      <section className="bg-slate-100 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-5 mb-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                최신 전문의 재활 브리핑
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                정형외과 전문의가 최신 임상 근거와 진료실 경험을 바탕으로 정리한 관절·척추 재활 가이드
              </p>
            </div>
            <Link
              href="/blog/"
              className="inline-flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700"
            >
              전체 보기
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {latestPosts.length > 0 ? (
              latestPosts.map((blog) => (
                <article
                  key={blog.slug}
                  className="group relative flex flex-col-reverse sm:flex-row justify-between gap-4 rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:shadow-md transition duration-200"
                >
                  {/* 왼쪽 텍스트 설명 영역 */}
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span>{blog.date.replace(/-/g, ".")}</span>
                        <span>•</span>
                        <span className="text-teal-600 font-medium">{blog.category}</span>
                      </div>
                      <h3 className="mt-2 text-base font-bold text-slate-900 group-hover:text-teal-600 transition">
                        <Link href={`/blog/${blog.slug}/`} className="focus:outline-none">
                          <span className="absolute inset-0 z-0" aria-hidden="true" />
                          {formatDisplayTitle(blog.title)}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-500 line-clamp-2">
                        {blog.summary}
                      </p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-100 flex justify-end relative z-10">
                      <Link 
                        href={`/blog/${blog.slug}/`}
                        className="inline-flex items-center gap-0.5 text-xs font-semibold text-teal-600"
                      >
                        자세히 읽기 <ChevronRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>

                  {/* 오른쪽 썸네일 이미지 영역 (모바일은 상단, PC는 우측 정렬) */}
                  {blog.thumbnail && (
                    <div className="w-full sm:w-32 sm:h-24 aspect-[16/9] sm:aspect-auto rounded-xl overflow-hidden bg-slate-50 flex-shrink-0 relative z-10 border border-slate-100/60 shadow-2xs">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={blog.thumbnail}
                        alt={`${blog.title} 썸네일`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  )}
                </article>
              ))
            ) : (
              <div className="col-span-2 text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200 text-slate-500 text-sm">
                새로운 재활 소식이 곧 등록될 예정입니다!
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. 바른관절 헬프센터 공식 채널 영역 (유튜브 · 네이버 블로그) */}
      <section className="bg-slate-50 border-t border-slate-200 py-16" id="media-channels">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/10 px-3.5 py-1 text-xs font-semibold text-teal-600 border border-teal-500/20">
              <Sparkles className="h-3 w-3" />
              Official Channels
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              영상과 글로 만나는 <span className="text-teal-600">바른관절 공식 채널</span>
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              조형준 정형외과 전문의가 직접 운영하는 공식 유튜브와 네이버 블로그에서 재활 시연 영상과 칼럼을 확인하세요.
            </p>
          </div>

          {/* 2열 대칭: 공식 유튜브 채널 & 공식 네이버 블로그 전용 카드 */}
          <div className="grid gap-8 md:grid-cols-2">
            {/* 1. 공식 유튜브 채널 전용 카드 */}
            <div className="flex flex-col justify-between rounded-3xl bg-white border border-rose-100 p-6 sm:p-8 shadow-sm hover:shadow-xl hover:border-red-200 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-bl from-red-500/10 via-rose-500/5 to-transparent rounded-full pointer-events-none" />
              
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 border border-red-200/60 px-3 py-1 text-xs font-bold text-red-600">
                    <Youtube className="h-4 w-4 fill-red-600 text-red-600" />
                    Official YouTube
                  </span>
                  <span className="text-xs font-semibold text-slate-400">@cholinus-EIM</span>
                </div>

                <h3 className="mt-4 text-xl sm:text-2xl font-black text-slate-900 group-hover:text-red-600 transition-colors">
                  바른관절 헬프센터 유튜브
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  글로는 이해하기 어려웠던 부위별 관절 스트레칭과 수술·비수술 재활 운동법을 영상으로 생생하게 만나보세요.
                </p>

                {/* 시각적 유튜브 플레이어 비주얼 배너 */}
                <a
                  href="https://www.youtube.com/@cholinus-EIM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="my-5 block relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 p-6 text-white shadow-inner group/banner"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,0.3),transparent_60%)]" />
                  <div className="relative z-10 flex flex-col justify-between h-36">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium tracking-wider text-rose-300 uppercase">
                        <Sparkles className="h-3 w-3" />
                        Exercise Is Medicine
                      </span>
                      <span className="rounded bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white tracking-wider shadow-sm">
                        OFFICIAL
                      </span>
                    </div>

                    {/* 중앙 플레이 버튼 (펄스 효과) */}
                    <div className="self-center flex items-center justify-center">
                      <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-lg shadow-red-600/50 group-hover/banner:scale-110 group-hover/banner:bg-red-500 transition-all duration-300">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-40"></span>
                        <Play className="h-6 w-6 fill-white ml-0.5" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span className="font-semibold text-white tracking-wide">채널 바로가기</span>
                      <span className="text-[11px] text-red-300 font-medium">@cholinus-EIM</span>
                    </div>
                  </div>
                </a>

                <div className="flex flex-wrap gap-1.5 text-xs text-slate-500">
                  <span className="rounded-md bg-slate-100 px-2.5 py-1">#정형외과재활</span>
                  <span className="rounded-md bg-slate-100 px-2.5 py-1">#홈트레이닝</span>
                  <span className="rounded-md bg-slate-100 px-2.5 py-1">#부위별스트레칭</span>
                  <span className="rounded-md bg-slate-100 px-2.5 py-1">#바른자세</span>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="https://www.youtube.com/@cholinus-EIM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 py-3 text-sm font-bold text-white transition shadow-md shadow-red-600/20 active:scale-[0.99]"
                >
                  <Youtube className="h-4 w-4 fill-white" />
                  공식 유튜브 채널 구독하기
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* 2. 공식 운영 네이버 블로그 카드 */}
            <div className="flex flex-col justify-between rounded-3xl bg-white border border-emerald-100 p-6 sm:p-8 shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-bl from-emerald-500/10 via-teal-500/5 to-transparent rounded-full pointer-events-none" />

              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/60 px-3 py-1 text-xs font-bold text-emerald-700">
                    <BookOpen className="h-4 w-4 text-emerald-600" />
                    Official Naver Blog
                  </span>
                  <span className="text-xs font-semibold text-slate-400">cholinus</span>
                </div>

                <h3 className="mt-4 text-xl sm:text-2xl font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                  cholinus 공식 블로그
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  정형외과 전문의 조형준 원장이 직접 기록하는 관절·척추 의학 칼럼과 진료실 재활 노하우를 공유합니다.
                </p>

                <div className="my-5 w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src="/blog-banner.jpg" 
                    alt="cholinus 공식 블로그 배너 일러스트" 
                    className="w-full h-36 object-cover rounded-2xl border border-slate-200 group-hover:opacity-95 transition-opacity"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5 text-xs text-slate-500">
                  <span className="rounded-md bg-slate-100 px-2.5 py-1">#건강일지</span>
                  <span className="rounded-md bg-slate-100 px-2.5 py-1">#자세교정꿀팁</span>
                  <span className="rounded-md bg-slate-100 px-2.5 py-1">#의학칼럼</span>
                  <span className="rounded-md bg-slate-100 px-2.5 py-1">#재활노하우</span>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="https://blog.naver.com/cholinus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 py-3 text-sm font-bold text-white transition shadow-md shadow-emerald-600/20 active:scale-[0.99]"
                >
                  <BookOpen className="h-4 w-4" />
                  공식 네이버 블로그 방문하기
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 주간 뉴스레터 구독 섹션 */}
      <section className="bg-slate-900 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              가장 빠른 <span className="text-teal-400">건강 소식</span> 받아보기
            </h2>
            <p className="mt-4 text-slate-400">
              바쁜 일상 속, 단 5분 투자로 관절 건강을 지키는 비법을 매주 배달해 드립니다.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
