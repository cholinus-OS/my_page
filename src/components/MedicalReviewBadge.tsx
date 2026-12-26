import Link from "next/link";
import { AlertTriangle, CheckCircle2, PlayCircle, UserCheck } from "lucide-react";
import { YOUTUBE_CHANNEL_URL } from "@/lib/seo";

interface MedicalReviewBadgeProps {
  reviewedDate: string;
  showRedFlags?: boolean;
  showYoutube?: boolean;
}

export default function MedicalReviewBadge({
  reviewedDate,
  showRedFlags = true,
  showYoutube = true,
}: MedicalReviewBadgeProps) {
  const formattedDate = reviewedDate.replace(/-/g, ".");

  return (
    <section
      aria-label="전문의 의학 검수 안내"
      className="mb-6 sm:mb-7 space-y-2.5"
    >
      <div className="rounded-2xl border border-teal-200/80 bg-teal-50/50 px-4 py-3.5 sm:px-5 sm:py-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <UserCheck className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
            <span className="font-bold text-slate-900">조형준 정형외과 전문의 감수</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 border border-slate-200">
              <CheckCircle2 className="h-3 w-3 text-teal-600" aria-hidden="true" />
              {formattedDate}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs font-semibold">
            <Link href="/about/" className="text-teal-700 hover:underline">
              전문의 이력
            </Link>
            {showYoutube && (
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-600 hover:text-red-600"
              >
                <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                유튜브
              </a>
            )}
          </div>
        </div>
      </div>

      {showRedFlags && (
        <p className="flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/60 px-3.5 py-2.5 text-xs text-amber-900 leading-relaxed">
          <AlertTriangle className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            찌르는 통증, 관절 잠김, 신경 저림, 뚜렷한 부종이 나타나면 즉시 운동을 중단하고 진료를 받으세요.
          </span>
        </p>
      )}
    </section>
  );
}
