"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

interface QuickNavItem {
  slug: string;
  shortName: string;
  count: number;
}

export default function RehabPartQuickNav({
  items,
  currentSlug,
}: {
  items: QuickNavItem[];
  currentSlug: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const active = activeRef.current;
    if (!container || !active) return;

    const targetLeft =
      active.offsetLeft - container.clientWidth / 2 + active.offsetWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "auto",
    });
  }, [currentSlug]);

  return (
    <nav aria-label="다른 관절 재활 루틴 바로가기" className="relative mb-6">
      <div
        ref={containerRef}
        className="flex items-center gap-2 overflow-x-auto pb-1.5 scroll-smooth [-webkit-overflow-scrolling:touch]"
      >
        {items.map((item) => {
          const isCurrent = item.slug === currentSlug;
          return (
            <Link
              key={item.slug}
              ref={isCurrent ? activeRef : undefined}
              href={`/tools/rehab-routine/${item.slug}/`}
              aria-current={isCurrent ? "page" : undefined}
              className={`inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition ${
                isCurrent
                  ? "bg-teal-600 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-teal-700"
              }`}
            >
              {item.shortName} ({item.count})
            </Link>
          );
        })}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[40px] w-6 bg-gradient-to-l from-white/95 to-transparent sm:hidden"
      />
    </nav>
  );
}
