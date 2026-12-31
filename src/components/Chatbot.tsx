"use client";

import React, { useState, useEffect, useRef } from "react";
import chatData from "../../chat-data.json";

interface ChatMessage {
  sender: "user" | "bot";
  text: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: "bot", text: "바른관절 헬프센터 안내 도우미입니다. 아래 자주 묻는 질문을 선택하거나 궁금한 내용을 입력해 주세요." }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleQuestionClick = (question: string, answer: string) => {
    setMessages((prev) => [...prev, { sender: "user", text: question }]);

    setTimeout(() => {
      setMessages((prev) => [...prev, { sender: "bot", text: answer }]);
    }, 300);
  };

  const handleSendMessage = () => {
    const trimmed = inputValue.trim();
    if (!trimmed || isLoading) return;

    setMessages((prev) => [...prev, { sender: "user", text: trimmed }]);
    setInputValue("");
    setIsLoading(true);

    setTimeout(() => {
      const query = trimmed.toLowerCase();
      let answer = "안내 도우미에서 바로 찾지 못한 내용입니다. 상단 '자가진단' 또는 '질환 사전' 메뉴를 확인하시거나, cholinus@naver.com으로 문의해 주세요.";

      if (query.includes("mri") || query.includes("판독") || query.includes("결과지") || query.includes("해석") || query.includes("영문")) {
        answer = "상단 'MRI 해석기' 메뉴(/tools/mri-decoder/)에 병원에서 받은 무릎·어깨·척추 MRI 판독지 문장을 붙여넣으시면 정상 문맥(No tear, Intact)과 52개 핵심 용어의 쉬운 뜻, 비수술·수술 판단 기준, 진료실 추천 질문을 무료로 확인하실 수 있습니다.";
      } else if (query.includes("블로그") || query.includes("소개") || query.includes("누구")) {
        answer = "바른관절 헬프센터는 조형준 정형외과 전문의가 최신 임상 근거를 바탕으로 척추·관절 질환 정보와 재활 운동 가이드를 정리하는 교육 플랫폼입니다.";
      } else if (query.includes("업데이트") || query.includes("주기") || query.includes("언제")) {
        answer = "매주 우리 몸 사용 설명서, 센터장 브리핑, 주간 뉴스레터가 정기 발행됩니다.";
      } else if (query.includes("루틴") || query.includes("신호등") || query.includes("셀프") || query.includes("따라") || query.includes("운동")) {
        answer = "상단 '셀프 재활' 메뉴(/tools/rehab-routine/)에서 목·흉추·어깨·허리·고관절·무릎·발목·손목·기본 헬스 머신까지 85개 재활 동작을 일러스트, 버티기 타이머, 통증 신호등 자가 체크와 함께 무료로 따라 하실 수 있습니다.";
      } else if (query.includes("정보") || query.includes("제공") || query.includes("무슨")) {
        answer = "30가지 주요 관절·척추 질환 사전, 부위별 1분 자가진단, 무릎·어깨·척추 MRI 판독지 쉬운 해석기, 관절별 통증 신호등 셀프 재활 루틴, 수술 후 재활 주차 계산기, 진료실 1장 요약표, 전문의 재활 브리핑을 제공합니다.";
      } else if (query.includes("문의") || query.includes("이메일") || query.includes("연락") || query.includes("상담")) {
        answer = "사이트 관련 문의는 공식 이메일 cholinus@naver.com으로 보내주시면 확인 후 답변드립니다. (개별 의료 진단은 가까운 정형외과 내원이 필요합니다.)";
      }

      setMessages((prev) => [...prev, { sender: "bot", text: answer }]);
      setIsLoading(false);
    }, 500);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-white shadow-lg ring-2 ring-teal-500/40 transition-all duration-300 hover:scale-105 active:scale-95 print:hidden ${isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100'}`}
        aria-label="사이트 안내 도우미 열기"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/chatbot-character.png" alt="안내 도우미 아이콘" className="h-8 w-8 sm:h-10 sm:w-10 rounded-full object-cover" />
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="바른관절 안내 도우미"
          className="fixed inset-0 z-50 flex flex-col bg-slate-100 shadow-2xl md:inset-auto md:bottom-6 md:right-6 md:h-[480px] md:w-[350px] md:rounded-2xl md:border md:border-slate-200"
        >
        <div className="flex items-center justify-between bg-teal-600 px-4 py-3 text-white md:rounded-t-2xl">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/chatbot-character.png" alt="안내 도우미" className="h-8 w-8 rounded-full bg-white object-cover ring-2 ring-white/30" />
            <div>
              <h3 className="font-semibold text-sm">바른관절 안내 도우미</h3>
              <p className="text-[11px] text-teal-100">자주 묻는 질문 · 메뉴 안내</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-teal-100 transition-colors hover:text-white"
            aria-label="안내 도우미 닫기"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="border-b border-amber-200 bg-amber-50 px-3.5 py-2 text-[11px] leading-snug text-amber-900">
          안내 도우미의 답변은 일반 참고 정보이며 의학적 진단이나 처방을 대신하지 않습니다. 통증 악화, 감각 저하, 근력 약화 등 응급·경고 증상이 있으면 즉시 전문의 진료를 받으셔야 합니다.
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender !== 'user' && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src="/chatbot-character.png" alt="안내 도우미 프로필" className="h-7 w-7 flex-shrink-0 rounded-full bg-white object-cover shadow-xs" />
              )}
              <div
                className={`max-w-[78%] rounded-2xl px-3.5 py-2 text-sm shadow-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-teal-600 text-white rounded-tr-sm'
                    : 'bg-white text-slate-800 border border-slate-200 rounded-tl-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-end gap-2 justify-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/chatbot-character.png" alt="로딩" className="h-7 w-7 flex-shrink-0 rounded-full bg-white object-cover shadow-xs" />
              <div className="rounded-2xl rounded-tl-sm bg-white border border-slate-200 px-4 py-2.5 shadow-xs">
                <div className="flex items-center gap-1">
                  <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:0ms]"></span>
                  <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:150ms]"></span>
                  <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:300ms]"></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="border-t border-slate-200 bg-white p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:rounded-b-2xl md:pb-3">
          <p className="mb-2 text-xs font-semibold text-slate-500">
            자주 묻는 질문
          </p>
          <div className="flex flex-col gap-1.5 overflow-y-auto max-h-[88px] pr-1 mb-3" style={{ scrollbarWidth: 'thin' }}>
            {chatData.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleQuestionClick(item.question, item.answer)}
                className="rounded-xl border border-teal-100 bg-teal-50/70 px-3 py-1.5 text-left text-xs text-teal-800 transition-colors hover:bg-teal-100"
              >
                {item.question}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="궁금한 키워드를 입력하세요..."
              disabled={isLoading}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-teal-500 focus:bg-white disabled:opacity-50"
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !inputValue.trim()}
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white transition-colors hover:bg-teal-700 disabled:opacity-40"
              aria-label="전송"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </button>
          </div>
        </div>
        </div>
      )}
    </>
  );
}
