"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function PageHeader({
  badge,
  title,
  subtitle,
  breadcrumbLabel,
}: {
  badge?: string;
  title: string;
  subtitle?: string;
  breadcrumbLabel?: string;
}) {
  const { lang } = useLanguage();
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#1ABBCD] via-[#17AAC0] to-[#1294A4] py-14 sm:py-16 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-center gap-1.5 text-xs text-white/85 mb-3">
          <Link href="/" className="hover:text-white">
            {lang === "ne" ? "गृहपृष्ठ" : "Home"}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-white font-semibold">
            {breadcrumbLabel || title}
          </span>
        </div>
        {badge && (
          <span className="inline-block rounded-full bg-white/20 border border-white/30 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white mb-3">
            {badge}
          </span>
        )}
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/95">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
