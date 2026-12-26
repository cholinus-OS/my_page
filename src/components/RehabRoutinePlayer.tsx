"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Flame,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Timer,
  Video,
  Image as ImageIcon,
  X,
} from "lucide-react";
import type {
  RehabExercise,
  RehabRoutinePart,
  TrafficLightLevel,
} from "@/data/rehab-routines";

interface ExerciseLog {
  setsDone: number;
  signal?: TrafficLightLevel;
  stopped?: boolean;
}

interface StoredRoutineState {
  date: string;
  streak: number;
  lastCompletedDate?: string;
  logs: Record<string, ExerciseLog>;
}

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const SIGNAL_META: Record<
  TrafficLightLevel,
  {
    label: string;
    shortLabel: string;
    dotClass: string;
    badgeClass: string;
    ringClass: string;
  }
> = {
  green: {
    label: "초록불 · 정상 자극",
    shortLabel: "초록불",
    dotClass: "bg-emerald-500",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    ringClass: "border-emerald-300",
  },
  yellow: {
    label: "노란불 · 강도 조절",
    shortLabel: "노란불",
    dotClass: "bg-amber-400",
    badgeClass: "bg-amber-50 text-amber-900 border-amber-200",
    ringClass: "border-amber-300",
  },
  red: {
    label: "빨간불 · 즉시 중단",
    shortLabel: "빨간불",
    dotClass: "bg-rose-500",
    badgeClass: "bg-rose-50 text-rose-900 border-rose-200",
    ringClass: "border-rose-300",
  },
};

const EMPTY_STORED_STATE: StoredRoutineState = {
  date: "",
  streak: 0,
  logs: {},
};

const routineStoreListeners = new Set<() => void>();
const routineStoreCache = new Map<string, { raw: string | null; parsed: StoredRoutineState }>();

function subscribeRoutineStore(callback: () => void) {
  routineStoreListeners.add(callback);
  const onStorage = () => callback();
  window.addEventListener("storage", onStorage);
  return () => {
    routineStoreListeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getStoredRoutineSnapshot(storageKey: string): StoredRoutineState {
  if (typeof window === "undefined") return EMPTY_STORED_STATE;
  try {
    const raw = window.localStorage.getItem(storageKey);
    const cached = routineStoreCache.get(storageKey);
    if (cached && cached.raw === raw) {
      return cached.parsed;
    }
    const today = getTodayKey();
    let parsedState: StoredRoutineState = { date: today, streak: 0, logs: {} };
    if (raw) {
      const parsed: StoredRoutineState = JSON.parse(raw);
      if (parsed.date === today) {
        parsedState = {
          date: today,
          streak: parsed.streak ?? 0,
          lastCompletedDate: parsed.lastCompletedDate,
          logs: parsed.logs ?? {},
        };
      } else {
        const yesterday = getYesterdayKey();
        parsedState = {
          date: today,
          streak: parsed.lastCompletedDate === yesterday ? parsed.streak : 0,
          lastCompletedDate: parsed.lastCompletedDate,
          logs: {},
        };
      }
    }
    routineStoreCache.set(storageKey, { raw, parsed: parsedState });
    return parsedState;
  } catch {
    return EMPTY_STORED_STATE;
  }
}

function writeStoredRoutineState(storageKey: string, nextState: StoredRoutineState) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(nextState);
    window.localStorage.setItem(storageKey, serialized);
    routineStoreCache.set(storageKey, { raw: serialized, parsed: nextState });
    routineStoreListeners.forEach((listener) => listener());
  } catch {
    // localStorage 접근 불가 시 무시
  }
}

export default function RehabRoutinePlayer({ part }: { part: RehabRoutinePart }) {
  const storageKey = `barun-rehab-routine-${part.slug}-v1`;
  const [mode, setMode] = useState<"all" | "core">("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [mediaTab, setMediaTab] = useState<"image" | "video">("image");

  const storedState = useSyncExternalStore(
    subscribeRoutineStore,
    () => getStoredRoutineSnapshot(storageKey),
    () => EMPTY_STORED_STATE
  );
  const logs = storedState.logs;
  const streak = storedState.streak;
  const lastCompletedDate = storedState.lastCompletedDate;

  // 타이머 상태
  const [timeLeft, setTimeLeft] = useState(part.exercises[0]?.holdSeconds ?? 5);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerFinished, setTimerFinished] = useState(false);

  // 진료 메모 복사 피드백
  const [copiedMemo, setCopiedMemo] = useState(false);

  // 확대 보기 모달 (<dialog closedby="any"> + Safari fallback)
  const zoomDialogRef = useRef<HTMLDialogElement | null>(null);
  const zoomTitleId = useId();

  const exercises = useMemo(() => {
    if (mode === "core") {
      const coreList = part.exercises.filter((ex) => ex.isCore);
      return coreList.length > 0 ? coreList : part.exercises;
    }
    return part.exercises;
  }, [mode, part.exercises]);

  const currentExercise: RehabExercise = exercises[Math.min(activeIndex, exercises.length - 1)];
  const currentLog: ExerciseLog = logs[currentExercise.id] ?? { setsDone: 0 };

  const goToExercise = (nextIdx: number, list: RehabExercise[] = exercises) => {
    const clamped = Math.max(0, Math.min(list.length - 1, nextIdx));
    const target = list[clamped];
    setActiveIndex(clamped);
    setTimeLeft(target?.holdSeconds ?? 5);
    setTimerRunning(false);
    setTimerFinished(false);
    setMediaTab("image");
  };

  const handleChangeMode = (nextMode: "all" | "core") => {
    setMode(nextMode);
    const nextList =
      nextMode === "core"
        ? part.exercises.filter((ex) => ex.isCore)
        : part.exercises;
    const resolved = nextList.length > 0 ? nextList : part.exercises;
    goToExercise(0, resolved);
  };

  // 카운트다운 인터벌
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setTimerRunning(false);
          setTimerFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // <dialog closedby="any"> 미지원 브라우저(Safari 등)용 백드롭 클릭 폴백
  useEffect(() => {
    const dialog = zoomDialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    dialog.addEventListener("click", handleBackdropClick);
    return () => dialog.removeEventListener("click", handleBackdropClick);
  }, []);

  const openZoomModal = () => {
    zoomDialogRef.current?.showModal();
  };

  const closeZoomModal = () => {
    zoomDialogRef.current?.close();
  };

  const handleSelectSignal = (level: TrafficLightLevel) => {
    const existing = logs[currentExercise.id] ?? { setsDone: 0 };
    let nextSets = existing.setsDone;
    let stopped = false;

    if (level === "green") {
      nextSets = Math.min(currentExercise.recommendedSets, existing.setsDone + 1);
    } else if (level === "red") {
      stopped = true;
    }

    const today = getTodayKey();
    const shouldIncrementStreak = level === "green" && lastCompletedDate !== today;

    writeStoredRoutineState(storageKey, {
      date: today,
      streak: shouldIncrementStreak ? streak + 1 : streak,
      lastCompletedDate: shouldIncrementStreak ? today : lastCompletedDate,
      logs: {
        ...logs,
        [currentExercise.id]: {
          setsDone: nextSets,
          signal: level,
          stopped,
        },
      },
    });

    setTimerRunning(false);
    setTimerFinished(false);
    setTimeLeft(currentExercise.holdSeconds);
  };

  const handleResetCurrent = () => {
    const nextLogs = { ...logs };
    delete nextLogs[currentExercise.id];
    writeStoredRoutineState(storageKey, {
      date: getTodayKey(),
      streak,
      lastCompletedDate,
      logs: nextLogs,
    });
    setTimerRunning(false);
    setTimerFinished(false);
    setTimeLeft(currentExercise.holdSeconds);
  };

  const handleResetAllToday = () => {
    writeStoredRoutineState(storageKey, {
      date: getTodayKey(),
      streak,
      lastCompletedDate,
      logs: {},
    });
    goToExercise(0);
  };

  const handleToggleTimer = () => {
    if (timeLeft <= 0) {
      setTimeLeft(currentExercise.holdSeconds);
      setTimerFinished(false);
      setTimerRunning(true);
      return;
    }
    setTimerRunning((r) => !r);
  };

  const handleResetTimer = () => {
    setTimerRunning(false);
    setTimerFinished(false);
    setTimeLeft(currentExercise.holdSeconds);
  };

  // 전체 요약 집계
  const summary = useMemo(() => {
    let greenCount = 0;
    let yellowCount = 0;
    let redCount = 0;
    let completedExercises = 0;
    const yellowItems: RehabExercise[] = [];
    const redItems: RehabExercise[] = [];

    for (const ex of part.exercises) {
      const log = logs[ex.id];
      if (!log?.signal) continue;
      if (log.signal === "green") {
        greenCount += 1;
        if (log.setsDone >= 1) completedExercises += 1;
      } else if (log.signal === "yellow") {
        yellowCount += 1;
        yellowItems.push(ex);
      } else if (log.signal === "red") {
        redCount += 1;
        redItems.push(ex);
      }
    }

    const checkedTotal = greenCount + yellowCount + redCount;
    const progressPercent = Math.round((checkedTotal / part.exercises.length) * 100);

    return {
      greenCount,
      yellowCount,
      redCount,
      completedExercises,
      checkedTotal,
      progressPercent,
      yellowItems,
      redItems,
    };
  }, [logs, part.exercises]);

  const clinicMemoText = useMemo(() => {
    const lines: string[] = [
      `[${part.name} 자가 통증 신호등 기록 - ${getTodayKey()}]`,
    ];
    if (summary.redItems.length > 0) {
      lines.push("■ 빨간불(중단 필요 통증) 발생 동작:");
      for (const item of summary.redItems) {
        lines.push(`- 동작 ${item.order}. ${item.title} (${item.trafficLight.red})`);
      }
    }
    if (summary.yellowItems.length > 0) {
      lines.push("■ 노란불(강도 조절 필요) 동작:");
      for (const item of summary.yellowItems) {
        lines.push(`- 동작 ${item.order}. ${item.title} (${item.trafficLight.yellow})`);
      }
    }
    if (summary.greenCount > 0) {
      lines.push(`■ 초록불(정상 수행) 동작: ${summary.greenCount}개`);
    }
    lines.push("출처: 바른관절 헬프센터 · 정형외과 의사의 진짜 재활 처방전");
    return lines.join("\n");
  }, [part.name, summary]);

  const handleCopyMemo = async () => {
    try {
      await navigator.clipboard.writeText(clinicMemoText);
      setCopiedMemo(true);
      window.setTimeout(() => setCopiedMemo(false), 2200);
    } catch {
      // 클립보드 권한 불가 시 무시
    }
  };

  const timerPercent =
    currentExercise.holdSeconds > 0
      ? Math.round(
          ((currentExercise.holdSeconds - timeLeft) / currentExercise.holdSeconds) * 100
        )
      : 0;

  return (
    <div className="space-y-6">
      {/* 1. 상단 루틴 대시보드 */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => handleChangeMode("all")}
                className={`inline-flex min-h-[40px] items-center rounded-lg px-3.5 py-2 text-xs sm:text-sm font-bold transition ${
                  mode === "all"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                전체 루틴 ({part.exercises.length}동작)
              </button>
              <button
                type="button"
                onClick={() => handleChangeMode("core")}
                className={`inline-flex min-h-[40px] items-center rounded-lg px-3.5 py-2 text-xs sm:text-sm font-bold transition ${
                  mode === "core"
                    ? "bg-white text-teal-700 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                핵심 3동작 (5분)
              </button>
            </div>

            {streak > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-amber-800">
                <Flame className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                {streak}일째 실천 중
              </span>
            )}
          </div>

          {summary.checkedTotal > 0 && (
            <button
              type="button"
              onClick={handleResetAllToday}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 transition"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              오늘 기록 초기화
            </button>
          )}
        </div>

        {/* 진행률 바 */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-700 mb-1.5">
            <span>
              오늘의 신호등 체크: {summary.checkedTotal} / {part.exercises.length}동작
            </span>
            <span className="text-teal-700 font-bold">{summary.progressPercent}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${summary.progressPercent}%` }}
            />
          </div>
        </div>

        {/* 동작 선택 신호등 네비게이터 */}
        <div
          className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2"
          role="tablist"
          aria-label="재활 동작 목록"
        >
          {exercises.map((ex, idx) => {
            const log = logs[ex.id];
            const isActive = idx === activeIndex;
            const dotColor = log?.signal
              ? SIGNAL_META[log.signal].dotClass
              : "bg-slate-300";

            return (
              <button
                key={ex.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goToExercise(idx)}
                className={`flex flex-col items-start gap-1 rounded-2xl border p-2.5 text-left transition ${
                  isActive
                    ? "border-teal-500 bg-teal-50/70 ring-2 ring-teal-500/20"
                    : "border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-white"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`text-[11px] font-extrabold ${
                      isActive ? "text-teal-700" : "text-slate-500"
                    }`}
                  >
                    동작 {ex.order}
                  </span>
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${dotColor}`}
                    aria-label={
                      log?.signal ? SIGNAL_META[log.signal].shortLabel : "미진행"
                    }
                  />
                </div>
                <span className="line-clamp-1 text-xs font-bold text-slate-800">
                  {ex.stage}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. 동작 플레이어 카드 */}
      <article
        className={`rounded-3xl border-2 bg-white shadow-sm overflow-hidden transition-colors ${
          currentLog.signal ? SIGNAL_META[currentLog.signal].ringClass : "border-slate-200"
        }`}
      >
        {/* 카드 헤더 */}
        <div className="border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-7 sm:py-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-teal-600 px-2.5 py-0.5 text-xs font-extrabold text-white">
                동작 {currentExercise.order} / {part.exercises.length}
              </span>
              <span className="inline-flex items-center rounded-full bg-slate-200/80 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                {currentExercise.stage}
              </span>
              {currentLog.signal && (
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${SIGNAL_META[currentLog.signal].badgeClass}`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${SIGNAL_META[currentLog.signal].dotClass}`}
                  />
                  {SIGNAL_META[currentLog.signal].label}
                </span>
              )}
            </div>

            {/* 추후 영상 확장 슬롯: videoUrl이 채워진 동작에서만 탭 노출 */}
            {currentExercise.videoUrl && (
              <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setMediaTab("image")}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 transition ${
                    mediaTab === "image"
                      ? "bg-teal-600 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  일러스트
                </button>
                <button
                  type="button"
                  onClick={() => setMediaTab("video")}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 transition ${
                    mediaTab === "video"
                      ? "bg-teal-600 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Video className="h-3.5 w-3.5" aria-hidden="true" />
                  영상 보기
                </button>
              </div>
            )}
          </div>

          <h2 className="mt-2.5 text-xl sm:text-2xl font-black text-slate-900 leading-snug">
            {currentExercise.title}
          </h2>
          {currentExercise.subtitle && (
            <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600">
              {currentExercise.subtitle}
            </p>
          )}
        </div>

        {/* 일러스트 / 영상 비주얼 영역 */}
        <div className="p-5 sm:p-7 space-y-6">
          {(mediaTab === "video" && currentExercise.videoUrl) || currentExercise.image ? (
            <div className="relative overflow-hidden rounded-2xl border border-amber-100 bg-[#FAF6EC]">
              {mediaTab === "video" && currentExercise.videoUrl ? (
                <div className="aspect-video w-full bg-slate-950">
                  <iframe
                    src={currentExercise.videoUrl}
                    title={`${currentExercise.title} 시연 영상`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                currentExercise.image && (
                  <div className="flex flex-col items-center justify-center p-3 sm:p-5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={currentExercise.image}
                      alt={currentExercise.imageAlt}
                      className="max-h-[380px] w-auto rounded-xl object-contain"
                    />
                    <button
                      type="button"
                      onClick={openZoomModal}
                      className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white/95 border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 shadow-xs hover:bg-white hover:text-teal-700 transition"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      자세 일러스트 크게 보기
                    </button>
                  </div>
                )
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              이 동작은 아래 준비 자세와 실행 동작 가이드를 보며 타이머에 맞춰 천천히 따라 하는 동작입니다.
            </div>
          )}

          {/* 내장 버티기 타이머 + 세트 카운터 */}
          <div className="rounded-2xl border border-teal-200/80 bg-teal-50/50 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white shrink-0">
                  <Timer className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold text-teal-800">
                    {currentExercise.holdLabel}
                  </p>
                  <p className="text-xs text-slate-600">
                    권장: {currentExercise.recommendedReps}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="min-w-[3.5rem] text-center font-mono text-2xl font-black text-slate-900">
                  {timeLeft}초
                </span>
                <button
                  type="button"
                  onClick={handleToggleTimer}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-teal-700 transition"
                >
                  {timerRunning ? (
                    <>
                      <Pause className="h-4 w-4" aria-hidden="true" />
                      일시정지
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" aria-hidden="true" />
                      {timerFinished ? "다시 시작" : "타이머 시작"}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleResetTimer}
                  aria-label="타이머 초기화"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 transition"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white">
              <div
                className="h-full rounded-full bg-teal-500 transition-all duration-300"
                style={{ width: `${timerPercent}%` }}
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-slate-700">
                <span>오늘 완료 세트:</span>
                <div className="flex items-center gap-1">
                  {Array.from({ length: currentExercise.recommendedSets }).map((_, i) => (
                    <span
                      key={i}
                      className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-extrabold ${
                        i < currentLog.setsDone
                          ? "bg-emerald-500 text-white"
                          : "bg-white border border-slate-300 text-slate-400"
                      }`}
                    >
                      {i < currentLog.setsDone ? "✓" : i + 1}
                    </span>
                  ))}
                </div>
                <span className="text-slate-500 font-medium">
                  ({currentLog.setsDone} / {currentExercise.recommendedSets}세트)
                </span>
              </div>

              {timerFinished && (
                <span className="font-bold text-emerald-700">
                  버티기 완료! 아래 통증 신호등으로 몸 상태를 체크해 주세요.
                </span>
              )}
            </div>
          </div>

          {/* 3. 자세 가이드 아코디언 (네이티브 <details> 사용, 비배타적, summary 내 헤딩 미사용) */}
          <div className="space-y-2.5" aria-label="동작 상세 가이드">
            <details
              open
              className="group rounded-2xl border border-slate-200 bg-slate-50/50 open:bg-white transition"
            >
              <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3.5 text-sm font-extrabold text-slate-900 select-none [&::-webkit-details-marker]:hidden">
                <ChevronRight
                  className="h-4 w-4 text-teal-600 transition-transform group-open:rotate-90 shrink-0"
                  aria-hidden="true"
                />
                <span>1. 준비 자세 · 실행 동작</span>
              </summary>
              <div className="border-t border-slate-100 px-4 py-3.5 space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <div>
                  <p className="font-bold text-slate-900 mb-1">준비 자세</p>
                  <ul className="list-disc pl-5 space-y-1">
                    {currentExercise.setup.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-slate-900 mb-1">실행 동작</p>
                  <ul className="list-disc pl-5 space-y-1">
                    {currentExercise.execution.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>

            <details className="group rounded-2xl border border-slate-200 bg-slate-50/50 open:bg-white transition">
              <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3.5 text-sm font-extrabold text-slate-900 select-none [&::-webkit-details-marker]:hidden">
                <ChevronRight
                  className="h-4 w-4 text-teal-600 transition-transform group-open:rotate-90 shrink-0"
                  aria-hidden="true"
                />
                <span>2. 호흡 및 템포</span>
              </summary>
              <div className="border-t border-slate-100 px-4 py-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <ul className="list-disc pl-5 space-y-1">
                  {currentExercise.breathingTempo.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>
            </details>

            <details className="group rounded-2xl border border-rose-200/70 bg-rose-50/30 open:bg-white transition">
              <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3.5 text-sm font-extrabold text-rose-900 select-none [&::-webkit-details-marker]:hidden">
                <ChevronRight
                  className="h-4 w-4 text-rose-600 transition-transform group-open:rotate-90 shrink-0"
                  aria-hidden="true"
                />
                <span>3. 흔한 실수 및 주의사항 (NG)</span>
              </summary>
              <div className="border-t border-rose-100 px-4 py-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <ul className="list-disc pl-5 space-y-1.5">
                  {currentExercise.commonMistakes.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>
            </details>
          </div>

          {/* 4. 핵심 참여 영역: 통증 신호등 자가진단 버튼 */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm sm:text-base font-black text-slate-900">
                  방금 동작, 내 몸의 통증 신호등은 어땠나요?
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  1세트를 마친 뒤 느껴진 감각을 누르면 세트 기록과 맞춤 대처법이 바로 안내됩니다.
                </p>
              </div>
              {currentLog.signal && (
                <button
                  type="button"
                  onClick={handleResetCurrent}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800 underline"
                >
                  이 동작 다시 체크
                </button>
              )}
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3">
              {/* 초록불 */}
              <button
                type="button"
                onClick={() => handleSelectSignal("green")}
                className={`flex flex-col items-start gap-1.5 rounded-2xl border-2 p-3.5 text-left transition ${
                  currentLog.signal === "green"
                    ? "border-emerald-500 bg-emerald-50 shadow-xs"
                    : "border-emerald-200 bg-white hover:border-emerald-400 hover:bg-emerald-50/50"
                }`}
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-800">
                  <span className="h-3 w-3 rounded-full bg-emerald-500" />
                  초록불 (세트 +1 완료)
                </span>
                <span className="text-xs text-slate-700 leading-relaxed">
                  {currentExercise.trafficLight.green}
                </span>
              </button>

              {/* 노란불 */}
              <button
                type="button"
                onClick={() => handleSelectSignal("yellow")}
                className={`flex flex-col items-start gap-1.5 rounded-2xl border-2 p-3.5 text-left transition ${
                  currentLog.signal === "yellow"
                    ? "border-amber-500 bg-amber-50 shadow-xs"
                    : "border-amber-200 bg-white hover:border-amber-400 hover:bg-amber-50/50"
                }`}
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-black text-amber-900">
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  노란불 (강도 조절)
                </span>
                <span className="text-xs text-slate-700 leading-relaxed">
                  {currentExercise.trafficLight.yellow}
                </span>
              </button>

              {/* 빨간불 */}
              <button
                type="button"
                onClick={() => handleSelectSignal("red")}
                className={`flex flex-col items-start gap-1.5 rounded-2xl border-2 p-3.5 text-left transition ${
                  currentLog.signal === "red"
                    ? "border-rose-500 bg-rose-50 shadow-xs"
                    : "border-rose-200 bg-white hover:border-rose-400 hover:bg-rose-50/50"
                }`}
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-black text-rose-900">
                  <span className="h-3 w-3 rounded-full bg-rose-500" />
                  빨간불 (즉시 중단)
                </span>
                <span className="text-xs text-slate-700 leading-relaxed">
                  {currentExercise.trafficLight.red}
                </span>
              </button>
            </div>

            {/* 선택한 신호등에 따른 실시간 피드백 박스 */}
            {currentLog.signal === "green" && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-xs sm:text-sm text-emerald-950">
                    <p className="font-extrabold">
                      잘 수행하고 계십니다! ({currentLog.setsDone}/{currentExercise.recommendedSets}세트 완료)
                    </p>
                    <p className="mt-0.5 text-emerald-800">
                      {currentLog.setsDone < currentExercise.recommendedSets
                        ? "잠시 호흡을 고른 뒤 다음 세트를 이어서 진행하거나, 다음 동작으로 넘어가세요."
                        : "권장 세트를 모두 마쳤습니다. 다음 동작으로 넘어가 루틴을 이어가세요."}
                    </p>
                  </div>
                </div>
                {activeIndex < exercises.length - 1 && (
                  <button
                    type="button"
                    onClick={() => goToExercise(activeIndex + 1)}
                    className="inline-flex shrink-0 items-center justify-center gap-1 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition"
                  >
                    다음 동작으로
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}

            {currentLog.signal === "yellow" && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 space-y-2">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle
                    className="h-5 w-5 text-amber-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-xs sm:text-sm text-amber-950">
                    <p className="font-extrabold">노란불 처방: 강도를 낮추고 범위를 조절하세요</p>
                    <p className="mt-1 font-medium text-amber-900">
                      {currentExercise.trafficLight.yellowAction}
                    </p>
                    <p className="mt-1 text-xs text-amber-800">
                      조절한 뒤에도 불편감이 줄지 않으면 오늘은 이 동작을 쉬고 다음 동작으로 넘어가세요.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {currentLog.signal === "red" && (
              <div className="rounded-2xl border border-rose-300 bg-rose-50 p-4 space-y-3">
                <div className="flex items-start gap-2.5">
                  <ShieldAlert
                    className="h-5 w-5 text-rose-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-xs sm:text-sm text-rose-950">
                    <p className="font-extrabold">빨간불 경고: 이 동작은 즉시 중단하세요</p>
                    <p className="mt-1 text-rose-900">
                      날카로운 통증, 걸림, 열감, 뚝 소리는 조직이 자극받고 있다는 경고 신호입니다. 무리해서 버티지 말고 중단한 뒤 아래 도구로 상태를 점검하거나 전문의 진료를 권합니다.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pl-7">
                  <Link
                    href="/tools/clinic-prep/"
                    className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700 transition"
                  >
                    진료실 준비 1장 요약표
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={part.relatedDiagnosisHref}
                    className="inline-flex items-center gap-1 rounded-xl border border-rose-300 bg-white px-3.5 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 transition"
                  >
                    {part.shortName} 1분 자가진단 확인
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 이전/다음 동작 이동 바 */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => goToExercise(activeIndex - 1)}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              이전 동작
            </button>

            <span className="text-xs font-semibold text-slate-500">
              {activeIndex + 1} / {exercises.length}
            </span>

            <button
              type="button"
              disabled={activeIndex === exercises.length - 1}
              onClick={() => goToExercise(activeIndex + 1)}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-slate-900 bg-slate-900 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              다음 동작
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>

      {/* 5. 오늘의 통증 신호등 리포트 요약 */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              오늘의 {part.shortName} 통증 신호등 리포트
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              각 동작의 신호등을 누르면 오늘 내 관절 상태가 자동으로 정리됩니다.
            </p>
          </div>
          {summary.checkedTotal > 0 && (
            <button
              type="button"
              onClick={handleCopyMemo}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
            >
              {copiedMemo ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  기록 복사 완료
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  진료실 참고용 기록 복사
                </>
              )}
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-center">
            <p className="text-xs font-bold text-emerald-800">초록불 (안전)</p>
            <p className="mt-1 text-2xl font-black text-emerald-700">
              {summary.greenCount}
            </p>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5 text-center">
            <p className="text-xs font-bold text-amber-900">노란불 (조절)</p>
            <p className="mt-1 text-2xl font-black text-amber-700">
              {summary.yellowCount}
            </p>
          </div>
          <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-3.5 text-center">
            <p className="text-xs font-bold text-rose-900">빨간불 (중단)</p>
            <p className="mt-1 text-2xl font-black text-rose-700">
              {summary.redCount}
            </p>
          </div>
        </div>

        {summary.yellowItems.length > 0 && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 text-xs sm:text-sm">
            <p className="font-extrabold text-amber-900 mb-1.5">
              다음 운동 때 강도를 조절해야 할 동작
            </p>
            <ul className="space-y-1 text-amber-950">
              {summary.yellowItems.map((item) => (
                <li key={item.id}>
                  · 동작 {item.order} ({item.title}): {item.trafficLight.yellowAction}
                </li>
              ))}
            </ul>
          </div>
        )}

        {summary.redItems.length > 0 && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4 text-xs sm:text-sm space-y-2">
            <p className="font-extrabold text-rose-900">
              진료 시 의사에게 보여줄 통증 메모 (빨간불 발생)
            </p>
            <ul className="space-y-1 text-rose-950">
              {summary.redItems.map((item) => (
                <li key={item.id}>
                  · 동작 {item.order} ({item.title}): {item.trafficLight.red}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 6. 도서 깊이 보기 안내 배너 */}
      <section className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50/90 via-white to-teal-50/40 p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              정형외과 의사의 진짜 재활 처방전 · {part.bookChapter}
            </span>
            <h2 className="text-lg sm:text-xl font-black text-slate-900">
              왜 이 순서로 움직여야 할까요? 책에는 더 깊은 이야기가 담겨 있습니다
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
              웹 루틴에서는 누구나 바로 따라 할 수 있도록 핵심 동작과 통증 신호등을 모두 공개했습니다.
              다만 내 관절이 왜 자꾸 아픈지, 통증이 반복되는 해부학적 원인과 일상·스포츠 복귀까지 이어지는 전체 회복 설계는 저서 『정형외과 의사의 진짜 재활 처방전』에서 훨씬 깊이 있게 풀어냈습니다.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 shrink-0">
            <Link
              href="/books/real-rehab-prescription/"
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-amber-500 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-slate-950 hover:bg-amber-400 transition"
            >
              책 상세 소개 보기
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="https://ebook-product.kyobobook.co.kr/dig/epd/ebook/E000013913758"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-800 hover:bg-slate-50 transition"
            >
              교보문고 eBook
            </a>
          </div>
        </div>
      </section>

      {/* 일러스트 확대 보기 모달 (<dialog closedby="any"> + Safari 폴백 적용) */}
      <dialog
        ref={zoomDialogRef}
        aria-modal="true"
        aria-labelledby={zoomTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl rounded-3xl border border-slate-200 bg-white p-0 shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-xs"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
          <h3 id={zoomTitleId} className="text-sm sm:text-base font-extrabold text-slate-900">
            동작 {currentExercise.order}. {currentExercise.title}
          </h3>
          <button
            type="button"
            onClick={closeZoomModal}
            aria-label="확대 보기 닫기"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="bg-[#FAF6EC] p-4 flex justify-center overflow-auto max-h-[75dvh]">
          {currentExercise.image && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={currentExercise.image}
              alt={currentExercise.imageAlt}
              className="max-h-[70dvh] w-auto object-contain rounded-xl"
            />
          )}
        </div>
      </dialog>
    </div>
  );
}
