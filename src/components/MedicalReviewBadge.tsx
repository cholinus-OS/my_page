import Link from "next/link";
import { AlertTriangle, CheckCircle2, PlayCircle, UserCheck } from "lucide-react";
import { YOUTUBE_CHANNEL_URL } from "@/lib/seo";

interface MedicalReviewBadgeProps {
  reviewedDate: string;
  showRedFlags?: boolean;
}

export default function MedicalReviewBadge({
  reviewedDate,
  showRedFlags = true,
}: MedicalReviewBadgeProps) {
  const formattedDate = reviewedDate.replace(/-/g, ".");

  return (
    <section
      aria-label="전문의 의학 검수 및 안전 기준 안내"
      className="mb-6 sm:mb-8 space-y-3 sm:space-y-4"
    >
      {/* 모바일: 1줄 컴팩트 요약 + 펼치기 (첫 화면 본문 가독성 확보) */}
      <details className="sm:hidden rounded-xl border border-teal-200/80 bg-teal-50/50 px-3.5 py-2.5 text-xs text-slate-700">
        <summary className="cursor-pointer list-none flex items-center justify-between gap-2 font-bold text-slate-900">
          <span className="flex items-center gap-1.5 truncate">
            <UserCheck className="h-4 w-4 shrink-0 text-teal-700" />
            작성·감수: 조형준 전문의 · 검수일 {formattedDate}
          </span>
          <span className="shrink-0 text-[11px] font-semibold text-teal-700">상세 ▾</span>
        </summary>
        <div className="mt-2.5 pt-2.5 border-t border-teal-200/60 space-y-2.5">
          <p className="text-xs text-slate-600 leading-relaxed">
            경희의료원 정형외과학 석·박사, 슬관절외과 전임의. 최신 학회 지침과 PubMed·질병관리청 근거를 바탕으로 직접 작성 및 검수합니다.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            <Link href="/about/" className="text-teal-700 hover:underline">
              전문의 이력 보기 →
            </Link>
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-slate-600 hover:text-red-600"
            >
              <PlayCircle className="h-3.5 w-3.5" />
              공식 유튜브
            </a>
          </div>
          {showRedFlags && (
            <div className="rounded-lg border border-amber-200 bg-amber-50/80 p-3 text-[11px] text-amber-900 leading-relaxed">
              <p className="font-bold flex items-center gap-1 text-amber-950 mb-1">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                운동 중단·즉시 진료 기준
              </p>
              <ul className="list-disc pl-4 space-y-0.5">
                <li>찌르는 통증, 관절 잠김·꺾임 발생 시</li>
                <li>신경 저림, 감각 저하, 힘 빠짐 동반 시</li>
                <li>운동 후 뚜렷한 부종·열감·통증 악화 시</li>
              </ul>
            </div>
          )}
        </div>
      </details>

      {/* 데스크톱(sm 이상): 기존 전체 카드 유지 */}
      <div className="hidden sm:block rounded-2xl border border-teal-200/80 bg-gradient-to-br from-teal-50/60 via-white to-slate-50/70 p-6">
        <div className="flex flex-row gap-4 items-start">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-700 border border-teal-200">
            <UserCheck className="h-6 w-6" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base font-extrabold text-slate-900">
                작성·감수: 조형준 정형외과 전문의
              </span>
              <span className="inline-flex items-center rounded-full bg-teal-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                경희의료원 의학박사
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 border border-slate-200">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                최종 의학 검수일: {formattedDate}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              경희의료원 정형외과학 석·박사, 슬관절외과 전임의, 대한정형외과학회·대한슬관절학회·대한견주관절의학회·대한관절경학회 정회원. 최신 학회 지침과 PubMed·질병관리청 근거를 바탕으로 직접 작성 및 검수합니다.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-semibold">
              <Link
                href="/about/"
                className="text-teal-700 hover:text-teal-800 hover:underline"
              >
                전문의 이력 및 검수 원칙 보기 →
              </Link>
              <span className="text-slate-300">|</span>
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-600 hover:text-red-600 hover:underline"
              >
                <PlayCircle className="h-3.5 w-3.5" />
                공식 재활 시연 유튜브 (@cholinus-EIM)
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 데스크톱: 운동 중단 및 즉시 진료 레드플래그 기준 */}
      {showRedFlags && (
        <div className="hidden sm:block rounded-2xl border border-amber-200 bg-amber-50/60 p-5 text-xs text-amber-900 leading-relaxed">
          <p className="font-bold flex items-center gap-1.5 text-amber-950 mb-1.5">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
            운동 즉시 중단 및 정형외과 진료 기준 (Red Flags)
          </p>
          <ul className="list-disc pl-5 space-y-1 text-amber-900/90">
            <li>동작 중 관절 안에서 찌르는 듯한 날카로운 통증이나 잠김·꺾임이 발생할 때</li>
            <li>팔·다리로 뻗치는 신경 저림, 감각 저하, 힘 빠짐이 동반될 때</li>
            <li>운동 후 관절이 눈에 띄게 붓고 열감이 오르거나 휴식 후에도 통증이 악화될 때</li>
          </ul>
        </div>
      )}
    </section>
  );
}
