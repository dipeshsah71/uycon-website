"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, CheckCircle2, MapPin, Users } from "lucide-react";
import { pickText } from "@/lib/i18n";
import type { ProgramItem } from "@/types/cms";
import { useLanguage } from "./LanguageProvider";
import { PageHeader } from "./PageHeader";
import { PlaceholderBadge } from "./PlaceholderBadge";

export function ProgramDetailClient({ program }: { program: ProgramItem }) {
  const { lang } = useLanguage();

  return (
    <div className="bg-white">
      <PageHeader
        badge={program.category}
        title={pickText(program.title, lang)}
        subtitle={pickText(program.summary, lang)}
        breadcrumbLabel={program.district}
      />

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-8">
        <Link
          href={`/what-we-do/${program.category}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1ABBCD] hover:text-[#159EAC]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === "ne" ? "फर्कनुहोस्" : "Back to Focus Area"}</span>
        </Link>

        {program.is_placeholder && (
          <div>
            <PlaceholderBadge />
          </div>
        )}

        <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-md">
          <img
            src={program.image_url || "/images/focus-education.jpg"}
            alt={pickText(program.title, lang)}
            className={`h-80 w-full object-cover ${
              program.image_position || "object-center"
            }`}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex items-start gap-2.5">
            <MapPin className="h-5 w-5 text-[#159EAC] mt-0.5" />
            <div>
              <span className="block text-xs text-slate-500">
                {lang === "ne" ? "स्थान" : "Location"}
              </span>
              <span className="text-sm font-bold text-[#1ABBCD]">
                {program.location}
              </span>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Calendar className="h-5 w-5 text-[#D49A2A] mt-0.5" />
            <div>
              <span className="block text-xs text-slate-500">
                {lang === "ne" ? "अवधि" : "Timeline"}
              </span>
              <span className="text-sm font-bold text-[#1ABBCD]">
                {program.start_date === program.end_date || !program.end_date
                  ? program.start_date
                  : `${program.start_date} — ${program.end_date}`}
              </span>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Users className="h-5 w-5 text-[#1ABBCD] mt-0.5" />
            <div>
              <span className="block text-xs text-slate-500">
                {lang === "ne" ? "प्रमाणित लाभग्राही" : "Verified Beneficiaries"}
              </span>
              <span className="text-sm font-bold text-[#1ABBCD]">
                {program.is_verified
                  ? program.beneficiaries_count.toLocaleString()
                  : lang === "ne"
                  ? "प्रमाणीकरण प्रतीक्षारत"
                  : "Pending verification"}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#1ABBCD]">
            {lang === "ne" ? "कार्यक्रम विवरण" : "Program Overview"}
          </h2>
          <p className="text-base leading-relaxed text-slate-700">
            {pickText(program.description, lang)}
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-[#1ABBCD]">
            <CheckCircle2 className="h-5 w-5 text-[#159EAC]" />
            <span>{lang === "ne" ? "नतिजा र उपलब्धि" : "Verified Outcomes"}</span>
          </h3>
          <p className="mt-2 text-sm text-slate-700">
            {pickText(program.outcomes, lang)}
          </p>
        </div>
      </section>
    </div>
  );
}
