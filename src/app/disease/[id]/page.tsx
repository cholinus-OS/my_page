import Link from "next/link";
import { notFound } from "next/navigation";
import diseasesData from "@/content/diseases/data.json";
// import AdSense from "@/components/AdSense";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CheckCircle2, 
  ShieldAlert, 
  Activity,
  ChevronRight,
  BookOpen,
  PlayCircle
} from "lucide-react";
import type { Metadata } from "next";
import MedicalReferences from "@/components/MedicalReferences";
import MedicalReviewBadge from "@/components/MedicalReviewBadge";
import { getSortedPostsData } from "@/lib/posts";
import { getRoutineLinkForBodyPart } from "@/data/rehab-routines";
import { DOCTOR_PERSON_SCHEMA, LATEST_MEDICAL_REVIEW_DATE, ORGANIZATION_PUBLISHER_SCHEMA, YOUTUBE_CHANNEL_URL, formatDisplayTitle, formatSeoDescription, formatSeoTitle } from "@/lib/seo";

interface PageProps {
  params: Promise<{ id: string }>;
}

// Next.js 정적 빌드를 돕는 함수
export async function generateStaticParams() {
  return diseasesData.map((d) => ({
    id: d.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const disease = diseasesData.find((d) => d.id === id);
  if (!disease) {
    return {
      title: "질환 정보 없음 | 바른관절 헬프센터",
    };
  }
  return {
    title: formatSeoTitle(`${disease.name} 증상·원인 및 재활 자가진단`),
    description: formatSeoDescription(disease.summary, `${disease.name} 증상·재활`),
    alternates: {
      canonical: `https://cholinus-exerciseismedicine.com/disease/${id}/`,
    },
  };
}

export default async function DiseasePage({ params }: PageProps) {
  const { id } = await params;

  // 데이터 찾기
  const disease = diseasesData.find((d) => d.id === id);

  if (!disease) {
    notFound();
  }

  const allPosts = getSortedPostsData();
  const matchTokens = [
    disease.name,
    disease.partName,
    ...(disease.keyword ? disease.keyword.split(/[\s,·]+/) : []),
  ]
    .map((t) => t.trim().toLowerCase())
    .filter((t) => t.length >= 2);

  const relatedPosts = allPosts
    .filter((post) => {
      const hay = `${post.title} ${post.summary} ${(post.tags || []).join(" ")}`.toLowerCase();
      return matchTokens.some((tok) => hay.includes(tok));
    })
    .slice(0, 3);

  const finalRelatedPosts = relatedPosts.length > 0 ? relatedPosts : allPosts.slice(0, 3);
  const routineLink = getRoutineLinkForBodyPart(disease.part);
  const ytDisease = disease as typeof disease & {
    youtubeId?: string;
    youtubeTitle?: string;
    youtubeChapters?: { time: string; seconds: number; label: string }[];
  };
  const siblingDiseases = diseasesData.filter((d) => d.part === disease.part && d.id !== disease.id);
  const crossDiseases = siblingDiseases.length > 0 ? siblingDiseases : diseasesData.filter((d) => d.id !== disease.id).slice(0, 3);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      {/* 🧭 시각적 브레드크럼(Breadcrumb) 내비게이션 (구조적 SEO 강화) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "MedicalWebPage",
              "url": `https://cholinus-exerciseismedicine.com/disease/${id}/`,
              "headline": `${disease.name} 정보 및 자가진단`,
              "description": disease.summary,
              "specialty": "Orthopedic",
              "about": {
                "@type": "MedicalCondition",
                "name": disease.name
              },
              "lastReviewed": LATEST_MEDICAL_REVIEW_DATE,
              "aspect": ["Diagnosis", "Symptoms"],
              "citation": [
                "https://health.kdca.go.kr",
                "https://pubmed.ncbi.nlm.nih.gov",
                "https://www.koa.or.kr"
              ],
              "audience": {
                "@type": "MedicalAudience",
                "audienceType": "Patients"
              },
              "author": DOCTOR_PERSON_SCHEMA,
              "reviewedBy": DOCTOR_PERSON_SCHEMA,
              "publisher": ORGANIZATION_PUBLISHER_SCHEMA
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "홈", "item": "https://cholinus-exerciseismedicine.com/" },
                { "@type": "ListItem", "position": 2, "name": "질환 사전", "item": "https://cholinus-exerciseismedicine.com/disease/" },
                { "@type": "ListItem", "position": 3, "name": disease.name, "item": `https://cholinus-exerciseismedicine.com/disease/${id}/` }
              ]
            }
          ])
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center space-x-2 text-xs sm:text-sm font-medium text-slate-500">
          <li>
            <Link href="/" className="hover:text-teal-600 transition">홈</Link>
          </li>
          <li>
            <ChevronRight className="h-4 w-4 text-slate-400" />
          </li>
          <li>
            <Link href="/disease/" className="hover:text-teal-600 transition">질환 사전</Link>
          </li>
          <li>
            <ChevronRight className="h-4 w-4 text-slate-400" />
          </li>
          <li>
            <span className="text-slate-700 font-semibold">{disease.name}</span>
          </li>
        </ol>
      </nav>

      {/* 2. 질환 기본 정보 헤더 */}
      <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
            {disease.mainCategoryName} · {disease.partName} 관절
          </span>
          <span className="flex items-center gap-1 rounded-md bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
            <Activity className="h-3 w-3" /> 정밀 자가 진단
          </span>
        </div>
        <h1 className="mt-4 text-2xl font-black text-slate-900 sm:text-3xl">
          {disease.name}
        </h1>
        
        {/* 전문의 의학 검수 및 운동 중단 레드플래그 기준 (E-E-A-T 공통 블록) */}
        <div className="mt-5">
          <MedicalReviewBadge reviewedDate={LATEST_MEDICAL_REVIEW_DATE} showRedFlags />
        </div>

        {disease.id === "sarcopenia" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/sarcopenia-detail.jpg" 
              alt="근감소증과 건강한 근육 비교 일러스트" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "osteoporosis" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/osteoporosis-detail.png" 
              alt="골다공증 손 뼈의 변화 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "rheumatoid-arthritis" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/rheumatoid-arthritis-detail.jpg" 
              alt="류마티스 관절염 주요 병리 메커니즘 및 진행 단계 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "gout" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/gout-detail.jpg" 
              alt="통풍 발 관절의 병리학적 변화와 발병 과정 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "turtle-neck" && (
          <div className="mt-6 flex flex-col sm:flex-row gap-4 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/straight-neck-detail.jpg" 
              alt="일자목 정렬 해부도" 
              className="w-full sm:w-1/2 h-auto rounded-2xl border border-slate-200 object-cover"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/turtle-neck-detail.jpg" 
              alt="거북목 증후군 해부도" 
              className="w-full sm:w-1/2 h-auto rounded-2xl border border-slate-200 object-cover"
            />
          </div>
        )}
        {disease.id === "cervical-herniation" && (
          <div className="mt-6 flex flex-col sm:flex-row gap-4 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/cervical-radiculopathy.jpg" 
              alt="경추 신경근병증 해부도" 
              className="w-full sm:w-1/2 h-auto rounded-2xl border border-slate-200 object-cover"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/cervical-herniation-detail.jpg" 
              alt="경추 디스크 탈출증 해부도" 
              className="w-full sm:w-1/2 h-auto rounded-2xl border border-slate-200 object-cover"
            />
          </div>
        )}
        {disease.id === "lumbar-herniation" && (
          <div className="mt-6 flex flex-col sm:flex-row gap-4 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/lumbar-herniation.jpg" 
              alt="디스크 팽윤 해부도" 
              className="w-full sm:w-1/2 h-auto rounded-2xl border border-slate-200 object-cover"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/lumbar-herniation-detail.jpg" 
              alt="요추 디스크 탈출증 해부도" 
              className="w-full sm:w-1/2 h-auto rounded-2xl border border-slate-200 object-cover"
            />
          </div>
        )}
        {disease.id === "opll" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/opll.jpg" 
              alt="후방인대골화증 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "spondylolisthesis" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/spondylolisthesis.jpg" 
              alt="척추전방전위증 및 척추분리증 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "spinal-stenosis" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/spinal-stenosis.jpg" 
              alt="척추간 협착증 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {/* 특정 질환 설명 하단에 해부학 일러스트 그림 삽입 */}
        {disease.id === "rotator-cuff-tear" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/rotator-cuff-tear.jpg" 
              alt="회전근개 파열 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "rotator-cuff-tendinitis" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/rotator-cuff-tendinitis.jpg" 
              alt="회전근개 건염 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "frozen-shoulder" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/frozen-shoulder.jpg" 
              alt="유착성 관절낭염 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "slap-tear" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/slap-tear.jpg" 
              alt="상관절와순 파열 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "shoulder-instability" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/shoulder-instability.jpg" 
              alt="다발성 어깨 불안정증 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "tennis-elbow" && (
          <div className="mt-6 flex flex-col sm:flex-row gap-4 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/tennis-elbow-detail.jpg" 
              alt="외측 상과염 (테니스 엘보) 해부도" 
              className="w-full sm:w-1/2 h-auto rounded-2xl border border-slate-200 object-cover"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/golf-elbow-detail.jpg" 
              alt="내측 상과염 (골프 엘보) 해부도" 
              className="w-full sm:w-1/2 h-auto rounded-2xl border border-slate-200 object-cover"
            />
          </div>
        )}
        {disease.id === "cubital-tunnel" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/cubital-tunnel.jpg" 
              alt="팔꿈치 터널 증후군 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "golf-elbow" && (
          <div className="mt-6 flex flex-col sm:flex-row gap-4 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/golf-elbow-detail.jpg" 
              alt="내측 상과염 (골프 엘보) 해부도" 
              className="w-full sm:w-1/2 h-auto rounded-2xl border border-slate-200 object-cover"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/tennis-elbow-detail.jpg" 
              alt="외측 상과염 (테니스 엘보) 해부도" 
              className="w-full sm:w-1/2 h-auto rounded-2xl border border-slate-200 object-cover"
            />
          </div>
        )}
        {disease.id === "carpal-tunnel" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/carpal-tunnel.jpg" 
              alt="손목 터널 증후군 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "trigger-finger" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/trigger-finger.jpg" 
              alt="방아쇠 손가락 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "hip-impingement" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/hip-impingement.jpg" 
              alt="고관절 충돌 증후군 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "avn-hip" && (
          <div className="mt-6 flex flex-col sm:flex-row gap-4 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/avn-hip-detail.jpg" 
              alt="대퇴골두 무혈성 괴사 혈액 공급 해부도" 
              className="w-full sm:w-1/2 h-auto rounded-2xl border border-slate-200 object-cover"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/avn-hip-arthritis.jpg" 
              alt="고관절 관절염 해부도" 
              className="w-full sm:w-1/2 h-auto rounded-2xl border border-slate-200 object-cover"
            />
          </div>
        )}
        {disease.id === "knee-arthritis" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/knee-arthritis.jpg" 
              alt="퇴행성 슬관절염 진행 단계 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "cartilage-defect" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/cartilage-defect.png" 
              alt="무릎 연골 결손 진행 단계 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "acl-tear" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/acl-tear.jpg" 
              alt="전방십자인대 파열 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "pcl-tear" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/pcl-tear.jpg" 
              alt="후방십자인대 파열 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "meniscus-tear" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/meniscus-tear.jpg" 
              alt="반월상 연골판 파열 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "ankle-sprain" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/ankle-sprain.jpg" 
              alt="발목 염좌 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "ankle-instability" && (
          <div className="mt-6 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/ankle-instability.png" 
              alt="만성 발목 불안정증 해부도" 
              className="w-full h-auto rounded-2xl border border-slate-200"
            />
          </div>
        )}
        {disease.id === "hallux-valgus" && (
          <div className="mt-6 flex flex-col sm:flex-row gap-4 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/hallux-valgus-left-v2.jpg" 
              alt="무지외반증1" 
              className="w-full sm:w-1/2 h-auto rounded-2xl border border-slate-200 object-cover"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/hallux-valgus-right-v2.jpg" 
              alt="무지외반증2" 
              className="w-full sm:w-1/2 h-auto rounded-2xl border border-slate-200 object-cover"
            />
          </div>
        )}

        <div className="mt-8 text-base leading-relaxed text-slate-600 text-justify prose max-w-none border-t border-slate-100 pt-6">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {disease.description}
          </ReactMarkdown>
        </div>
      </div>

      {/* 💰 애드센스 상단 광고 (승인 후 실제 슬롯 ID로 활성화) */}
      {/* <AdSense slot="1234567890" /> */}

      {/* 3. 주요 증상 안내 (가독성을 극대화한 넓은 단일 카드 배치) */}
      <div className="mt-8 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-4 mb-5">
          <ShieldAlert className="h-5 w-5 text-red-500" />
          자가 체크 해보기 (현재 상태 점검)
        </h3>
        
        <ul className="space-y-4">
          {disease.symptoms.map((symptom, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              <span>{symptom}</span>
            </li>
          ))}
        </ul>
        
        <div className="mt-8 rounded-xl bg-slate-50 p-4 border border-slate-100">
          <p className="text-[11px] leading-relaxed text-slate-400">
            ※ 안내된 자가 체크 증상 중 <strong>2개 이상이 3주 이상 만성적으로 지속</strong>될 경우, 해당 관절 부위의 구조적 변형이나 힘줄/인대 손상이 심화되었을 가능성이 있습니다. 단순 근육통이 아니므로 통증 범위와 저림 부위를 확인해 보세요.
          </p>
        </div>
      </div>

      {/* 3.5 관련 재활 블로그 연동 및 유튜브 시연 바로가기 */}
      <div className="mt-8 rounded-3xl bg-teal-50 border border-teal-100 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-base font-bold text-teal-900">
              &apos;{disease.name}&apos; 관련 전문의 재활 브리핑 및 시연 가이드
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-teal-700 leading-relaxed">
              정형외과 전문의가 검수한 단계별 홈 재활 운동 글과 공식 유튜브 시연 채널로 이어서 확인하세요.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              href={routineLink.href}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 py-2.5 px-4 text-xs sm:text-sm font-bold text-white transition"
            >
              <Activity className="h-4 w-4" aria-hidden="true" />
              {routineLink.shortLabel}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={`/diagnosis/${disease.part}/`}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 py-2.5 px-4 text-xs sm:text-sm font-bold text-white transition"
            >
              {disease.partName} 1분 자가진단
              <ChevronRight className="h-4 w-4" />
            </Link>
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-teal-200 bg-white hover:bg-teal-50 py-2.5 px-4 text-xs sm:text-sm font-bold text-teal-800 transition"
            >
              <PlayCircle className="h-4 w-4 text-red-600" />
              재활 시연 유튜브
            </a>
          </div>
        </div>

        {ytDisease.youtubeId && (
          <div className="rounded-2xl border border-teal-200/80 bg-white p-4 sm:p-5 space-y-3">
            <p className="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
              <PlayCircle className="h-4 w-4 text-red-600 shrink-0" aria-hidden="true" />
              <span>
                공식 유튜브 해설 영상:{" "}
                {ytDisease.youtubeTitle || `${disease.name} 재활 시연 가이드`}
              </span>
            </p>
            <div className="relative pb-[56.25%] h-0 rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${ytDisease.youtubeId}?rel=0`}
                title={ytDisease.youtubeTitle || `${disease.name} 공식 유튜브 해설`}
                loading="lazy"
                style={{ border: 0 }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            {Array.isArray(ytDisease.youtubeChapters) && ytDisease.youtubeChapters.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {ytDisease.youtubeChapters.map((ch) => (
                  <a
                    key={`${ytDisease.youtubeId}-${ch.seconds}`}
                    href={`https://www.youtube.com/watch?v=${ytDisease.youtubeId}&t=${ch.seconds}s`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] sm:text-xs font-semibold text-slate-700 hover:border-teal-400 hover:text-teal-700 transition"
                  >
                    <span className="font-extrabold text-teal-700">{ch.time}</span>
                    <span>{ch.label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          {finalRelatedPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}/`}
              className="group rounded-2xl border border-teal-100 bg-white p-4 hover:border-teal-300 hover:shadow-sm transition flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 mb-1.5">
                  <BookOpen className="h-3 w-3" />
                  관련 브리핑
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-teal-700 line-clamp-2 leading-snug">
                  {formatDisplayTitle(post.title)}
                </h4>
              </div>
              <span className="mt-2.5 inline-flex items-center text-[11px] font-semibold text-teal-600">
                자세히 보기 <ChevronRight className="h-3 w-3 ml-0.5" />
              </span>
            </Link>
          ))}
        </div>

        {crossDiseases.length > 0 && (
          <div className="border-t border-teal-200/60 pt-4">
            <p className="text-xs font-bold text-teal-900 mb-2">
              함께 감별해야 할 {disease.partName} 관련 질환
            </p>
            <div className="flex flex-wrap gap-2">
              {crossDiseases.map((sib) => (
                <Link
                  key={sib.id}
                  href={`/disease/${sib.id}/`}
                  className="rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:border-teal-400 hover:text-teal-700 transition"
                >
                  {sib.name} →
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 📚 공신력 있는 의학 학술 참고문헌 및 가이드라인 (E-E-A-T 강화) */}
      <MedicalReferences 
        title={disease.name} 
        partName={disease.partName} 
        category={disease.mainCategoryName} 
      />

      {/* 4. 의학 가이드 면책 조항 */}
      <div className="mt-8 rounded-2xl bg-amber-50/50 border border-amber-100 p-5 text-xs text-amber-800 leading-relaxed">
        <h4 className="font-bold flex items-center gap-1 mb-1">
          ⚠️ 꼭 기억해주세요! (의학 정보 면책 조항)
        </h4>
        <p>
          본 사이트의 자가진단 정보는 대중적인 일반 의학 가이드를 기반으로 구성되었으며, 정식 의사의 소견을 대신할 수 없습니다. 
          특히 사지 저림, 감각 무뎌짐, 관절 변형, 극심한 가동 범위 제한 등은 연골판 찢어짐이나 신경 괴사, 압박과 관련될 수 있으므로 통증이 지속될 경우 반드시 정형외과나 재활의학과 전문 의료인을 찾아 정확한 검진을 받으시기 바랍니다.
        </p>
      </div>
    </div>
  );
}
