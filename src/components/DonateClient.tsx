"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Building, HeartHandshake, ShieldCheck } from "lucide-react";
import { pickText } from "@/lib/i18n";
import type { SiteSettings } from "@/types/cms";
import { useLanguage } from "./LanguageProvider";
import { PageHeader } from "./PageHeader";
import { PlaceholderBadge } from "./PlaceholderBadge";

export function DonateClient({ settings }: { settings: SiteSettings }) {
  const { lang } = useLanguage();

  return (
    <div className="bg-white">
      <PageHeader
        badge={lang === "ne" ? "सहयोग तथा समर्थन" : "Support Our Mission"}
        title={lang === "ne" ? "UYCON लाई सहयोग गर्नुहोस्" : "Donate & Support UYCON"}
        subtitle={
          lang === "ne"
            ? "पारदर्शी, लेखापरीक्षित र समुदाय-केन्द्रित कार्यक्रमहरूका लागि आर्थिक, प्राविधिक वा सामग्री सहयोग।"
            : "Every contribution is governed by UYCON's financial accountability framework and audited annual reporting."
        }
      />

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 space-y-10">
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-[#1ABBCD] flex items-center gap-2">
              <Building className="h-5 w-5 text-[#D49A2A]" />
              <span>
                {lang === "ne"
                  ? "आधिकारिक बैंक खाता विवरण"
                  : "Official NGO Bank & Transfer Details"}
              </span>
            </h2>
            <PlaceholderBadge
              label={
                lang === "ne"
                  ? "प्रमाणीकरण प्रतीक्षारत"
                  : "Update Verified Bank Details in Admin CMS"
              }
            />
          </div>
          <p className="text-sm leading-relaxed text-slate-700">
            {pickText(settings.donation_bank_info, lang)}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3">
            <ShieldCheck className="h-6 w-6 text-[#159EAC]" />
            <h3 className="font-display text-lg font-bold text-[#1ABBCD]">
              {lang === "ne" ? "वित्तीय पारदर्शिता ग्यारेन्टी" : "Accountability Guarantee"}
            </h3>
            <p className="text-sm text-slate-600">
              {pickText(settings.donation_note, lang)}
            </p>
            <Link
              href="/about/financial-reports"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#159EAC]"
            >
              <span>View Audit Reports</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#1ABBCD] p-6 text-white space-y-3">
            <HeartHandshake className="h-6 w-6 text-amber-300" />
            <h3 className="font-display text-lg font-bold">
              {lang === "ne"
                ? "संस्थागत, CSR वा सामग्री सहयोग"
                : "Institutional Grants, CSR & In-Kind Support"}
            </h3>
            <p className="text-sm text-slate-300">
              {lang === "ne"
                ? "पुस्तक, स्वास्थ्य सामग्री, बिरुवा वा परियोजना अनुदानका लागि साझेदारी फारम भर्नुहोस्।"
                : "Interested in sponsoring a school kit drive, health camp, or environmental initiative? Connect directly with our Partnerships desk."}
            </p>
            <Link
              href="/partnership"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#159EAC] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F8591]"
            >
              <span>Submit Partnership / Sponsor Inquiry</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
