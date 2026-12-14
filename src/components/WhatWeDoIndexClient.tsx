"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, HeartPulse, Megaphone, Trees } from "lucide-react";
import type { PublicContent } from "@/lib/db";
import { pickText } from "@/lib/i18n";
import type { FocusCategory } from "@/types/cms";
import { useLanguage } from "./LanguageProvider";
import { PageHeader } from "./PageHeader";

const ICONS: Record<FocusCategory, React.ComponentType<{ className?: string }>> = {
  education: BookOpen,
  awareness: Megaphone,
  health: HeartPulse,
  environment: Trees,
};

export function WhatWeDoIndexClient({ content }: { content: PublicContent }) {
  const { lang } = useLanguage();

  return (
    <div className="bg-white">
      <PageHeader
        badge={lang === "ne" ? "कार्यक्षेत्र" : "Programmatic Pillars"}
        title={lang === "ne" ? "हाम्रा कार्यहरू" : "What We Do"}
        subtitle={
          lang === "ne"
            ? "शिक्षा, सचेतना, स्वास्थ्य र वातावरण गरी चार मुख्य स्तम्भमार्फत समुदायमा सकारात्मक परिवर्तन।"
            : "UYCON drives holistic, youth-led community transformation across four specialized thematic pillars: Education, Awareness, Health, and Environment."
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-10">
        <div className="grid gap-8 md:grid-cols-2">
          {content.focus_areas.map((area) => {
            const Icon = ICONS[area.slug] || BookOpen;
            const relatedCount = content.programs.filter(
              (p) => p.category === area.slug
            ).length;
            return (
              <div
                key={area.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={area.banner_image}
                    alt={pickText(area.title, lang)}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1ABBCD]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 flex items-center gap-3 text-white">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#159EAC]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-bold">
                        {pickText(area.title, lang)}
                      </h2>
                      <p className="text-xs text-slate-200">
                        {relatedCount}{" "}
                        {lang === "ne" ? "कार्यक्रम अभिलेख" : "Program Records"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {pickText(area.introduction, lang)}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                      {area.activities.slice(0, 4).map((act, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#159EAC]" />
                          <span>{pickText(act, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <Link
                      href={`/what-we-do/${area.slug}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#1ABBCD] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#149AA9]"
                    >
                      <span>
                        {lang === "ne"
                          ? `${pickText(area.title, lang)} पृष्ठ हेर्नुहोस्`
                          : `Explore ${pickText(area.title, lang)}`}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
