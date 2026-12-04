"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  Copy,
  Check,
  RotateCcw,
  Clock,
  ShieldCheck,
  BookOpen,
  Lightbulb,
} from "lucide-react";
import { SURGERY_PROTOCOLS, type SurgeryProtocol, type RehabPhase } from "@/lib/rehabProtocols";

const STORAGE_KEY = "barun_rehab_timeline_v1";

interface PlainDateLike {
  year: number;
  month: number;
  day: number;
}

interface TemporalPlainDateApi {
  from: (val: string | PlainDateLike) => {
    year: number;
    month: number;
    day: number;
    until: (other: unknown, opts: { largestUnit: "days" }) => { days: number };
    add: (dur: { days: number }) => { year: number; month: number; day: number };
  };
}

interface TemporalGlobal {
  PlainDate: TemporalPlainDateApi;
  Now: {
    plainDateISO: () => { year: number; month: number; day: number };
  };
}

function getNativeTemporal(): TemporalGlobal | null {
  if (typeof globalThis !== "undefined" && "Temporal" in globalThis) {
    const t = (globalThis as unknown as { Temporal?: TemporalGlobal }).Temporal;
    if (t && t.PlainDate && t.Now) return t;
  }
  return null;
}

function parseIsoDate(iso: string): PlainDateLike | null {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  return { year, month, day };
}

function getTodayPlainDate(): PlainDateLike {
  const temporal = getNativeTemporal();
  if (temporal) {
    const now = temporal.Now.plainDateISO();
    return { year: now.year, month: now.month, day: now.day };
  }
  const d = new Date();
  return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() };
}

function formatPlainDateIso(d: PlainDateLike): string {
  return `${d.year}-${String(d.month).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`;
}

function formatKoreanDate(d: PlainDateLike): string {
  return `${d.year}년 ${d.month}월 ${d.day}일`;
}

function diffDays(startIso: string, end: PlainDateLike): number | null {
  const parsed = parseIsoDate(startIso);
  if (!parsed) return null;

  const temporal = getNativeTemporal();
  if (temporal) {
    try {
      const a = temporal.PlainDate.from(startIso);
      const b = temporal.PlainDate.from(end);
      return a.until(b, { largestUnit: "days" }).days;
    } catch {
      // Fallback below
    }
  }

  const startUtc = Date.UTC(parsed.year, parsed.month - 1, parsed.day);
  const endUtc = Date.UTC(end.year, end.month - 1, end.day);
  return Math.round((endUtc - startUtc) / 86400000);
}

function addDaysToIso(startIso: string, daysToAdd: number): PlainDateLike | null {
  const parsed = parseIsoDate(startIso);
  if (!parsed) return null;

  const temporal = getNativeTemporal();
  if (temporal) {
    try {
      const a = temporal.PlainDate.from(startIso).add({ days: daysToAdd });
      return { year: a.year, month: a.month, day: a.day };
    } catch {
      // Fallback below
    }
  }

  const dt = new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day + daysToAdd));
  return {
    year: dt.getUTCFullYear(),
    month: dt.getUTCMonth() + 1,
    day: dt.getUTCDate(),
  };
}

function getRelativeIsoDate(offsetDays: number): string {
  const today = getTodayPlainDate();
  const shifted = addDaysToIso(formatPlainDateIso(today), offsetDays);
  return shifted ? formatPlainDateIso(shifted) : formatPlainDateIso(today);
}

interface CalculatedResult {
  protocol: SurgeryProtocol;
  surgeryDateIso: string;
  daysElapsed: number;
  currentWeek: number;
  activePhase: RehabPhase | null;
  activePhaseIndex: number;
  nextPhase: RehabPhase | null;
  daysToNextPhase: number | null;
  stitchRemovalDate: PlainDateLike | null;
}

export default function RehabTimelineCalculator() {
  const [selectedPart, setSelectedPart] = useState<"무릎" | "어깨">("무릎");
  const [surgeryId, setSurgeryId] = useState<string>(SURGERY_PROTOCOLS[0].id);
  const [surgeryDate, setSurgeryDate] = useState<string>("");
  const [dateError, setDateError] = useState<string>("");
  const [result, setResult] = useState<CalculatedResult | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const dateInputRef = useRef<HTMLInputElement>(null);
  const resultSectionRef = useRef<HTMLDivElement>(null);

  const kneeProtocols = SURGERY_PROTOCOLS.filter((p) => p.part === "무릎");
  const shoulderProtocols = SURGERY_PROTOCOLS.filter((p) => p.part === "어깨");
  const visibleProtocols = selectedPart === "무릎" ? kneeProtocols : shoulderProtocols;

  const handlePartChange = (part: "무릎" | "어깨") => {
    setSelectedPart(part);
    const list = part === "무릎" ? kneeProtocols : shoulderProtocols;
    const firstId = list[0]?.id || SURGERY_PROTOCOLS[0].id;
    setSurgeryId(firstId);
    if (surgeryDate && parseIsoDate(surgeryDate) && result) {
      runCalculation(firstId, surgeryDate, false);
    }
  };

  const computeResult = (targetSurgeryId: string, targetDateIso: string): CalculatedResult | null => {
    const protocol = SURGERY_PROTOCOLS.find((p) => p.id === targetSurgeryId);
    if (!protocol) return null;

    const today = getTodayPlainDate();
    const days = diffDays(targetDateIso, today);
    if (days === null) return null;

    const currentWeek = days >= 0 ? Math.floor(days / 7) + 1 : 0;
    let activePhaseIndex = -1;
    let activePhase: RehabPhase | null = null;

    if (days >= 0) {
      activePhaseIndex = protocol.phases.findIndex(
        (ph) => days >= ph.minDay && (ph.maxDay === null || days <= ph.maxDay)
      );
      if (activePhaseIndex === -1) {
        activePhaseIndex = protocol.phases.length - 1;
      }
      activePhase = protocol.phases[activePhaseIndex];
    }

    const nextPhase =
      days < 0
        ? protocol.phases[0]
        : activePhaseIndex >= 0 && activePhaseIndex < protocol.phases.length - 1
        ? protocol.phases[activePhaseIndex + 1]
        : null;

    const daysToNextPhase =
      days < 0
        ? Math.abs(days)
        : nextPhase
        ? Math.max(0, nextPhase.minDay - days)
        : null;

    const stitchRemovalDate = addDaysToIso(targetDateIso, protocol.stitchRemovalDay);

    return {
      protocol,
      surgeryDateIso: targetDateIso,
      daysElapsed: days,
      currentWeek,
      activePhase,
      activePhaseIndex,
      nextPhase,
      daysToNextPhase,
      stitchRemovalDate,
    };
  };

  // 이전 방문 시 저장된 수술 정보 복원
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as { surgeryId?: string; surgeryDate?: string };
          if (parsed.surgeryId && parsed.surgeryDate) {
            const calc = computeResult(parsed.surgeryId, parsed.surgeryDate);
            if (calc) {
              setSelectedPart(calc.protocol.part);
              setSurgeryId(parsed.surgeryId);
              setSurgeryDate(parsed.surgeryDate);
              setResult(calc);
            }
          }
        }
      } catch {
        // localStorage unavailable
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const runCalculation = (targetSurgeryId: string, targetDateIso: string, scrollIntoView: boolean) => {
    if (!targetDateIso || !parseIsoDate(targetDateIso)) {
      setDateError("수술 날짜(또는 수술 예정일)를 정확히 입력해 주세요.");
      dateInputRef.current?.focus();
      return;
    }

    const calc = computeResult(targetSurgeryId, targetDateIso);
    if (!calc) {
      setDateError("유효한 날짜 형식이 아닙니다. 다시 선택해 주세요.");
      dateInputRef.current?.focus();
      return;
    }

    setDateError("");
    setResult(calc);
    setStatusMessage(
      calc.daysElapsed < 0
        ? `${calc.protocol.shortName} 수술 예정일까지 ${Math.abs(calc.daysElapsed)}일 남았습니다.`
        : `${calc.protocol.shortName} 수술 후 ${calc.daysElapsed}일차(${calc.currentWeek}주차), ${calc.activePhase?.label ?? ""} 결과가 계산되었습니다.`
    );

    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ surgeryId: targetSurgeryId, surgeryDate: targetDateIso })
      );
    } catch {
      // ignore storage errors
    }

    if (scrollIntoView) {
      window.requestAnimationFrame(() => {
        resultSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCalculation(surgeryId, surgeryDate, true);
  };

  const handleQuickPreset = (offsetDays: number) => {
    const presetDate = getRelativeIsoDate(offsetDays);
    setSurgeryDate(presetDate);
    setDateError("");
    runCalculation(surgeryId, presetDate, false);
  };

  const handleReset = () => {
    setSurgeryDate("");
    setDateError("");
    setResult(null);
    setStatusMessage("입력한 재활 계산 기록이 초기화되었습니다.");
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleCopySummary = async () => {
    if (!result) return;
    const header =
      result.daysElapsed < 0
        ? `[바른관절 헬프센터] ${result.protocol.name} 수술 D-${Math.abs(result.daysElapsed)}일 (수술 예정일: ${result.surgeryDateIso})`
        : `[바른관절 헬프센터] ${result.protocol.name} 수술 후 ${result.daysElapsed}일차 (${result.currentWeek}주차) — ${result.activePhase?.label}`;
    const body =
      result.daysElapsed < 0
        ? `수술 전 준비:\n- ${result.protocol.prehabTips.join("\n- ")}`
        : `현재 목표: ${result.activePhase?.goal}\n권장 운동:\n- ${result.activePhase?.allowed.join("\n- ")}\n주의·금지:\n- ${result.activePhase?.forbidden.join("\n- ")}`;
    const footer = `자세히 보기: https://cholinus-exerciseismedicine.com/tools/rehab-timeline/`;
    const fullText = `${header}\n\n${body}\n\n${footer}`;

    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setStatusMessage("내 재활 단계 요약이 클립보드에 복사되었습니다.");
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatusMessage("복사 권한을 확인할 수 없습니다. 화면을 캡처해 보관해 주세요.");
    }
  };

  return (
    <div className="space-y-8">
      {/* 입력 폼 카드 */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <h2 id="rehab-calc-heading" className="text-lg sm:text-xl font-bold text-slate-900 mb-1">
          수술 부위(무릎 · 어깨)와 날짜를 입력하세요
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mb-4">
          오늘 날짜를 기준으로 수술 후 경과 일수·주차와 현재 단계의 권장·금지 운동을 바로 계산합니다. 입력 정보는 서버로 전송되지 않으며 내 기기에만 저장됩니다.
        </p>

        {/* 무릎·어깨 전용 범위 안내 배지 */}
        <div className="mb-6 rounded-2xl border border-teal-100 bg-teal-50/60 px-4 py-3 text-xs sm:text-sm text-teal-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span>
            현재 <span className="font-bold">무릎 수술({kneeProtocols.length}종) · 어깨 수술({shoulderProtocols.length}종) 전용</span> 계산기입니다. 척추·발목 등 타 부위 수술은 진료실 준비 요약표를 이용해 주세요.
          </span>
          <Link
            href="/tools/clinic-prep/"
            className="shrink-0 font-bold text-teal-700 hover:underline"
          >
            진료실 요약표 →
          </Link>
        </div>

        <form onSubmit={handleSubmit} aria-labelledby="rehab-calc-heading" noValidate className="space-y-6">
          {/* 0. 무릎 vs 어깨 부위 구분 선택 */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-bold text-slate-800">
              1. 수술 부위 선택 <span aria-hidden="true" className="text-rose-500">*</span>
            </legend>
            <div className="grid grid-cols-2 gap-3 pt-1">
              {(["무릎", "어깨"] as const).map((part) => {
                const isSelected = selectedPart === part;
                const count = part === "무릎" ? kneeProtocols.length : shoulderProtocols.length;
                return (
                  <label
                    key={part}
                    className={`flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 px-4 py-3 text-sm sm:text-base font-bold transition ${
                      isSelected
                        ? part === "무릎"
                          ? "border-teal-600 bg-teal-50 text-teal-800 shadow-xs"
                          : "border-orange-500 bg-orange-50 text-orange-800 shadow-xs"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="surgeryPart"
                      value={part}
                      checked={isSelected}
                      onChange={() => handlePartChange(part)}
                      className="sr-only"
                    />
                    <span>{part} 수술</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${
                        isSelected
                          ? part === "무릎"
                            ? "bg-teal-600 text-white"
                            : "bg-orange-500 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {count}종
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="grid gap-5 sm:grid-cols-2">
            {/* 수술 종류 선택 */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="surgery-type" className="text-sm font-bold text-slate-800">
                2. {selectedPart} 수술 종류 <span aria-hidden="true" className="text-rose-500">*</span>
              </label>
              <select
                id="surgery-type"
                name="surgeryType"
                value={surgeryId}
                onChange={(e) => {
                  const nextId = e.target.value;
                  setSurgeryId(nextId);
                  if (surgeryDate && parseIsoDate(surgeryDate) && result) {
                    runCalculation(nextId, surgeryDate, false);
                  }
                }}
                required
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base font-medium text-slate-900 shadow-xs focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
              >
                {visibleProtocols.map((protocol) => (
                  <option key={protocol.id} value={protocol.id}>
                    {protocol.name}
                  </option>
                ))}
              </select>
              <span className="text-xs text-slate-500">
                {selectedPart === "무릎"
                  ? "전방·후방십자인대, 인공관절, 반월상연골판 봉합·절제술 중 선택하세요."
                  : "회전근개 봉합술, 관절와순(방카르트), 관절막 유리술(오십견), 어깨 인공관절 중 선택하세요."}
              </span>
            </div>

            {/* 수술 날짜 입력 */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="surgery-date" className="text-sm font-bold text-slate-800">
                3. 수술 날짜 (또는 수술 예정일) <span aria-hidden="true" className="text-rose-500">*</span>
              </label>
              <input
                ref={dateInputRef}
                type="date"
                id="surgery-date"
                name="surgeryDate"
                value={surgeryDate}
                onChange={(e) => {
                  setSurgeryDate(e.target.value);
                  if (dateError) setDateError("");
                }}
                required
                aria-invalid={dateError ? "true" : undefined}
                aria-describedby="surgery-date-help"
                className={`min-h-[48px] w-full min-w-0 max-w-full appearance-none rounded-xl border px-4 py-2.5 text-base font-medium text-slate-900 shadow-xs focus:outline-none focus:ring-2 ${
                  dateError
                    ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/30"
                    : "border-slate-300 focus:border-teal-600 focus:ring-teal-500/30"
                }`}
              />
              <span
                id="surgery-date-help"
                className={`text-xs ${dateError ? "font-semibold text-rose-600" : "text-slate-500"}`}
              >
                {dateError || "수술 예정일(미래 날짜)을 넣으면 수술 전 준비(Pre-hab) 가이드를 보여줍니다."}
              </span>
            </div>
          </div>

          {/* 빠른 예시 버튼 */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-semibold text-slate-500 mr-1">빠른 체험:</span>
            <button
              type="button"
              onClick={() => handleQuickPreset(7)}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 transition"
            >
              수술 1주 전(예정)
            </button>
            <button
              type="button"
              onClick={() => handleQuickPreset(-10)}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 transition"
            >
              수술 10일차
            </button>
            <button
              type="button"
              onClick={() => handleQuickPreset(-28)}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 transition"
            >
              수술 4주차
            </button>
            <button
              type="button"
              onClick={() => handleQuickPreset(-70)}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 transition"
            >
              수술 10주차
            </button>
          </div>

          {/* 제출 / 초기화 버튼 */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-2xl bg-teal-600 px-6 py-3 text-base font-bold text-white shadow-sm hover:bg-teal-700 transition cursor-pointer"
            >
              <Calendar className="h-5 w-5" aria-hidden="true" />
              내 재활 주차 계산하기
            </button>
            {result && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                초기화
              </button>
            )}
          </div>
        </form>
      </section>

      {/* 스크린 리더용 상태 알림 */}
      <div role="status" aria-live="polite" className="sr-only">
        {statusMessage}
      </div>

      {/* 계산 결과 영역 */}
      {result && (
        <div ref={resultSectionRef} className="space-y-6 scroll-mt-24">
          {/* 결과 요약 배너 */}
          <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 p-6 sm:p-8 text-white shadow-md">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 border border-teal-400/30 px-3 py-1 text-xs font-semibold text-teal-200">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {result.protocol.name}
                </span>
                {result.daysElapsed < 0 ? (
                  <>
                    <h2 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight">
                      수술 예정일까지 D-{Math.abs(result.daysElapsed)}일
                    </h2>
                    <p className="mt-2 text-sm text-slate-300">
                      수술 전 사전 준비(Pre-hab) 단계입니다. 수술 후 초기 회복을 앞당길 준비 사항을 확인하세요.
                    </p>
                  </>
                ) : (
                  <>
                    <h2 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight">
                      수술 후 {result.daysElapsed}일차 · {result.currentWeek}주차
                    </h2>
                    <p className="mt-1.5 text-base font-bold text-teal-300">
                      현재 단계: {result.activePhase?.label} ({result.activePhase?.weekRange})
                    </p>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-white/10 border border-white/20 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-teal-300" aria-hidden="true" />
                    요약 복사됨
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    내 일정 요약 복사
                  </>
                )}
              </button>
            </div>

            {/* 주요 마일스톤 3칸 카드 */}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
                <p className="text-xs font-medium text-slate-300">실밥 제거 예상일 (2주차)</p>
                <p className="mt-1 text-sm sm:text-base font-bold text-white">
                  {result.stitchRemovalDate ? formatKoreanDate(result.stitchRemovalDate) : "-"}
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
                <p className="text-xs font-medium text-slate-300">보조기 착용 원칙</p>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-white leading-snug">
                  {result.protocol.braceGuide}
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
                <p className="text-xs font-medium text-slate-300">
                  {result.nextPhase ? "다음 재활 단계까지" : "외래 정기 점검"}
                </p>
                <p className="mt-1 text-sm sm:text-base font-bold text-teal-300">
                  {result.nextPhase && result.daysToNextPhase !== null
                    ? result.daysElapsed < 0
                      ? `수술까지 ${result.daysToNextPhase}일`
                      : `약 ${result.daysToNextPhase}일 후 (${result.nextPhase.label.split("·")[0].trim()})`
                    : "최종 유지·복귀 단계"}
                </p>
              </div>
            </div>
          </section>

          {/* 수술 전(Pre-hab) 또는 현재 단계 상세 카드 */}
          {result.daysElapsed < 0 ? (
            <section className="rounded-3xl border border-teal-200 bg-white p-6 sm:p-8 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
                <CheckCircle2 className="h-5 w-5 text-teal-600" aria-hidden="true" />
                수술 전 미리 준비하면 회복이 빨라지는 3가지
              </h3>
              <ul className="space-y-3 text-sm text-slate-700">
                {result.protocol.prehabTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 rounded-2xl bg-teal-50/60 p-4">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-600 text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-slate-500">
                권장 외래 일정: {result.protocol.followUpSchedule}
              </p>
            </section>
          ) : (
            result.activePhase && (
              <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <span className="text-xs font-bold text-teal-600">지금 이 시기의 핵심 목표</span>
                  <h3 className="mt-1 text-lg sm:text-xl font-extrabold text-slate-900">
                    {result.activePhase.goal}
                  </h3>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {/* 권장 운동·생활 */}
                  <div className="rounded-2xl border border-teal-100 bg-teal-50/40 p-5">
                    <h4 className="text-sm font-bold text-teal-800 flex items-center gap-1.5 mb-3">
                      <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0" aria-hidden="true" />
                      지금 해도 되는 운동 · 생활 수칙
                    </h4>
                    <ul className="space-y-2.5 text-sm text-slate-700">
                      {result.activePhase.allowed.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 leading-relaxed">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-600 shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 주의·금지 동작 */}
                  <div className="rounded-2xl border border-rose-100 bg-rose-50/40 p-5">
                    <h4 className="text-sm font-bold text-rose-800 flex items-center gap-1.5 mb-3">
                      <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" aria-hidden="true" />
                      지금 절대 피해야 할 동작
                    </h4>
                    <ul className="space-y-2.5 text-sm text-slate-700">
                      {result.activePhase.forbidden.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 leading-relaxed">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 원장님 임상 팁 */}
                <div className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-4 sm:p-5 flex items-start gap-3">
                  <Lightbulb className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-sm text-slate-700 leading-relaxed">
                    <span className="font-bold text-amber-900">전문의 임상 팁: </span>
                    {result.activePhase.tip}
                  </div>
                </div>
              </section>
            )
          )}

          {/* 전체 재활 타임라인 로드맵 */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-5">
              <Clock className="h-5 w-5 text-teal-600" aria-hidden="true" />
              {result.protocol.shortName} 전체 재활 타임라인
            </h3>
            <ol className="space-y-3">
              {result.protocol.phases.map((phase, idx) => {
                const isActive = idx === result.activePhaseIndex;
                const isDone = result.daysElapsed >= 0 && idx < result.activePhaseIndex;
                return (
                  <li
                    key={phase.id}
                    aria-current={isActive ? "step" : undefined}
                    className={`rounded-2xl border p-4 sm:p-5 transition ${
                      isActive
                        ? "border-teal-500 bg-teal-50/50 shadow-xs"
                        : isDone
                        ? "border-slate-200 bg-slate-50/70 opacity-80"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            isActive
                              ? "bg-teal-600 text-white"
                              : isDone
                              ? "bg-slate-300 text-slate-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {isActive ? "현재 단계" : isDone ? "완료" : "예정"}
                        </span>
                        <span className="text-sm sm:text-base font-bold text-slate-900">
                          {phase.label}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-slate-500">
                        {phase.weekRange}
                      </span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {phase.goal}
                    </p>
                  </li>
                );
              })}
            </ol>
            <p className="mt-4 text-xs text-slate-500">
              권장 외래 일정: {result.protocol.followUpSchedule}
            </p>
          </section>

          {/* 이 수술의 원장님 상세 브리핑 바로가기 */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
              <BookOpen className="h-5 w-5 text-teal-600" aria-hidden="true" />
              {result.protocol.shortName} 맞춤 정형외과 브리핑
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {result.protocol.relatedGuides.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 hover:border-teal-400 hover:bg-teal-50/40 transition"
                >
                  <span className="text-sm font-bold text-slate-800 group-hover:text-teal-700 leading-snug">
                    {guide.title}
                  </span>
                  <ChevronRight
                    className="h-4 w-4 text-slate-400 group-hover:text-teal-600 shrink-0 transition group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* 의학적 안내 및 응급 중단 기준 */}
      <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
        <p className="font-bold text-slate-800 mb-1.5">
          의학적 안내 및 즉시 병원 방문이 필요한 증상 (Red Flags)
        </p>
        <p>
          본 계산기는 일반적인 정형외과 수술 재활 프로토콜을 바탕으로 제작된 참고용 안내 도구입니다.
          수술 시 동반 손상(연골·인대 동시 봉합 등)이나 개인 회복 속도에 따라 주치의의 처방이 다를 수 있으므로,
          항상 집도의의 개별 지침을 최우선으로 따르세요. 수술 부위의 심한 열감·고름·지속적 발열(38도 이상),
          갑작스러운 극심한 통증·종아리 부종, 감각 저하가 나타나면 운동을 즉시 중단하고 병원에 연락하시기 바랍니다.
        </p>
      </aside>
    </div>
  );
}
