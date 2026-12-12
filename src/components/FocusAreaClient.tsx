"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Download,
  MapPin,
  Target,
} from "lucide-react";
import { pickText } from "@/lib/i18n";
import type {
  FocusAreaContent,
  GalleryItem,
  OfficialDocument,
  ProgramItem,
} from "@/types/cms";
import { useLanguage } from "./LanguageProvider";
import { PlaceholderBadge } from "./PlaceholderBadge";

export function FocusAreaClient({
  area,
  programs,
  gallery,
  documents,
}: {
  area: FocusAreaContent;
  programs: ProgramItem[];
  gallery: GalleryItem[];
  documents: OfficialDocument[];
}) {
  const { lang } = useLanguage();

  return (
    <div className="bg-white">
      {/* Banner */}
      <section className="relative min-h-[340px] flex items-end overflow-hidden bg-[#1ABBCD] text-white">
        <img
          src={area.banner_image}
          alt={pickText(area.title, lang)}
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1ABBCD] via-[#1ABBCD]/60 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 w-full">
          <Link
            href="/what-we-do"
            className="text-xs font-semibold uppercase tracking-wider text-amber-300 hover:underline"
          >
            ← {lang === "ne" ? "सबै कार्यक्षेत्र" : "All Focus Areas"}
          </Link>
          <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-5xl">
            {pickText(area.title, lang)}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-200">
            {pickText(area.short_description, lang)}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-14">
        {/* Intro + Impact Summary */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#1ABBCD]">
              {lang === "ne" ? "परिचय" : "Introduction"}
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              {pickText(area.introduction, lang)}
            </p>
          </div>
          <div className="lg:col-span-5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
            <h3 className="font-display text-lg font-bold text-[#1ABBCD]">
              {lang === "ne" ? "प्रभाव विवरण" : "Impact Overview"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {pickText(area.impact_summary, lang)}
            </p>
            <div className="mt-4">
              <Link
                href="/impact"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#159EAC] hover:underline"
              >
                <span>{lang === "ne" ? "प्रभाव ड्यासबोर्ड हेर्नुहोस्" : "Open Full Impact Dashboard"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Objectives & Activities */}
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-[#1ABBCD]">
              <Target className="h-5 w-5 text-[#159EAC]" />
              <span>{lang === "ne" ? "मुख्य उद्देश्यहरू" : "Key Objectives"}</span>
            </h3>
            <ul className="mt-4 space-y-3">
              {area.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#159EAC]" />
                  <span>{pickText(obj, lang)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="font-display text-xl font-bold text-[#1ABBCD]">
              {lang === "ne" ? "सञ्चालित गतिविधिहरू" : "Core Activities"}
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {area.activities.map((act, idx) => (
                <li
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-white p-3.5 text-sm font-medium text-[#1ABBCD]"
                >
                  {pickText(act, lang)}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Related Projects */}
        <div>
          <h2 className="font-display text-2xl font-bold text-[#1ABBCD]">
            {lang === "ne" ? "सम्बन्धित परियोजना तथा कार्यक्रमहरू" : "Projects & Programs"}
          </h2>
          {programs.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-500">
              {lang === "ne"
                ? "यस कार्यक्षेत्रमा हाल कुनै परियोजना प्रविष्ट छैन। प्रशासक पोर्टलबाट थप्नुहोस्।"
                : "No projects logged under this category yet. Add verified projects in Admin CMS."}
            </p>
          ) : (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {programs.map((prog) => (
                <div
                  key={prog.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    {prog.is_placeholder && (
                      <div className="mb-2">
                        <PlaceholderBadge />
                      </div>
                    )}
                    <h3 className="font-display text-lg font-bold text-[#1ABBCD]">
                      {pickText(prog.title, lang)}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      {pickText(prog.summary, lang)}
                    </p>
                    <div className="mt-3 space-y-1 text-xs text-slate-500">
                      <p className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#159EAC]" />
                        {prog.location}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#D49A2A]" />
                        {prog.start_date} ({prog.status})
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/programs/${prog.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#159EAC]"
                  >
                    <span>{lang === "ne" ? "विवरण हेर्नुहोस्" : "View Details"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Media Gallery */}
        {gallery.length > 0 && (
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1ABBCD]">
              {lang === "ne" ? "तस्बिर तथा भिडियो झलक" : "Photographs & Videos"}
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((g) => (
                <div
                  key={g.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  {g.media_type === "video" ? (
                    <video src={g.media_url} controls className="h-52 w-full bg-black" />
                  ) : (
                    <img
                      src={g.media_url}
                      alt={pickText(g.title, lang)}
                      className="h-52 w-full object-cover"
                    />
                  )}
                  <div className="p-3.5">
                    <p className="text-sm font-semibold text-[#1ABBCD]">
                      {pickText(g.title, lang)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Reports */}
        {documents.length > 0 && (
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1ABBCD]">
              {lang === "ne" ? "सम्बन्धित प्रतिवेदनहरू" : "Related Reports & Documents"}
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {documents.slice(0, 4).map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div>
                    <p className="text-sm font-bold text-[#1ABBCD]">
                      {pickText(doc.title, lang)}
                    </p>
                    <p className="text-xs text-slate-500">{doc.fiscal_year}</p>
                  </div>
                  <a
                    href={doc.file_url}
                    download
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1ABBCD] px-3 py-2 text-xs font-semibold text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>PDF</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
