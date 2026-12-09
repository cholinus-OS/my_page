"use client";

import { useEffect } from "react";

const BLOCKED_PATH_PREFIXES = [
  "/404",
  "/privacy",
  "/terms",
  "/disclaimer",
  "/contact",
  "/break",
];

const BLOCKED_QUERY_KEYS = ["search", "category"];

export default function AdSenseScript() {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID || "ca-pub-6115967537685539";

  useEffect(() => {
    if (!adsenseId || typeof window === "undefined") return;

    const pathname = window.location.pathname.toLowerCase();
    const isBlockedPath = BLOCKED_PATH_PREFIXES.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    );
    if (isBlockedPath) return;

    const params = new URLSearchParams(window.location.search);
    const hasBlockedQuery = BLOCKED_QUERY_KEYS.some((key) => params.has(key));
    if (hasBlockedQuery) return;

    const scriptSrc = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`;
    if (document.querySelector(`script[src^="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]`)) {
      return;
    }

    const script = document.createElement("script");
    script.async = true;
    script.src = scriptSrc;
    script.crossOrigin = "anonymous";
    document.head.appendChild(script);
  }, [adsenseId]);

  return null;
}
