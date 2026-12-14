"use client";

import React from "react";
import { Info } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function PlaceholderBadge({ label }: { label?: string }) {
  const { lang } = useLanguage();
  const defaultLabel =
    lang === "ne"
      ? "नमूना टेम्प्लेट — प्रशासक पोर्टलमा अद्यावधिक गर्नुहोस्"
      : "Placeholder Template — Update in Admin CMS";
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">
      <Info className="h-3 w-3 shrink-0" />
      <span>{label || defaultLabel}</span>
    </span>
  );
}
