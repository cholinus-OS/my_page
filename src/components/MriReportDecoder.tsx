"use client";

import { useState, useRef, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileSearch,
  Lock,
  RotateCcw,
  Copy,
  Check,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  BookOpen,
  ChevronRight,
  Search,
  Sparkles,
  ShieldCheck,
  ClipboardList,
} from "lucide-react";
import {
  MRI_TERMS,
  MRI_REGION_LABELS,
  MRI_SAMPLE_REPORTS,
  MAX_MRI_REPORT_CHARS,
  analyzeMriReportText,
  type MriRegion,
  type MriTermEntry,
  type MriAnalysisResult,
  type PositiveFindingItem,
} from "@/data/mri-terms";

function trackAnonymousMriEvent(
  eventName: string,
  params: Record<string, string | number>
) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    gtag?: (cmd: "event", name: string, p: Record<string, string | number>) => void;
  };
  if (typeof w.gtag === "function") {
    w.gtag("event", eventName, params);
  }
}

type RegionFilter = "all" | MriRegion;

const KNEE_COUNT = MRI_TERMS.filter((t) => t.region === "knee").length;
const SHOULDER_COUNT = MRI_TERMS.filter((t) => t.region === "shoulder").length;
const SPINE_COUNT = MRI_TERMS.filter((t) => t.region === "spine").length;
const MODIFIER_COUNT = MRI_TERMS.filter((t) => t.region === "modifier").length;

const REGION_FILTER_OPTIONS: { value: RegionFilter; label: string; count: number }[] = [
  { value: "all", label: `전체 (${MRI_TERMS.length})`, count: MRI_TERMS.length },
  { value: "knee", label: `무릎 (${KNEE_COUNT})`, count: KNEE_COUNT },
  { value: "shoulder", label: `어깨 (${SHOULDER_COUNT})`, count: SHOULDER_COUNT },
  { value: "spine", label: `척추 (${SPINE_COUNT})`, count: SPINE_COUNT },
  { value: "modifier", label: `공통 수식어 (${MODIFIER_COUNT})`, count: MODIFIER_COUNT },
];

const REGION_GROUP_META: {
  region: MriRegion;
  title: string;
  preview: string;
  cardBorder: string;
  badgeClass: string;
}[] = [
  {
    region: "knee",
    title: "무릎 MRI 핵심 용어",
    preview: "Meniscus tear(연골판), MMPH/LMAH(전각·후각 약어), ACL/PCL(십자인대), Joint effusion(물 참), Chondromalacia 외",
    cardBorder: "border-emerald-200/90 open:border-emerald-400",
    badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
  {
    region: "shoulder",
    title: "어깨 MRI 핵심 용어",
    preview: "Rotator cuff tear(회전근개), Partial/Interstitial tear(부분·층간파열), SLAP, Adhesive capsulitis(오십견), Bursitis 외",
    cardBorder: "border-sky-200/90 open:border-sky-400",
    badgeClass: "bg-sky-100 text-sky-800 border-sky-200",
  },
  {
    region: "spine",
    title: "척추(목, 허리) MRI 핵심 용어",
    preview: "Disc protrusion/HNP(디스크), Bulging(팽윤), Spinal/Foraminal stenosis(협착증), Spondylosis(척추증), OPLL 외",
    cardBorder: "border-indigo-200/90 open:border-indigo-400",
    badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-200",
  },
  {
    region: "modifier",
    title: "공통 등급 및 상태 수식어",
    preview: "Mild/Moderate/Severe(정도), Acute/Degenerative(급성·퇴행성), High signal, Intact/Unremarkable(정상), Retraction 외",
    cardBorder: "border-amber-200/90 open:border-amber-400",
    badgeClass: "bg-amber-100 text-amber-900 border-amber-200",
  },
];

const QUICK_CHIPS: { termId: string; label: string }[] = [
  { termId: "meniscus-tear", label: "Meniscus tear (연골판)" },
  { termId: "meniscus-horn-abbreviations", label: "MMPH / LMPH / LMAH (전각·후각)" },
  { termId: "acl-tear", label: "ACL tear (전방십자인대)" },
  { termId: "joint-effusion", label: "Joint effusion (물 참)" },
  { termId: "chondromalacia-cartilage-defect", label: "Chondromalacia (연골연화)" },
  { termId: "rotator-cuff-tear", label: "Rotator cuff tear (회전근개)" },
  { termId: "partial-thickness-cuff-tear", label: "Partial-thickness (부분파열)" },
  { termId: "slap-lesion", label: "SLAP lesion (관절와순)" },
  { termId: "adhesive-capsulitis", label: "Adhesive capsulitis (오십견)" },
  { termId: "disc-protrusion-hnp", label: "Disc protrusion / HNP (디스크)" },
  { termId: "central-spinal-stenosis", label: "Spinal stenosis (협착증)" },
  { termId: "nerve-root-compression", label: "Nerve root compression (신경압박)" },
  { termId: "spondylolisthesis-retrolisthesis", label: "Spondylolisthesis (전방전위)" },
];

function getUrgencyBadge(level: MriTermEntry["urgencyLevel"]) {
  if (level === "check") {
    return {
      label: "전문의 진찰 및 상태 대조 권장",
      className: "bg-amber-100 text-amber-900 border-amber-300",
    };
  }
  if (level === "caution") {
    return {
      label: "비수술, 재활 우선 평가 소견",
      className: "bg-teal-50 text-teal-800 border-teal-200",
    };
  }
  return {
    label: "안심 또는 연령에 흔한 변화",
    className: "bg-emerald-50 text-emerald-800 border-emerald-200",
  };
}

function getLinkBadgeStyle(badge: MriTermEntry["relatedLinks"][number]["badge"]) {
  switch (badge) {
    case "질환 사전":
      return "bg-slate-100 text-slate-700 border-slate-200";
    case "팩트체크":
      return "bg-amber-50 text-amber-800 border-amber-200";
    case "실전 도구":
      return "bg-indigo-50 text-indigo-700 border-indigo-200";
    default:
      return "bg-teal-50 text-teal-700 border-teal-200";
  }
}

export default function MriReportDecoder() {
  const router = useRouter();
  const [reportText, setReportText] = useState<string>("");
  const [analysis, setAnalysis] = useState<MriAnalysisResult | null>(null);
  const [hasAnalyzed, setHasAnalyzed] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>("");

  // 하단 종이 판독지 사용자용 사전 필터 상태
  const [regionFilter, setRegionFilter] = useState<RegionFilter>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedChipIds, setSelectedChipIds] = useState<string[]>([]);

  const resultRef = useRef<HTMLDivElement>(null);
  const dictionaryRef = useRef<HTMLElement>(null);

  const runAnalysis = (targetText: string, announceLabel?: string, isSample = false) => {
    const trimmed = targetText.trim();
    if (!trimmed) {
      setAnalysis(null);
      setHasAnalyzed(true);
      setStatusMessage("해석할 MRI 판독지 문장을 붙여넣거나 예시 버튼을 눌러 주세요.");
      return;
    }
    const res = analyzeMriReportText(trimmed);
    setAnalysis(res);
    setHasAnalyzed(true);
    const totalDetected =
      res.positiveFindings.length + res.modifierFindings.length + res.negatedFindings.length;

    // 개인정보(원문 텍스트)를 절대 포함하지 않는 익명 사용 통계만 GA4로 기록
    trackAnonymousMriEvent("mri_decoder_analyze", {
      primary_region: res.clinicPrepPrefill.bodyPart,
      positive_count: res.positiveFindings.length,
      negated_count: res.negatedFindings.length,
      unsupported_count: res.unsupportedRegions.length,
      is_zero_match: totalDetected === 0 ? "yes" : "no",
      source_type: isSample ? "sample" : "user_paste",
    });

    setStatusMessage(
      announceLabel ||
        `판독지 해석이 완료되었습니다. 핵심 소견 ${res.positiveFindings.length}건, 수식어 ${res.modifierFindings.length}건, 정상 문맥 ${res.negatedFindings.length}건(총 ${totalDetected}건)을 찾았습니다.`
    );
    window.requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runAnalysis(reportText, undefined, false);
  };

  const handleLoadSample = (sampleText: string, label: string) => {
    setReportText(sampleText);
    runAnalysis(sampleText, `${label} 문장으로 판독지 해석 결과를 불러왔습니다.`, true);
  };

  const handleReset = () => {
    setReportText("");
    setAnalysis(null);
    setHasAnalyzed(false);
    setCopied(false);
    setStatusMessage("입력한 판독지 내용과 해석 결과가 지워졌습니다.");
  };

  const toggleQuickChip = (termId: string) => {
    setSelectedChipIds((prev) =>
      prev.includes(termId) ? prev.filter((id) => id !== termId) : [...prev, termId]
    );
  };

  const filteredTerms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MRI_TERMS.filter((term) => {
      if (selectedChipIds.length > 0 && !selectedChipIds.includes(term.id)) {
        return false;
      }
      if (regionFilter !== "all" && term.region !== regionFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        term.englishTerm,
        term.koreanName,
        term.plainSummary,
        ...term.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [regionFilter, searchQuery, selectedChipIds]);

  const handleCopySummary = async () => {
    if (!analysis) return;

    const lines: string[] = [
      "[무릎, 어깨, 척추 MRI 판독지 쉬운 해석 요약 - 바른관절 헬프센터]",
      "",
    ];

    const conclusionClauses = analysis.clauses.filter((c) => c.isConclusion);
    if (conclusionClauses.length > 0) {
      lines.push("0) 판독 결론(Conclusion) 문장별 한 줄 해석");
      conclusionClauses.forEach((c) => {
        lines.push(`- ${c.clauseText}`, `  -> ${c.koreanSummary}`);
      });
      lines.push("");
    }

    if (analysis.positiveFindings.length > 0) {
      lines.push("1) 판독지에서 확인된 주요 MRI 용어");
      analysis.positiveFindings.forEach((item, idx) => {
        lines.push(
          `${idx + 1}. ${item.term.koreanName} (${item.term.englishTerm})`,
          `   - 쉬운 뜻: ${item.term.plainSummary}`,
          `   - 주의할 동작: ${item.term.avoidAndAction}`
        );
      });
      lines.push("");
      lines.push("2) 주치의 선생님께 여쭤볼 맞춤 질문");
      analysis.positiveFindings.slice(0, 4).forEach((item, idx) => {
        lines.push(`Q${idx + 1}. ${item.term.clinicQuestion}`);
      });
      lines.push("");
    }

    if (analysis.negatedFindings.length > 0) {
      lines.push(
        `3) 정상 또는 이상 없음 문맥으로 언급된 항목: ${analysis.negatedFindings
          .map((n) => n.term.koreanName)
          .join(", ")}`
      );
      lines.push("");
    }

    lines.push(
      "* 본 요약은 단어 이해를 돕는 참고 자료이며 최종 진단은 담당 전문의의 영상 판독과 진찰을 따릅니다.",
      "해석기 바로가기: https://cholinus-exerciseismedicine.com/tools/mri-decoder/"
    );

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      trackAnonymousMriEvent("mri_decoder_copy_summary", {
        positive_count: analysis.positiveFindings.length,
      });
      setStatusMessage("MRI 해석 요약과 진료실 질문이 클립보드에 복사되었습니다.");
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatusMessage("복사 권한을 확인할 수 없습니다. 화면 캡처를 이용해 주세요.");
    }
  };

  const handleGoToClinicPrep = () => {
    if (analysis && typeof window !== "undefined") {
      trackAnonymousMriEvent("mri_decoder_to_clinic_prep", {
        body_part: analysis.clinicPrepPrefill.bodyPart,
      });
      try {
        window.sessionStorage.setItem(
          "mri_decoder_clinic_prep_v1",
          JSON.stringify(analysis.clinicPrepPrefill)
        );
      } catch {
        // sessionStorage 비활성 환경에서는 일반 이동으로 폴백
      }
    }
    router.push("/tools/clinic-prep/");
  };

  const renderPositiveFindingCard = ({
    term,
    matchedSnippets,
    isSuspectedOnly,
    inConclusion,
  }: PositiveFindingItem) => {
    const badge = getUrgencyBadge(term.urgencyLevel);
    return (
      <article
        key={term.id}
        className={`rounded-3xl border bg-white p-6 sm:p-7 shadow-sm space-y-4 ${
          inConclusion ? "border-indigo-200" : "border-slate-200"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {inConclusion && (
              <span className="inline-flex items-center rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-bold text-white">
                결론(Conc/Imp) 핵심
              </span>
            )}
            <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
              {MRI_REGION_LABELS[term.region]}
            </span>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${badge.className}`}
            >
              {badge.label}
            </span>
            {isSuspectedOnly && (
              <span className="inline-flex items-center rounded-full border border-violet-300 bg-violet-50 px-2.5 py-0.5 text-xs font-bold text-violet-900">
                의심/감별 필요(R/O, Possible)
              </span>
            )}
          </div>
          <span className="text-xs font-mono text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1">
            감지된 표현: {matchedSnippets.join(", ")}
          </span>
        </div>

        <div>
          <h5 className="text-lg sm:text-xl font-black text-slate-900">
            {term.koreanName}
            {isSuspectedOnly ? " (의심 소견)" : ""}
          </h5>
          <p className="text-xs sm:text-sm font-semibold text-teal-700 mt-0.5">
            {term.englishTerm}
          </p>
        </div>

        {isSuspectedOnly && (
          <div className="rounded-2xl border border-violet-200 bg-violet-50/70 p-3.5 text-xs sm:text-sm text-violet-950 leading-relaxed">
            <span className="font-bold">판독 문맥 참고:</span> 이 항목은 판독문에서 R/O(Rule out), Possible, Probable, Suspected 등 &lsquo;가능성이 있어 감별이 필요함&rsquo;이라는 문맥으로 기술되었습니다. 확정 진단 여부는 담당 전문의의 신체 검진(손 진찰)과 대조해 확인하셔야 합니다.
          </div>
        )}

        <div className="rounded-2xl bg-teal-50/60 border border-teal-100 p-4">
          <p className="text-xs font-bold text-teal-800 mb-1">한 줄 쉬운 번역</p>
          <p className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
            {term.plainSummary}
          </p>
        </div>

        <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
          <div>
            <p className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-teal-600 shrink-0" aria-hidden="true" />
              정형외과 전문의 해설 (수술 vs 비수술 판단 포인트)
            </p>
            <p>{term.doctorNote}</p>
          </div>

          <div className="rounded-2xl bg-amber-50/60 border border-amber-200/80 p-3.5">
            <p className="font-bold text-amber-950 text-xs sm:text-sm flex items-center gap-1.5 mb-1">
              <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />
              진료 전까지 조심할 동작과 첫걸음
            </p>
            <p className="text-xs sm:text-sm text-amber-950/90">{term.avoidAndAction}</p>
          </div>

          <div className="rounded-2xl bg-indigo-50/60 border border-indigo-200/80 p-3.5">
            <p className="font-bold text-indigo-950 text-xs sm:text-sm flex items-center gap-1.5 mb-1">
              <HelpCircle className="h-4 w-4 text-indigo-600 shrink-0" aria-hidden="true" />
              진료실에서 주치의에게 이렇게 질문해 보세요
            </p>
            <p className="text-xs sm:text-sm font-semibold text-indigo-950">
              &ldquo;{term.clinicQuestion}&rdquo;
            </p>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4">
          <p className="text-xs font-bold text-slate-500 mb-2.5">
            바른관절 헬프센터 연결 가이드 바로가기
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {term.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-slate-800 hover:border-teal-400 hover:bg-teal-50/40 hover:text-teal-800 transition"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    className={`shrink-0 rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${getLinkBadgeStyle(
                      link.badge
                    )}`}
                  >
                    {link.badge}
                  </span>
                  <span className="truncate">{link.label}</span>
                </span>
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-teal-600"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-10">
      {/* 1. 개인정보 안심 안내 + 판독지 복사·붙여넣기 박스 */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-teal-200/80 bg-teal-50/60 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-teal-950">
            <Lock className="h-4 w-4 shrink-0 text-teal-700 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <span className="font-bold">개인정보 안심 설계:</span> 붙여넣으신 판독지 문장은 외부 서버나 AI로 전송되지 않고 지금 보고 계신 기기 브라우저 안에서만 즉시 분석됩니다.
            </p>
          </div>
          <span className="inline-flex shrink-0 self-start sm:self-center items-center rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-teal-800 border border-teal-200">
            서버 저장 없음 · 무료
          </span>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-4">
          <div>
            <h2 id="mri-paste-form-heading" className="text-lg sm:text-xl font-extrabold text-slate-900">
              1단계. MRI 판독지 문장 복사해서 붙여넣기
            </h2>
            <p id="mri-paste-help" className="mt-1 text-xs sm:text-sm text-slate-500">
              병원 앱이나 결과지에서 영어(또는 한글) 판독문 전체나 결론(Impression / Conclusion) 부분을 그대로 붙여넣으세요. 종이 결과지만 있다면 휴대폰 기본 카메라로 찍어 글자 복사 기능을 쓰거나 아래 2단계 단어 사전을 이용하시면 편합니다.
            </p>
          </div>
        </div>

        {/* 예시 판독지 원클릭 버튼 */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-600 mr-1 flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
            예시로 바로 체험:
          </span>
          {MRI_SAMPLE_REPORTS.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => handleLoadSample(sample.text, sample.label)}
              className="min-h-[38px] rounded-full border border-indigo-200 bg-indigo-50/70 px-3.5 py-1.5 text-xs font-bold text-indigo-800 hover:bg-indigo-100 transition cursor-pointer"
            >
              {sample.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} aria-labelledby="mri-paste-form-heading" className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="mri-report-textarea" className="text-sm font-bold text-slate-800">
                MRI 판독문 입력 칸 (무릎, 어깨, 목, 허리 전용)
              </label>
              <span className="text-xs font-medium text-slate-400">
                {reportText.length.toLocaleString()} / {MAX_MRI_REPORT_CHARS.toLocaleString()}자
              </span>
            </div>
            <textarea
              id="mri-report-textarea"
              name="mriReportText"
              rows={6}
              maxLength={MAX_MRI_REPORT_CHARS}
              value={reportText}
              onChange={(e) => setReportText(e.target.value.slice(0, MAX_MRI_REPORT_CHARS))}
              aria-describedby="mri-paste-help"
              placeholder={
                "예시:\n1. Horizontal tear of medial meniscus posterior horn (Grade 3).\n2. Small joint effusion. ACL and PCL are intact.\n\n(여러 줄을 한꺼번에 붙여넣으셔도 정상 문장과 이상 소견 문장을 자동으로 구분합니다.)"
              }
              style={{
                fieldSizing: "content",
                height: "auto",
                minBlockSize: "7.5lh",
                maxBlockSize: "16lh",
              } as React.CSSProperties}
              className="w-full rounded-2xl border border-slate-300 bg-slate-50/40 px-4 py-3.5 text-base leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/30"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-2xl bg-teal-600 px-6 py-3 text-base font-bold text-white shadow-sm hover:bg-teal-700 transition cursor-pointer"
            >
              <FileSearch className="h-5 w-5" aria-hidden="true" />
              판독지 용어 쉽게 해석하기
            </button>
            {(reportText.length > 0 || hasAnalyzed) && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                입력 비우기
              </button>
            )}
            <a
              href="#mri-dictionary-section"
              className="inline-flex min-h-[48px] items-center justify-center gap-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-100 transition"
            >
              종이 판독지 단어 직접 찾기 ↓
            </a>
          </div>
        </form>
      </section>

      <div role="status" aria-live="polite" className="sr-only">
        {statusMessage}
      </div>

      {/* 2. 판독지 분석 결과 영역 */}
      {hasAnalyzed && (
        <div ref={resultRef} className="space-y-6 scroll-mt-24">
          {!analysis ? (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-sm font-medium text-amber-900">
              입력 칸이 비어 있습니다. 판독지 문장을 붙여넣거나 상단의 예시 버튼을 눌러 확인해 보세요.
            </div>
          ) : analysis.positiveFindings.length === 0 &&
            analysis.modifierFindings.length === 0 &&
            analysis.negatedFindings.length === 0 &&
            analysis.unsupportedRegions.length === 0 &&
            analysis.specialAlerts.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-3">
              <p className="text-base font-extrabold text-slate-900">
                입력하신 문장에서 무릎, 어깨, 척추 핵심 MRI 용어를 찾지 못했습니다.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                현재 해석기는 무릎, 어깨, 척추 MRI 52개 핵심 용어에 맞추어 제작되어 있습니다. 영문 철자에 오타가 있거나 다른 검사 판독문일 수 있으니 아래 2단계 단어 검색창에서 비슷한 단어를 직접 찾아보시거나{" "}
                <button
                  type="button"
                  onClick={handleGoToClinicPrep}
                  className="font-bold text-teal-700 underline cursor-pointer"
                >
                  진료실 준비 1장 요약표
                </button>
                에 궁금한 문장을 적어 주치의에게 질문해 보세요. 사전에 추가되었으면 하는 무릎, 어깨, 척추 MRI 영문 약어가 있다면 개인정보를 제외하고{" "}
                <Link href="/contact/" className="font-bold text-teal-700 underline">
                  문의하기
                </Link>
                로 알려주시면 전문의 검수를 거쳐 반영합니다.
              </p>
            </div>
          ) : (
            <>
              {/* 특수 주의 배너 (골절, 괴사, 종괴, 감염, 수술 후 상태 감지 시 최상단 표시) */}
              {analysis.specialAlerts.length > 0 && (
                <div className="space-y-3">
                  {analysis.specialAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`rounded-3xl border p-5 sm:p-6 space-y-2.5 ${
                        alert.level === "urgent"
                          ? "border-rose-300 bg-rose-50/80 text-rose-950"
                          : "border-indigo-300 bg-indigo-50/70 text-indigo-950"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm sm:text-base font-black flex items-center gap-2">
                          <AlertTriangle
                            className={`h-5 w-5 shrink-0 ${
                              alert.level === "urgent" ? "text-rose-600" : "text-indigo-600"
                            }`}
                            aria-hidden="true"
                          />
                          {alert.title}
                        </p>
                        <span className="rounded-lg bg-white/80 border border-black/10 px-2.5 py-0.5 font-mono text-xs font-bold">
                          감지 단어: {alert.matchedText}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed">{alert.message}</p>
                      {alert.actionLink && (
                        <div className="pt-1">
                          <Link
                            href={alert.actionLink.href}
                            className={`inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-bold text-white transition ${
                              alert.level === "urgent"
                                ? "bg-rose-600 hover:bg-rose-700"
                                : "bg-indigo-600 hover:bg-indigo-700"
                            }`}
                          >
                            {alert.actionLink.label}
                            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* 타 부위 MRI(고관절, 발목, 손목, 팔꿈치) 감지 시 오작동 방지 및 맞춤 안내 배너 */}
              {analysis.unsupportedRegions.length > 0 && (
                <div className="rounded-3xl border border-amber-300 bg-amber-50/70 p-5 sm:p-6 space-y-3 text-amber-950">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1">
                      <p className="text-sm sm:text-base font-black">
                        {analysis.unsupportedRegions.map((u) => u.name).join(", ")} 관련 MRI 단어가 감지되었습니다
                      </p>
                      <p className="text-xs sm:text-sm leading-relaxed">
                        본 해석기는 무릎, 어깨, 척추 MRI 전용으로 설계되어 있어 타 관절 용어를 무릎이나 어깨 질환으로 잘못 표시하지 않도록 자동 분리했습니다. 아래 해당 부위 전용 가이드와 1분 자가진단을 바로 이용해 보세요.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {analysis.unsupportedRegions.flatMap((u) =>
                      u.links.map((lk) => (
                        <Link
                          key={lk.href}
                          href={lk.href}
                          className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-white px-3.5 py-2 text-xs font-bold text-amber-950 hover:bg-amber-100 transition"
                        >
                          {lk.label}
                          <ChevronRight className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                        </Link>
                      ))
                    )}
                    <button
                      type="button"
                      onClick={handleGoToClinicPrep}
                      className="inline-flex items-center gap-1 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-amber-700 transition cursor-pointer"
                    >
                      해당 부위로 진료실 1장 요약표 바로 작성
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* 개인정보 자동 마스킹 또는 대용량 줄 수 제한 작동 시 안내 배지 */}
              {(analysis.hasMaskedPersonalInfo || analysis.isClauseTruncated) && (
                <div className="rounded-2xl border border-teal-200 bg-teal-50/70 px-4 py-3 text-xs sm:text-sm text-teal-950 space-y-1">
                  {analysis.hasMaskedPersonalInfo && (
                    <p>
                      <span className="font-bold">개인정보 자동 가림 적용:</span> 화면 캡처 시 노출을 막기 위해 성명, 등록번호, 주민번호, 연락처 형식의 텍스트를 자동으로 별표(***) 처리했습니다.
                    </p>
                  )}
                  {analysis.isClauseTruncated && (
                    <p>
                      <span className="font-bold">긴 문서 보호 적용:</span> 브라우저 멈춤 방지를 위해 앞쪽 60개 문장까지 분석했습니다. 결론(Conc, Imp) 위주로 붙여넣으시면 더 정확합니다.
                    </p>
                  )}
                </div>
              )}

              {/* 요약 헤더 바 */}
              <div className="rounded-3xl bg-slate-900 p-5 sm:p-6 text-white space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-teal-300 tracking-wide">
                      바른관절 헬프센터 · 정형외과 전문의 감수 MRI 용어 분석
                    </p>
                    <h3 className="mt-1 text-lg sm:text-xl font-black">
                      붙여넣으신 판독지에서 총{" "}
                      <span className="text-teal-300">
                        {analysis.positiveFindings.length +
                          analysis.modifierFindings.length +
                          analysis.negatedFindings.length}
                        개
                      </span>
                      의 의학 표현을 풀었습니다
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-white/15 border border-white/20 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-white/25 transition cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-teal-300" aria-hidden="true" />
                          해석 요약 복사됨
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          카톡, 메모장으로 요약 복사
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleGoToClinicPrep}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-teal-500 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-teal-600 transition cursor-pointer"
                    >
                      <ClipboardList className="h-4 w-4" aria-hidden="true" />
                      이 판독 내용으로 진료실 요약표 자동 채우기
                    </button>
                  </div>
                </div>

                {/* 건수 요약 배지 3칸 */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 text-xs sm:text-sm">
                  <div className="rounded-2xl bg-white/10 px-4 py-3 flex items-center justify-between">
                    <span className="text-slate-200">확인된 부위별 핵심 소견</span>
                    <span className="font-black text-amber-300 text-base">
                      {analysis.positiveFindings.length}건
                    </span>
                  </div>
                  <div className="rounded-2xl bg-white/10 px-4 py-3 flex items-center justify-between">
                    <span className="text-slate-200">함께 적힌 등급, 상태 수식어</span>
                    <span className="font-black text-sky-300 text-base">
                      {analysis.modifierFindings.length}건
                    </span>
                  </div>
                  <div className="rounded-2xl bg-white/10 px-4 py-3 flex items-center justify-between">
                    <span className="text-slate-200">정상, 이상 없음 문맥(No / Intact)</span>
                    <span className="font-black text-emerald-300 text-base">
                      {analysis.negatedFindings.length}건
                    </span>
                  </div>
                </div>
              </div>

              {/* 문장별 한 줄 해석 및 용어 감지 대조 뷰 */}
              <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-3">
                <h4 className="text-sm sm:text-base font-extrabold text-slate-900">
                  문장별 한 줄 해석 및 용어 감지 대조표
                </h4>
                <p className="text-xs text-slate-500">
                  원문 각 줄의 핵심 병변(파열, 층간 파열, 결손, 관절염, 점액낭염 등)과 부위를 한 줄로 먼저 풀이하고, 정상 확인 문장(No, Without, Intact)은 초록색으로 구분했습니다. 특히 결론(Conc, Imp) 항목을 우선 확인하세요.
                </p>
                <ul className="space-y-3 pt-1">
                  {analysis.clauses.map((clause, idx) => (
                    <li
                      key={idx}
                      className={`rounded-2xl border p-4 text-xs sm:text-sm space-y-2 ${
                        clause.isConclusion
                          ? "border-indigo-300 bg-indigo-50/40"
                          : clause.clauseStatus === "reassuring"
                            ? "border-emerald-200/90 bg-emerald-50/30"
                            : "border-slate-200/90 bg-slate-50/70"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        {clause.isConclusion && (
                          <span className="inline-flex items-center rounded-md bg-indigo-600 px-2 py-0.5 text-[11px] font-bold text-white">
                            판독 결론(Conclusion)
                          </span>
                        )}
                        <p className="font-mono text-slate-800 break-words leading-relaxed">
                          {clause.clauseText}
                        </p>
                      </div>

                      {/* 문장별 한 줄 한국어 직관 풀이 */}
                      <p
                        className={`rounded-xl px-3 py-2 text-xs sm:text-sm font-bold leading-relaxed ${
                          clause.clauseStatus === "reassuring"
                            ? "bg-emerald-100/70 text-emerald-950"
                            : clause.clauseStatus === "finding"
                              ? "bg-white border border-slate-200/90 text-slate-900"
                              : "bg-slate-100/80 text-slate-600 font-medium"
                        }`}
                      >
                        해석: {clause.koreanSummary}
                      </p>

                      {clause.detectedTerms.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                          {clause.detectedTerms.map((dt, dIdx) => (
                            <span
                              key={`${dt.term.id}-${dIdx}`}
                              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                                dt.isNegatedContext || dt.term.id === "modifier-intact-unremarkable"
                                  ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                                  : dt.isSuspectedContext
                                    ? "border-violet-300 bg-violet-50 text-violet-900"
                                    : dt.term.id === "supraspinatus-cuff-tendons" ||
                                        dt.term.id === "meniscus-horn-abbreviations"
                                      ? "border-slate-300 bg-white text-slate-700"
                                      : dt.term.region === "modifier" && dt.term.id !== "modifier-tear-defect"
                                        ? "border-sky-200 bg-sky-50 text-sky-800"
                                        : "border-amber-300 bg-amber-50 text-amber-900"
                              }`}
                            >
                              {dt.isNegatedContext || dt.term.id === "modifier-intact-unremarkable"
                                ? `정상/보존 문맥: ${dt.displayLabel}`
                                : dt.isSuspectedContext
                                  ? `의심/감별(R/O): ${dt.displayLabel}`
                                  : dt.displayLabel}
                            </span>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="pt-2 text-[11px] sm:text-xs text-slate-400">
                  * 대조표에서 풀리지 않은 무릎, 어깨, 척추 MRI 영문 약어가 있다면 개인정보(이름, 병원명)를 뺀 영문 단어만{" "}
                  <Link href="/contact/" className="font-bold text-teal-700 hover:underline">
                    문의하기
                  </Link>
                  로 제보해 주세요. 조형준 원장 검수 후 사전에 추가됩니다.
                </p>
              </section>

              {/* 핵심 양성 소견 상세 해설 카드 (결론 핵심 카드 우선 노출 + 부수/위치 카드 접기 정돈) */}
              {analysis.positiveFindings.length > 0 && (() => {
                const conclusionPrimary = analysis.positiveFindings.filter(
                  (f) => f.inConclusion && !f.isHelperLocationTerm
                );
                const useConclusionSplit =
                  analysis.hasConclusionSection && conclusionPrimary.length > 0;

                const primaryCards = useConclusionSplit
                  ? conclusionPrimary
                  : analysis.positiveFindings.filter((f) => !f.isHelperLocationTerm);

                const finalPrimaryCards =
                  primaryCards.length > 0 ? primaryCards : analysis.positiveFindings;

                const primaryIdSet = new Set(finalPrimaryCards.map((f) => f.term.id));
                const secondaryCards = analysis.positiveFindings.filter(
                  (f) => !primaryIdSet.has(f.term.id)
                );

                return (
                  <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-lg sm:text-xl font-extrabold text-slate-900">
                        {useConclusionSplit
                          ? `판독 결론(Conc / Imp) 핵심 진단 풀이 (${finalPrimaryCards.length}건)`
                          : `판독지에서 발견된 핵심 소견 쉬운 풀이 (${finalPrimaryCards.length}건)`}
                      </h4>
                      {secondaryCards.length > 0 && (
                        <span className="text-xs font-semibold text-slate-500">
                          본문 부수 소견 및 위치 약어 {secondaryCards.length}건은 아래에 접어 두었습니다
                        </span>
                      )}
                    </div>

                    <div className="space-y-4">
                      {finalPrimaryCards.map((item) => renderPositiveFindingCard(item))}
                    </div>

                    {secondaryCards.length > 0 && (
                      <details className="group/extra rounded-3xl border border-slate-200 bg-slate-50/70 transition open:bg-white">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-5 rounded-3xl hover:bg-slate-100/70 transition">
                          <div>
                            <p className="text-sm sm:text-base font-extrabold text-slate-800">
                              본문(Findings) 세부 소견 및 부위·약어 참고 해설 더보기 ({secondaryCards.length}건)
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500">
                              {secondaryCards.map((s) => s.term.koreanName).join(" · ")}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-extrabold text-teal-700 group-open/extra:text-slate-600">
                            <span className="group-open/extra:hidden">펼쳐보기 +</span>
                            <span className="hidden group-open/extra:inline">접기 −</span>
                          </span>
                        </summary>
                        <div className="border-t border-slate-100 p-4 sm:p-6 space-y-4">
                          {secondaryCards.map((item) => renderPositiveFindingCard(item))}
                        </div>
                      </details>
                    )}
                  </section>
                );
              })()}

              {/* 함께 적힌 등급·상태 수식어 */}
              {analysis.modifierFindings.length > 0 && (
                <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm space-y-4">
                  <h4 className="text-base sm:text-lg font-extrabold text-slate-900">
                    함께 적힌 MRI 등급 및 상태 수식어 풀이 ({analysis.modifierFindings.length}건)
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {analysis.modifierFindings.map(({ term, matchedSnippets }) => (
                      <div
                        key={term.id}
                        className="rounded-2xl border border-sky-200/80 bg-sky-50/40 p-4 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <p className="text-sm font-extrabold text-slate-900">{term.koreanName}</p>
                          <span className="rounded-md bg-white border border-sky-200 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-900">
                            {matchedSnippets.join(", ")}
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed">{term.plainSummary}</p>
                        <p className="text-xs text-slate-600 leading-relaxed">{term.doctorNote}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 정상 / 이상 없음 문맥으로 분리된 항목 */}
              {analysis.negatedFindings.length > 0 && (
                <section className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-6 sm:p-7 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h4 className="text-base sm:text-lg font-extrabold text-emerald-950">
                        안심하세요: 정상 또는 파열 없음 문맥으로 적힌 구조물 ({analysis.negatedFindings.length}건)
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-emerald-900/90 leading-relaxed">
                        아래 용어는 판독문에 이름이 등장하지만, 같은 문장에 <span className="font-bold">No, Without, Intact(온전함), Unremarkable(특이 이상 없음)</span> 같은 표현이 함께 쓰여 정상 상태임을 확인해 준 항목일 가능성이 높습니다.
                      </p>
                    </div>
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2 pt-2">
                    {analysis.negatedFindings.map(({ term, sourceClauses }) => (
                      <div
                        key={term.id}
                        className="rounded-2xl border border-emerald-200 bg-white p-3.5 text-xs space-y-1"
                      >
                        <p className="font-bold text-emerald-900 flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                          {term.koreanName} ({term.englishTerm})
                        </p>
                        <p className="font-mono text-[11px] text-slate-500 break-words">
                          원문: {sourceClauses[0]}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      )}

      {/* 3. 종이 판독지 환자용 부위별 검색 및 전체 48개 용어 사전 (SSR 색인 포함) */}
      <section
        id="mri-dictionary-section"
        ref={dictionaryRef}
        className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6 scroll-mt-20"
      >
        <div>
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
            종이 결과지 직접 찾기 · 전체 {MRI_TERMS.length}개 사전
          </span>
          <h2 className="mt-2 text-xl sm:text-2xl font-black text-slate-900">
            2단계. 부위별 단골 MRI 용어 직접 검색 및 사전
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
            복사, 붙여넣기가 어려운 종이 판독지를 보고 계신다면 아래 단골 영단어 버튼을 누르거나 알파벳 앞글자(예: meniscus, slap, hnp, stenosis)만 입력해 바로 뜻을 확인하세요.
          </p>
        </div>

        {/* 자주 나오는 단골 MRI 단어 빠른 선택 칩 */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-slate-700">
            자주 적히는 단골 MRI 단어 빠른 선택 (여러 개 선택 가능)
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_CHIPS.map((chip) => {
              const active = selectedChipIds.includes(chip.termId);
              return (
                <button
                  key={chip.termId}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleQuickChip(chip.termId)}
                  className={`min-h-[38px] rounded-full border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    active
                      ? "border-teal-600 bg-teal-600 text-white shadow-xs"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-300 hover:bg-teal-50/50"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
            {selectedChipIds.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedChipIds([])}
                className="min-h-[38px] rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 transition cursor-pointer"
              >
                선택 해제 ({selectedChipIds.length})
              </button>
            )}
          </div>
        </div>

        {/* <search> 시맨틱 검색 및 라디오 부위 필터 */}
        <search className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-4">
          <form
            onSubmit={(e) => e.preventDefault()}
            aria-label="MRI 판독 용어 사전 검색 및 부위 필터"
            className="space-y-4"
          >
            <fieldset className="space-y-2">
              <legend className="text-xs sm:text-sm font-bold text-slate-800">
                검사 부위 선택
              </legend>
              <div className="flex flex-wrap gap-2 pt-0.5">
                {REGION_FILTER_OPTIONS.map((opt) => {
                  const checked = regionFilter === opt.value;
                  return (
                    <label
                      key={opt.value}
                      className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-bold transition ${
                        checked
                          ? "border-teal-600 bg-teal-50 text-teal-900"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="mriRegionFilter"
                        value={opt.value}
                        checked={checked}
                        onChange={() => {
                          setRegionFilter(opt.value);
                          setSelectedChipIds([]);
                        }}
                        className="h-4 w-4 accent-teal-600"
                      />
                      <span>{opt.label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="mri-term-search" className="text-xs sm:text-sm font-bold text-slate-800">
                영문 약어 또는 한글 병명 검색
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  id="mri-term-search"
                  name="q"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="search"
                  placeholder="예: meniscus, effusion, supraspinatus, slap, hnp, stenosis, 골수 부종"
                  className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
                />
              </div>
            </div>
          </form>
        </search>

        {/* 부위별 4대 묶음 아코디언 목록 (무릎 / 어깨 / 척추 / 공통 등급) */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500 px-1">
            <span>검색 조건에 맞는 MRI 용어: 총 {filteredTerms.length}개</span>
            <span>부위 묶음을 눌러 펼친 뒤 궁금한 용어의 해설을 확인하세요</span>
          </div>

          {filteredTerms.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-600">
              일치하는 MRI 용어가 없습니다. 검색어를 줄이거나 부위 필터를 &lsquo;전체&rsquo;로 바꾸어 다시 확인해 보세요.
            </div>
          ) : (
            <div className="space-y-3.5">
              {REGION_GROUP_META.map((group) => {
                const groupTerms = filteredTerms.filter((t) => t.region === group.region);
                if (groupTerms.length === 0) return null;

                const isActivelyFiltered =
                  regionFilter !== "all" ||
                  searchQuery.trim().length > 0 ||
                  selectedChipIds.length > 0;

                const autoExpandTermDetail =
                  searchQuery.trim().length > 0 || selectedChipIds.length > 0;

                return (
                  <details
                    key={`${group.region}-${isActivelyFiltered ? "open" : "folded"}`}
                    open={isActivelyFiltered ? true : undefined}
                    className={`group/region rounded-3xl border bg-slate-50/50 transition open:bg-white open:shadow-xs ${group.cardBorder}`}
                  >
                    <summary className="flex cursor-pointer list-none flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between rounded-3xl hover:bg-slate-50 transition">
                      <div className="space-y-1 pr-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-extrabold ${group.badgeClass}`}
                          >
                            {groupTerms.length}개 용어
                          </span>
                          <h3 className="text-base sm:text-lg font-black text-slate-900">
                            {group.title}
                          </h3>
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          {group.preview}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 self-start sm:self-center items-center rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-extrabold text-teal-700 group-open/region:bg-slate-100 group-open/region:text-slate-600">
                        <span className="group-open/region:hidden">
                          목록 펼쳐보기 ({groupTerms.length}) +
                        </span>
                        <span className="hidden group-open/region:inline">목록 접기 −</span>
                      </span>
                    </summary>

                    <div className="border-t border-slate-100 p-4 sm:p-5 space-y-2.5">
                      {groupTerms.map((term) => {
                        const badge = getUrgencyBadge(term.urgencyLevel);
                        return (
                          <details
                            key={`${term.id}-${autoExpandTermDetail ? "exp" : "col"}`}
                            open={autoExpandTermDetail ? true : undefined}
                            className="group/term rounded-2xl border border-slate-200 bg-white transition open:border-teal-300 open:shadow-xs"
                          >
                            <summary className="flex cursor-pointer list-none flex-col gap-1.5 p-4 sm:flex-row sm:items-center sm:justify-between hover:bg-slate-50/70 rounded-2xl">
                              <div className="space-y-1 pr-2">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span
                                    className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${badge.className}`}
                                  >
                                    {badge.label}
                                  </span>
                                </div>
                                <p className="text-sm sm:text-base font-extrabold text-slate-900">
                                  {term.koreanName}
                                </p>
                                <p className="text-xs font-mono font-semibold text-teal-700">
                                  {term.englishTerm}
                                </p>
                              </div>
                              <span className="inline-flex shrink-0 items-center text-xs font-bold text-teal-700 group-open/term:text-slate-500">
                                <span className="group-open/term:hidden">해설 펼치기 +</span>
                                <span className="hidden group-open/term:inline">접기 −</span>
                              </span>
                            </summary>

                            <div className="border-t border-slate-100 px-4 pb-5 pt-4 space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                              <p className="font-bold text-slate-900 bg-slate-50 rounded-xl p-3">
                                쉬운 뜻: {term.plainSummary}
                              </p>
                              <p>{term.doctorNote}</p>
                              <p className="text-amber-900 bg-amber-50/60 border border-amber-200/70 rounded-xl p-3">
                                <span className="font-bold">주의 동작:</span> {term.avoidAndAction}
                              </p>
                              <p className="text-indigo-950 bg-indigo-50/60 border border-indigo-200/70 rounded-xl p-3">
                                <span className="font-bold">진료실 추천 질문:</span> &ldquo;{term.clinicQuestion}&rdquo;
                              </p>

                              <div className="flex flex-wrap gap-2 pt-1">
                                {term.relatedLinks.map((link) => (
                                  <Link
                                    key={link.href}
                                    href={link.href}
                                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 hover:border-teal-400 hover:bg-teal-50/50 hover:text-teal-800 transition"
                                  >
                                    <span
                                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold border ${getLinkBadgeStyle(
                                        link.badge
                                      )}`}
                                    >
                                      {link.badge}
                                    </span>
                                    <span>{link.label}</span>
                                    <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </details>
                        );
                      })}
                    </div>
                  </details>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
