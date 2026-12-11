"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

interface WindowWithGtag extends Window {
  gtag?: (...args: unknown[]) => void;
}

function updateGoogleConsent(granted: boolean) {
  if (typeof window === "undefined") return;
  const status = granted ? "granted" : "denied";
  const win = window as WindowWithGtag;
  if (typeof win.gtag === "function") {
    win.gtag("consent", "update", {
      ad_storage: status,
      ad_user_data: status,
      ad_personalization: status,
      analytics_storage: status,
    });
  }
}

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if the user has already consented
    const saved = localStorage.getItem("cookieConsent");
    if (!saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsVisible(true);
    } else if (saved === "essential_only") {
      updateGoogleConsent(false);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    document.documentElement.dataset.cookieBannerOpen = isVisible ? "true" : "false";
    window.dispatchEvent(new CustomEvent("cookie-banner-visibility", { detail: { open: isVisible } }));
  }, [isVisible]);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "true");
    updateGoogleConsent(true);
    setIsVisible(false);
    window.dispatchEvent(new CustomEvent("cookie-consent-updated"));
  };

  const handleDismiss = () => {
    localStorage.setItem("cookieConsent", "essential_only");
    updateGoogleConsent(false);
    setIsVisible(false);
    window.dispatchEvent(new CustomEvent("cookie-consent-updated"));
  };

  const handleReject = () => {
    localStorage.setItem("cookieConsent", "essential_only");
    updateGoogleConsent(false);
    setIsVisible(false);
    window.dispatchEvent(new CustomEvent("cookie-consent-updated"));
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-3 sm:p-5 pb-20 sm:pb-5 pointer-events-none print:hidden">
      <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white/95 p-3.5 sm:p-5 shadow-2xl backdrop-blur-md pointer-events-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-600">
            <Cookie className="h-4 w-4" />
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-xs sm:text-sm flex items-center gap-1.5">
              <Cookie className="h-3.5 w-3.5 text-teal-600 sm:hidden" />
              쿠키 수집 및 개인정보 보호 안내
            </h4>
            <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-slate-500">
              본 사이트는 방문 통계 분석과 맞춤형 광고 제공을 위해 쿠키를 사용합니다. 원하지 않으시면 필수 쿠키만 허용할 수 있으며, 자세한 거부 방법은{" "}
              <Link href="/privacy/" className="text-teal-600 underline hover:text-teal-800">
                개인정보처리방침
              </Link>
              에서 확인하실 수 있습니다.
            </p>
          </div>
        </div>
        
        <div className="flex shrink-0 items-center gap-2 w-full sm:w-auto">
          <button
            onClick={handleReject}
            className="flex-1 sm:flex-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-600 transition-all hover:bg-slate-100"
          >
            필수 쿠키만 허용
          </button>
          <button
            onClick={handleAccept}
            className="flex-1 sm:flex-none rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white transition-all hover:bg-teal-700 shadow-sm shadow-teal-600/20"
          >
            모두 동의
          </button>
          <button
            onClick={handleDismiss}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
            aria-label="닫기"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
