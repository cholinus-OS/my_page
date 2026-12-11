"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const BLOCKED_PATH_PREFIXES = [
  "/404",
  "/privacy",
  "/terms",
  "/disclaimer",
  "/contact",
  "/break",
  "/books",
];

const BLOCKED_QUERY_KEYS = ["search", "category"];

export default function AdSenseScript() {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID || "ca-pub-6115967537685539";
  const pathnameFromRouter = usePathname();

  useEffect(() => {
    if (!adsenseId || typeof window === "undefined") return;

    const evaluate = () => {
      const pathname = (pathnameFromRouter || window.location.pathname).toLowerCase();
      const isBlockedPath = BLOCKED_PATH_PREFIXES.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
      );

      const params = new URLSearchParams(window.location.search);
      const hasBlockedQuery = BLOCKED_QUERY_KEYS.some((key) => params.has(key));

      let isRejected = false;
      try {
        isRejected = window.localStorage.getItem("cookieConsent") === "essential_only";
      } catch {
        isRejected = false;
      }

      const existing = document.querySelector(
        `script[src^="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]`
      );

      if (isBlockedPath || hasBlockedQuery || isRejected) {
        if (existing) existing.remove();
        return;
      }

      if (existing) return;

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`;
      script.crossOrigin = "anonymous";
      document.head.appendChild(script);
    };

    evaluate();
    window.addEventListener("popstate", evaluate);
    window.addEventListener("cookie-consent-updated", evaluate);
    return () => {
      window.removeEventListener("popstate", evaluate);
      window.removeEventListener("cookie-consent-updated", evaluate);
    };
  }, [adsenseId, pathnameFromRouter]);

  return null;
}
