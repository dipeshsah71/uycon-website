"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Download,
  Filter,
  Sparkles,
} from "lucide-react";
import type { PublicContent } from "@/lib/db";
import { UI_DICT, pickText } from "@/lib/i18n";
import type { FocusCategory } from "@/types/cms";
import { AnimatedCounter } from "./AnimatedCounter";
import { useLanguage } from "./LanguageProvider";
import { NepalInteractiveMap } from "./NepalInteractiveMap";
import { PageHeader } from "./PageHeader";
import { PlaceholderBadge } from "./PlaceholderBadge";
import { StoriesAndTestimonialsSection } from "./StoriesAndTestimonialsSection";

export function ImpactDashboardClient({ content }: { content: PublicContent }) {
  const { lang } = useLanguage();
  const [catFilter, setCatFilter] = useState<FocusCategory | "all">("all");
  const stats = content.impact_stats;

  const filteredPrograms = content.programs.filter(
    (p) => catFilter === "all" || p.category === catFilter
  );
  const impactReports = content.documents.filter((d) =>
    ["project_report", "annual_report", "audit_report"].includes(d.category)
  );

  const overviewItems = [
    { label: pickText(UI_DICT.stats.projects, lang), value: stats.total_projects },
    { label: pickText(UI_DICT.stats.programs, lang), value: stats.total_programs },
    {
      label: pickText(UI_DICT.stats.benefited, lang),
      value: stats.people_benefited,
      suffix: stats.people_benefited_suffix ?? "+",
    },
    { label: pickText(UI_DICT.stats.volunteers, lang), value: stats.volunteers_engaged },
    { label: pickText(UI_DICT.stats.communities, lang), value: stats.communities_reached },
    { label: pickText(UI_DICT.stats.partnerships, lang), value: stats.partnerships_established },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        badge={lang === "ne" ? "प्रभाव र जवाफदेहिता" : "Measured Impact"}
        title={lang === "ne" ? "हाम्रो प्रभाव ड्यासबोर्ड" : "Our Impact Dashboard"}
        subtitle={
          lang === "ne"
            ? "प्रमाणित परियोजना नतिजा, भौगोलिक पहुँच, सफलताका कथा र प्रभाव प्रतिवेदनहरू।"
            : "Project-wise outcomes, verified geographic reach across Nepal, consent-verified community stories, and downloadable impact reports."
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-16">
        {/* Impact Overview */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h2 className="font-display text-2xl font-bold text-[#1ABBCD]">
              {lang === "ne" ? "प्रभाव सारांश" : "Impact Overview"}
            </h2>
            {stats.is_verified ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-[#159EAC]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {lang === "ne" ? "प्रमाणीकरण सम्पन्न" : "Verified Organizational Metrics"}
              </span>
            ) : (
              <PlaceholderBadge label={pickText(stats.verification_note, lang)} />
            )}
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {overviewItems.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-2xs"
              >
                <div className="font-display text-3xl font-extrabold text-[#1ABBCD]">
                  <AnimatedCounter value={item.value} />
                  {"suffix" in item && item.suffix ? item.suffix : ""}
                </div>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter + Project Impact */}
        <div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-display text-2xl font-bold text-[#1ABBCD]">
              {lang === "ne" ? "परियोजना अनुसार प्रभाव" : "Project-Wise Impact"}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="h-4 w-4 text-slate-400" />
              {(["all", "education", "awareness", "health", "environment"] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCatFilter(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                      catFilter === cat
                        ? "bg-[#159EAC] text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPrograms.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#1ABBCD]/8 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-[#1ABBCD]">
                      {p.category}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {p.district}
                    </span>
                  </div>
                  {p.is_placeholder && (
                    <div className="mt-2">
                      <PlaceholderBadge />
                    </div>
                  )}
                  <h3 className="mt-2 font-display text-lg font-bold text-[#1ABBCD]">
                    {pickText(p.title, lang)}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    {pickText(p.outcomes, lang)}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">
                    {lang === "ne" ? "लाभग्राही:" : "Beneficiaries:"}
                  </span>
                  <span className="font-bold text-[#159EAC]">
                    {p.is_verified
                      ? p.beneficiaries_count.toLocaleString()
                      : lang === "ne"
                      ? "प्रमाणीकरण प्रतीक्षारत"
                      : "Pending Verification"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Geographic Impact */}
        <div>
          <h2 className="font-display text-2xl font-bold text-[#1ABBCD] mb-2">
            {lang === "ne" ? "भौगोलिक प्रभाव (नेपाल नक्सा)" : "Geographic Impact Across Nepal"}
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            {lang === "ne"
              ? "प्रमाणित जिल्ला र नगरपालिका स्तरका गतिविधिहरू नक्सामा हेर्नुहोस्।"
              : "Interactive map showing verified UYCON program districts and municipalities."}
          </p>
          <NepalInteractiveMap locations={content.map_locations} />
        </div>

        {/* Success Stories & Verified Testimonials */}
        <div className="-mx-4 sm:-mx-6">
          <StoriesAndTestimonialsSection
            stories={content.success_stories}
            testimonials={content.testimonials}
          />
        </div>

        {/* Impact Reports */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#D49A2A]" />
            <h2 className="font-display text-2xl font-bold text-[#1ABBCD]">
              {lang === "ne" ? "प्रभाव प्रतिवेदनहरू डाउनलोड" : "Download Impact Reports"}
            </h2>
          </div>
          {impactReports.length === 0 ? (
            <p className="mt-3 text-sm text-slate-600">
              {lang === "ne"
                ? "UYCON आफ्नो स्थापना वर्ष (२०८३/८४ वि.सं.) मा रहेकोले औपचारिक वार्षिक तथा लेखापरीक्षण प्रभाव प्रतिवेदन पहिलो आर्थिक वर्ष समाप्त भएपछि यहाँ उपलब्ध गराइनेछ।"
                : "UYCON is currently in its founding fiscal year (2083/84 B.S.). Formal annual impact and audit reports will be available for download after the close of our inaugural fiscal year."}
            </p>
          ) : (
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {impactReports.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div>
                    <p className="text-sm font-bold text-[#1ABBCD]">
                      {pickText(doc.title, lang)}
                    </p>
                    <p className="text-xs text-slate-500">
                      {doc.fiscal_year} • {doc.publication_date}
                    </p>
                  </div>
                  <a
                    href={doc.file_url}
                    download
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#159EAC] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0F8591]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>PDF</span>
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
