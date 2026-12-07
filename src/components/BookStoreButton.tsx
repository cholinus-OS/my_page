"use client";

import { ExternalLink, ShoppingBag } from "lucide-react";

declare global {
  interface Window {
    gtag?: (
      command: string,
      eventName: string,
      params?: Record<string, string | number | boolean>
    ) => void;
  }
}

interface BookStoreButtonProps {
  url: string;
  storeName: string;
  formatLabel?: string;
  bookSlug: string;
  bookTitle: string;
  placement: "home" | "books_list" | "book_detail_top" | "book_detail_bottom" | "about";
  variant?: "primary" | "dark" | "outline";
  className?: string;
  label?: string;
}

export default function BookStoreButton({
  url,
  storeName,
  formatLabel,
  bookSlug,
  bookTitle,
  placement,
  variant = "primary",
  className = "",
  label,
}: BookStoreButtonProps) {
  const handleClick = () => {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "click_book_store", {
        book_slug: bookSlug,
        book_title: bookTitle,
        store_name: storeName,
        placement,
      });
    }
  };

  const baseStyle =
    "inline-flex items-center justify-center gap-2 rounded-xl font-bold transition active:scale-[0.99] whitespace-nowrap";

  const variantStyle =
    variant === "primary"
      ? "bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-md shadow-amber-500/20 px-5 py-3 text-sm"
      : variant === "dark"
      ? "bg-slate-900 hover:bg-slate-800 text-white shadow-md shadow-slate-900/15 px-5 py-3 text-sm"
      : "border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 px-4 py-2.5 text-sm";

  const defaultLabel = formatLabel
    ? `${storeName} ${formatLabel} 보러가기`
    : `${storeName}에서 구매하기`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`${baseStyle} ${variantStyle} ${className}`}
    >
      <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label ?? defaultLabel}</span>
      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
