"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ClipboardList,
  Printer,
  Copy,
  Check,
  RotateCcw,
  AlertTriangle,
  HelpCircle,
  BookOpen,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

const BODY_PARTS = [
  "무릎",
  "어깨",
  "허리",
  "목",
  "고관절·엉덩이",
  "발목·발바닥",
  "손목·손가락",
  "팔꿈치",
] as const;

const SIDES = ["오른쪽", "왼쪽", "양쪽 모두", "가운데·해당 없음"] as const;

const DURATIONS = [
  "갑자기 다침 (외상 직후)",
  "1주 미만",
  "1-4주",
  "1-3개월",
  "3개월 이상 (만성)",
] as const;

const SYMPTOM_OPTIONS = [
  "밤에 쑤시거나 통증 때문에 잠에서 깸",
  "아침에 일어나면 30분 이상 뻣뻣함",
  "계단 오르내리기·앉았다 일어날 때 심함",
  "팔을 올리거나 등 뒤로 돌릴 때 걸리고 아픔",
  "팔·다리로 뻗치는 저림 또는 힘 빠짐 동반",
  "관절이 눈에 띄게 붓거나 열감이 느껴짐",
  "움직일 때 '뚝' 소리·걸림·무릎 풀림 느낌",
] as const;

const HISTORY_OPTIONS = [
  "X-ray 촬영 완료",
  "MRI 또는 초음파 검사 완료",
  "소염진통제·근이완제 복용 중(또는 경험)",
  "물리치료·도수치료·체외충격파 경험",
  "관절 주사(연골주사·스테로이드 등) 경험",
  "해당 부위 수술 이력 있음",
] as const;

const MED_OPTIONS = [
  "골다공증 약 또는 주사(프롤리아 등)",
  "혈전용해제·아스피린(항응고제)",
  "당뇨약 또는 다이어트 주사(위고비·마운자로 등)",
  "스테로이드 장기 복용",
  "특이 복용약 없음",
] as const;

function getPainLabel(score: number): string {
  if (score === 0) return "통증 없음 (0점)";
  if (score <= 3) return `가벼운 통증 (${score}/10점)`;
  if (score <= 6) return `일상 불편한 중등도 통증 (${score}/10점)`;
  return `매우 심한 통증 (${score}/10점)`;
}

function getTodayKorean(): string {
  const d = new Date();
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`;
}

export default function ClinicPrepBuilder() {
  const [bodyPart, setBodyPart] = useState<string>("무릎");
  const [side, setSide] = useState<string>("오른쪽");
  const [duration, setDuration] = useState<string>("1-4주");
  const [painScore, setPainScore] = useState<number>(5);
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [histories, setHistories] = useState<string[]>([]);
  const [meds, setMeds] = useState<string[]>([]);
  const [memo, setMemo] = useState<string>("");
  const [generated, setGenerated] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [prefilledFromMri, setPrefilledFromMri] = useState<boolean>(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.sessionStorage.getItem("mri_decoder_clinic_prep_v1");
      if (!raw) return;
      window.sessionStorage.removeItem("mri_decoder_clinic_prep_v1");
      const parsed = JSON.parse(raw) as {
        bodyPart?: string;
        side?: string;
        summaryMemo?: string;
      };
      window.setTimeout(() => {
        if (parsed.bodyPart && (BODY_PARTS as readonly string[]).includes(parsed.bodyPart)) {
          setBodyPart(parsed.bodyPart);
        }
        if (parsed.side && (SIDES as readonly string[]).includes(parsed.side)) {
          setSide(parsed.side);
        }
        setHistories((prev) =>
          prev.includes("MRI 또는 초음파 검사 완료")
            ? prev
            : [...prev, "MRI 또는 초음파 검사 완료"]
        );
        if (parsed.summaryMemo) {
          setMemo(parsed.summaryMemo);
        }
        setPrefilledFromMri(true);
        setStatusMessage("MRI 판독지 해석기에서 부위와 판독 요약이 자동으로 입력되었습니다.");
      }, 0);
    } catch {
      // ignore invalid storage payload
    }
  }, []);

  const toggleItem = (
    item: string,
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (item === "특이 복용약 없음") {
      setter(list.includes(item) ? [] : [item]);
      return;
    }
    const filtered = list.filter((v) => v !== "특이 복용약 없음");
    if (filtered.includes(item)) {
      setter(filtered.filter((v) => v !== item));
    } else {
      setter([...filtered, item]);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setGenerated(true);
    setStatusMessage(`${bodyPart} 진료실 1장 요약표가 생성되었습니다.`);
    window.requestAnimationFrame(() => {
      summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleLoadExample = () => {
    setBodyPart("무릎");
    setSide("오른쪽");
    setDuration("1-3개월");
    setPainScore(6);
    setSymptoms([
      "계단 오르내리기·앉았다 일어날 때 심함",
      "관절이 눈에 띄게 붓거나 열감이 느껴짐",
    ]);
    setHistories([
      "X-ray 촬영 완료",
      "관절 주사(연골주사·스테로이드 등) 경험",
    ]);
    setMeds(["특이 복용약 없음"]);
    setMemo("계단 내려갈 때 시큰거립니다. MRI 촬영이 필요한 단계인지, 주사보다 재활 운동이 먼저인지 궁금합니다.");
    setGenerated(true);
    setStatusMessage("예시 데이터로 진료실 1장 요약표가 생성되었습니다.");
  };

  const handleReset = () => {
    setBodyPart("무릎");
    setSide("오른쪽");
    setDuration("1-4주");
    setPainScore(5);
    setSymptoms([]);
    setHistories([]);
    setMeds([]);
    setMemo("");
    setGenerated(false);
    setPrefilledFromMri(false);
    setStatusMessage("입력 내용이 초기화되었습니다.");
  };

  // 자동 경고(진료 시 우선 강조 포인트)
  const priorityAlerts: string[] = [];
  if (symptoms.some((s) => s.includes("저림"))) {
    priorityAlerts.push("신경 압박·방사통 가능성이 있으므로 저린 범위와 힘 빠짐 시점을 의사에게 먼저 말씀하세요.");
  }
  if (symptoms.some((s) => s.includes("붓거나 열감"))) {
    priorityAlerts.push("관절 내 염증·물 참(삼출액) 가능성이 있으므로 붓기 시작 시점과 최근 발열 여부를 알려 주세요.");
  }
  if (symptoms.some((s) => s.includes("밤에 쑤시거나"))) {
    priorityAlerts.push("야간통은 염증성·회전근개·심부 관절 질환의 중요한 단서입니다.");
  }
  if (painScore >= 8) {
    priorityAlerts.push("통증 강도가 8점 이상으로 높습니다. 일상 보행·수면 제한 정도를 구체적으로 전달하세요.");
  }

  // 맞춤형 추가 질문 자동 생성
  const customQuestions: string[] = [];
  if (histories.some((h) => h.includes("관절 주사"))) {
    customQuestions.push("지금까지 맞은(또는 권하시는) 주사가 연골주사·스테로이드·프롤로 중 어떤 성분이며, 간격·횟수 제한은 어떻게 되나요?");
  }
  if (histories.some((h) => h.includes("MRI"))) {
    customQuestions.push("이전 영상 소견 중 현재 제 실제 통증 부위와 직접 일치하는 원인은 어느 부분인가요?");
  }
  if (meds.some((m) => m.includes("골다공증"))) {
    customQuestions.push("복용·투여 중인 골다공증 약제와 관련해 향후 치과 치료나 시술 시 주의할 타이밍이 있나요?");
  }
  if (meds.some((m) => m.includes("혈전용해제"))) {
    customQuestions.push("혈전용해제(아스피린 등)를 복용 중인데, 주사나 시술 전 일시 중단이 필요한가요?");
  }
  if (histories.some((h) => h.includes("수술 이력"))) {
    customQuestions.push("현재 수술 후 회복 단계에서 허용되는 운동 범위와 절대 피해야 할 동작은 무엇인가요?");
  }
  if (customQuestions.length === 0) {
    customQuestions.push("지금 단계에서 집에서 해도 안전한 운동과 당분간 피해야 할 자세·운동은 무엇인가요?");
  }

  const handleCopyText = async () => {
    const lines = [
      `[정형외과 진료실 1장 요약표 - 바른관절 헬프센터]`,
      `작성일: ${getTodayKorean()}`,
      `1) 통증 부위: ${bodyPart} (${side})`,
      `2) 경과 기간: ${duration}`,
      `3) 통증 강도: ${getPainLabel(painScore)}`,
      `4) 주요 증상: ${symptoms.length > 0 ? symptoms.join(", ") : "별도 체크 없음"}`,
      `5) 기존 검사·치료: ${histories.length > 0 ? histories.join(", ") : "별도 체크 없음"}`,
      `6) 복용 중인 약: ${meds.length > 0 ? meds.join(", ") : "별도 체크 없음"}`,
      memo.trim() ? `7) 전달 메모: ${memo.trim()}` : "",
      "",
      `[진료실 필수 질문 3가지]`,
      `Q1. 저의 정확한 진단명(또는 지금 의심하시는 병)은 무엇인가요?`,
      `Q2. 이 병은 시간이 지나면 어떻게 진행되나요? (자연경과)`,
      `Q3. 재활은 언제부터 시작해서 얼마나 해야 하나요?`,
      ...customQuestions.map((q, i) => `Q${i + 4}. ${q}`),
      "",
      `도구 바로가기: https://cholinus-exerciseismedicine.com/tools/clinic-prep/`,
    ].filter(Boolean);

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setStatusMessage("진료실 1장 요약표가 클립보드에 복사되었습니다.");
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatusMessage("복사 권한을 확인할 수 없습니다. 화면 인쇄 또는 캡처를 이용해 주세요.");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8">
      {/* 입력 폼 (인쇄 시 숨김) */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <h2 id="clinic-prep-heading" className="text-lg sm:text-xl font-bold text-slate-900">
            진료 전 1분 문진 체크
          </h2>
          <button
            type="button"
            onClick={handleLoadExample}
            className="rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs font-bold text-teal-700 hover:bg-teal-100 transition cursor-pointer"
          >
            예시로 미리 보기
          </button>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mb-6">
          입력한 내용은 외부 서버로 전송·저장되지 않으며, 지금 보고 계신 기기 화면에서만 1장 요약표로 정리됩니다.
        </p>

        {prefilledFromMri && (
          <div className="mb-6 rounded-2xl border border-teal-300 bg-teal-50/70 p-4 text-xs sm:text-sm text-teal-950 flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <span className="font-bold">MRI 판독지 해석 내용 자동 연결됨:</span> 불편한 부위, 방향, &lsquo;MRI 검사 완료&rsquo; 이력과 하단 8번 전달 메모에 판독 요약 및 질문이 미리 채워졌습니다. 증상 기간과 통증 강도만 확인하고 요약표를 만들어 보세요.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} aria-labelledby="clinic-prep-heading" className="space-y-6">
          {/* 1. 부위 및 기간 */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="prep-body-part" className="text-sm font-bold text-slate-800">
                1. 가장 불편한 부위 <span aria-hidden="true" className="text-rose-500">*</span>
              </label>
              <select
                id="prep-body-part"
                name="bodyPart"
                value={bodyPart}
                onChange={(e) => setBodyPart(e.target.value)}
                required
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base font-medium text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
              >
                {BODY_PARTS.map((part) => (
                  <option key={part} value={part}>
                    {part}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="prep-duration" className="text-sm font-bold text-slate-800">
                2. 증상이 시작된 기간 <span aria-hidden="true" className="text-rose-500">*</span>
              </label>
              <select
                id="prep-duration"
                name="duration"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                required
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base font-medium text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
              >
                {DURATIONS.map((dur) => (
                  <option key={dur} value={dur}>
                    {dur}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 좌/우 선택 라디오 그룹 */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-bold text-slate-800">
              3. 아픈 방향
            </legend>
            <div className="flex flex-wrap gap-3 pt-1">
              {SIDES.map((s) => (
                <label
                  key={s}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition ${
                    side === s
                      ? "border-teal-600 bg-teal-50 text-teal-800"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="side"
                    value={s}
                    checked={side === s}
                    onChange={() => setSide(s)}
                    className="h-4 w-4 accent-teal-600"
                  />
                  <span>{s}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* 4. 통증 강도 슬라이더 (VAS 0-10) */}
          <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="prep-pain-score" className="text-sm font-bold text-slate-800">
                4. 현재 통증 강도 (0점 없음 ~ 10점 극심함)
              </label>
              <span className="inline-flex items-center rounded-full bg-teal-600 px-3 py-1 text-xs font-bold text-white">
                {getPainLabel(painScore)}
              </span>
            </div>
            <input
              type="range"
              id="prep-pain-score"
              name="painScore"
              min={0}
              max={10}
              step={1}
              value={painScore}
              aria-valuetext={getPainLabel(painScore)}
              onChange={(e) => setPainScore(Number(e.target.value))}
              className="h-10 w-full cursor-pointer accent-teal-600"
            />
            <div className="flex justify-between text-[11px] font-medium text-slate-500">
              <span>0 (없음)</span>
              <span>3 (가벼움)</span>
              <span>5 (중등도)</span>
              <span>8 (심함)</span>
              <span>10 (극심함)</span>
            </div>
          </div>

          {/* 5. 증상 패턴 체크박스 */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-bold text-slate-800">
              5. 해당되는 증상 패턴 (복수 선택 가능)
            </legend>
            <div className="grid gap-2.5 sm:grid-cols-2 pt-1">
              {SYMPTOM_OPTIONS.map((sym) => {
                const checked = symptoms.includes(sym);
                return (
                  <label
                    key={sym}
                    className={`flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm transition ${
                      checked
                        ? "border-teal-600 bg-teal-50/70 font-semibold text-teal-900"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      name="symptoms"
                      value={sym}
                      checked={checked}
                      onChange={() => toggleItem(sym, symptoms, setSymptoms)}
                      className="h-4 w-4 shrink-0 accent-teal-600"
                    />
                    <span className="leading-snug">{sym}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* 6. 기존 검사·치료 이력 */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-bold text-slate-800">
              6. 지금까지 받은 검사 · 치료 이력 (복수 선택)
            </legend>
            <div className="grid gap-2.5 sm:grid-cols-2 pt-1">
              {HISTORY_OPTIONS.map((hist) => {
                const checked = histories.includes(hist);
                return (
                  <label
                    key={hist}
                    className={`flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm transition ${
                      checked
                        ? "border-indigo-500 bg-indigo-50/70 font-semibold text-indigo-900"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      name="histories"
                      value={hist}
                      checked={checked}
                      onChange={() => toggleItem(hist, histories, setHistories)}
                      className="h-4 w-4 shrink-0 accent-indigo-600"
                    />
                    <span className="leading-snug">{hist}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* 7. 복용약 체크 */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-bold text-slate-800">
              7. 의사에게 꼭 알려야 할 복용약 · 주사 (복수 선택)
            </legend>
            <div className="grid gap-2.5 sm:grid-cols-2 pt-1">
              {MED_OPTIONS.map((med) => {
                const checked = meds.includes(med);
                return (
                  <label
                    key={med}
                    className={`flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm transition ${
                      checked
                        ? "border-amber-500 bg-amber-50/70 font-semibold text-amber-950"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      name="meds"
                      value={med}
                      checked={checked}
                      onChange={() => toggleItem(med, meds, setMeds)}
                      className="h-4 w-4 shrink-0 accent-amber-600"
                    />
                    <span className="leading-snug">{med}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* 8. 추가 메모 */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="prep-memo" className="text-sm font-bold text-slate-800">
              8. 의사에게 꼭 전하고 싶은 추가 메모 (선택)
            </label>
            <textarea
              id="prep-memo"
              name="memo"
              rows={3}
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="예: 다음 달 여행 일정이 있습니다. 주사보다 재활 운동으로 먼저 좋아질 수 있는지 알고 싶습니다."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-2xl bg-teal-600 px-6 py-3 text-base font-bold text-white shadow-sm hover:bg-teal-700 transition cursor-pointer"
            >
              <ClipboardList className="h-5 w-5" aria-hidden="true" />
              진료실 1장 요약표 만들기
            </button>
            {generated && (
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

      <div role="status" aria-live="polite" className="sr-only">
        {statusMessage}
      </div>

      {/* 생성된 1장 요약표 (인쇄 시 이 영역이 A4 1장으로 깔끔하게 출력됨) */}
      {generated && (
        <div ref={summaryRef} className="space-y-6 scroll-mt-24">
          {/* 상단 액션 바 (인쇄 시 숨김) */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-900 p-4 text-white print:hidden">
            <p className="text-xs sm:text-sm font-medium text-slate-200">
              진료실에 들어가실 때 휴대폰 화면을 그대로 보여주시거나 1장으로 인쇄해 가져가세요.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopyText}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-white/15 border border-white/20 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-white/25 transition cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-teal-300" aria-hidden="true" />
                    복사 완료
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    카톡·메모장 복사
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-teal-500 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-teal-600 transition cursor-pointer"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                A4 1장 인쇄 / PDF
              </button>
            </div>
          </div>

          {/* 실제 1장 요약표 시트 */}
          <article className="rounded-3xl border-2 border-slate-300 bg-white p-6 sm:p-8 shadow-sm print:rounded-none print:border print:border-slate-400 print:shadow-none print:p-5">
            <header className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-slate-900 pb-4 mb-6">
              <div>
                <p className="text-xs font-bold tracking-wider text-teal-700 uppercase">
                  바른관절 헬프센터 · 정형외과 외래 문진 요약
                </p>
                <h2 className="mt-1 text-xl sm:text-2xl font-black text-slate-900">
                  진료실 준비 1장 요약표
                </h2>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-500">
                작성일: {getTodayKorean()}
              </p>
            </header>

            {/* 핵심 문진 요약 3칸 */}
            <div className="grid gap-3 sm:grid-cols-3 mb-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-500">통증 부위 · 방향</p>
                <p className="mt-1 text-base font-extrabold text-slate-900">
                  {bodyPart} ({side})
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-500">경과 기간</p>
                <p className="mt-1 text-base font-extrabold text-slate-900">{duration}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-500">통증 강도 (VAS)</p>
                <p className="mt-1 text-base font-extrabold text-teal-700">
                  {getPainLabel(painScore)}
                </p>
              </div>
            </div>

            {/* 상세 문진 표 */}
            <div className="overflow-x-auto mb-6">
              <table className="w-full border-collapse text-sm">
                <caption className="sr-only">환자 문진 요약 항목</caption>
                <tbody>
                  <tr className="border-y border-slate-200">
                    <th scope="row" className="w-32 sm:w-40 bg-slate-50 px-3 py-3 text-left font-bold text-slate-700 align-top">
                      주요 증상 패턴
                    </th>
                    <td className="px-3 py-3 text-slate-800 leading-relaxed">
                      {symptoms.length > 0 ? symptoms.join(" · ") : "특이 패턴 체크 없음"}
                    </td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <th scope="row" className="bg-slate-50 px-3 py-3 text-left font-bold text-slate-700 align-top">
                      기존 검사 · 치료
                    </th>
                    <td className="px-3 py-3 text-slate-800 leading-relaxed">
                      {histories.length > 0 ? histories.join(" · ") : "해당 없음"}
                    </td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <th scope="row" className="bg-slate-50 px-3 py-3 text-left font-bold text-slate-700 align-top">
                      복용 약 · 주사
                    </th>
                    <td className="px-3 py-3 text-slate-800 leading-relaxed">
                      {meds.length > 0 ? meds.join(" · ") : "특이 복용약 없음"}
                    </td>
                  </tr>
                  {memo.trim() && (
                    <tr className="border-b border-slate-200">
                      <th scope="row" className="bg-slate-50 px-3 py-3 text-left font-bold text-slate-700 align-top">
                        환자 전달 메모
                      </th>
                      <td className="px-3 py-3 text-slate-800 leading-relaxed whitespace-pre-wrap">
                        {memo.trim()}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* 우선 강조 포인트 (자동 감지 시) */}
            {priorityAlerts.length > 0 && (
              <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50/70 p-4">
                <p className="text-xs sm:text-sm font-bold text-rose-800 flex items-center gap-1.5 mb-2">
                  <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" aria-hidden="true" />
                  진료실 첫 마디로 꼭 강조할 체크 포인트
                </p>
                <ul className="space-y-1 text-xs sm:text-sm text-rose-900/90">
                  {priorityAlerts.map((alert, idx) => (
                    <li key={idx}>• {alert}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* 진료실 필수 질문 3가지 + 맞춤 질문 */}
            <div className="rounded-2xl border border-teal-200 bg-teal-50/40 p-5 mb-6">
              <h3 className="text-sm sm:text-base font-extrabold text-teal-900 flex items-center gap-1.5 mb-3">
                <HelpCircle className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                진료실 문을 나서기 전 꼭 물어볼 질문 (전문의 권장)
              </h3>
              <ol className="space-y-2.5 text-sm text-slate-800">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <span className="font-bold">질문 1 (진단명):</span> &ldquo;저의 정확한 진단명(또는 지금 의심하시는 병)은 무엇인가요?&rdquo;
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <span className="font-bold">질문 2 (자연경과):</span> &ldquo;이 병은 시간이 지나면 어떻게 진행되나요?&rdquo;
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <span className="font-bold">질문 3 (재활 시점):</span> &ldquo;재활은 언제부터 시작해서 얼마나 해야 하나요?&rdquo;
                  </span>
                </li>
                {customQuestions.map((q, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <span className="font-bold text-indigo-900">맞춤 질문 {idx + 1}:</span> &ldquo;{q}&rdquo;
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* 인쇄용 의사 답변 메모칸 */}
            <div className="rounded-2xl border border-dashed border-slate-300 p-4">
              <p className="text-xs font-bold text-slate-600 mb-3">
                진료실 메모 (의사 선생님 진단명 · 다음 외래일 · 주의사항 받아적기)
              </p>
              <div className="space-y-4">
                <div className="border-b border-slate-200 pb-2 text-xs text-slate-400">진단명 / 소견:</div>
                <div className="border-b border-slate-200 pb-2 text-xs text-slate-400">처방 · 재활 시작 시점:</div>
                <div className="border-b border-slate-200 pb-2 text-xs text-slate-400">다음 외래 방문일:</div>
              </div>
            </div>
          </article>

          {/* 관련 브리핑 및 연계 도구 (인쇄 시 숨김) */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm print:hidden">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
              <BookOpen className="h-5 w-5 text-teal-600" aria-hidden="true" />
              진료 전에 함께 읽으면 좋은 전문의 가이드
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                href="/blog/2026-11-30-chapter4-clinic-questions-briefing/"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 hover:border-teal-400 hover:bg-teal-50/40 transition"
              >
                <span className="text-sm font-bold text-slate-800 group-hover:text-teal-700 leading-snug">
                  진료실 들어가기 전 꼭 적어가야 할 질문 3가지
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-teal-600 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/blog/2026-12-02-chapter4-knee-injection-guide/"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 hover:border-teal-400 hover:bg-teal-50/40 transition"
              >
                <span className="text-sm font-bold text-slate-800 group-hover:text-teal-700 leading-snug">
                  무릎 연골주사 vs 스테로이드 vs DNA·프롤로 주사 기준
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-teal-600 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/blog/2026-11-28-chapter4-meniscus-surgery-criteria/"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 hover:border-teal-400 hover:bg-teal-50/40 transition"
              >
                <span className="text-sm font-bold text-slate-800 group-hover:text-teal-700 leading-snug">
                  무릎 반월상연골판 파열, 수술과 재활의 기준
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-teal-600 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/tools/rehab-timeline/"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 hover:border-indigo-400 hover:bg-indigo-50 transition"
              >
                <span className="text-sm font-bold text-indigo-900 group-hover:text-indigo-700 leading-snug">
                  [연계 도구] 수술 후 재활 주차 계산기 바로가기
                </span>
                <ChevronRight className="h-4 w-4 text-indigo-400 group-hover:text-indigo-700 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
