"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Download, FileSpreadsheet, ShieldCheck } from "lucide-react";
import { pickText } from "@/lib/i18n";
import type { OfficialDocument } from "@/types/cms";
import { useLanguage } from "./LanguageProvider";
import { PageHeader } from "./PageHeader";
import { PlaceholderBadge } from "./PlaceholderBadge";

export function FinancialReportsClient({
  documents,
}: {
  documents: OfficialDocument[];
}) {
  const { lang } = useLanguage();
  const [selectedYear, setSelectedYear] = useState<string>("all");

  const financialDocs = useMemo(
    () =>
      documents.filter((d) =>
        ["audit_report", "financial_statement", "annual_report"].includes(d.category)
      ),
    [documents]
  );

  const years = useMemo(
    () => Array.from(new Set(financialDocs.map((d) => d.fiscal_year).filter(Boolean))),
    [financialDocs]
  );

  const filtered = financialDocs.filter(
    (d) => selectedYear === "all" || d.fiscal_year === selectedYear
  );

  return (
    <div className="bg-white">
      <PageHeader
        badge={lang === "ne" ? "वित्तीय पारदर्शिता" : "Financial Accountability"}
        title={
          lang === "ne"
            ? "वित्तीय लेखापरीक्षण तथा वार्षिक विवरण"
            : "Financial Audit Reports & Transparency"
        }
        subtitle={
          lang === "ne"
            ? "UYCON ले स्वतन्त्र लेखापरीक्षण प्रतिवेदन, स्वीकृत वित्तीय विवरण र वार्षिक प्रगति विवरण सार्वजनिक रूपमा उपलब्ध गराउँछ।"
            : "UYCON publishes independently audited financial statements, publication dates, and approved annual summaries for institutional and public accountability."
        }
        breadcrumbLabel={lang === "ne" ? "वित्तीय प्रतिवेदन" : "Financial Reports"}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-10">
        {/* Transparency Statement */}
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 flex items-start gap-4">
          <ShieldCheck className="h-7 w-7 shrink-0 text-[#159EAC] mt-0.5" />
          <div>
            <h2 className="font-display text-lg font-bold text-[#1ABBCD]">
              {lang === "ne"
                ? "वित्तीय पारदर्शिता प्रतिबद्धता"
                : "Financial Transparency Statement"}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              {lang === "ne"
                ? "हाम्रो संस्थाले कुनै पनि काल्पनिक वित्तीय तथ्याङ्क प्रकाशित गर्दैन। आधिकारिक रूपमा स्वीकृत लेखापरीक्षण प्रतिवेदन मात्र प्रशासक प्रणालीबाट अपलोड गरी यहाँ प्रकाशित गरिन्छ।"
                : "UYCON strictly never publishes estimated or unverified financial figures. Only officially approved, audited statements uploaded via the Admin CMS are presented here."}
            </p>
          </div>
        </div>

        {/* Year Filter */}
        {years.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedYear("all")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                selectedYear === "all"
                  ? "bg-[#1ABBCD] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {lang === "ne" ? "सबै आर्थिक वर्ष" : "All Fiscal Years"}
            </button>
            {years.map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                  selectedYear === yr
                    ? "bg-[#1ABBCD] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {yr}
              </button>
            ))}
          </div>
        )}

        {/* Reports Grid or Inaugural Year Notice */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#1ABBCD]/20 bg-slate-50 p-8 sm:p-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1ABBCD]/10 px-3 py-1 text-xs font-semibold text-[#159EAC]">
                  <Calendar className="h-3.5 w-3.5" />
                  {lang === "ne" ? "स्थापना वर्ष (२०८३/८४ वि.सं.)" : "Inaugural Fiscal Year (FY 2083/84 B.S.)"}
                </span>
                <h3 className="font-display text-xl font-bold text-[#1ABBCD]">
                  {lang === "ne"
                    ? "प्रथम वार्षिक तथा लेखापरीक्षण प्रतिवेदन प्रकाशनको क्रममा"
                    : "First Annual & Audit Reports Will Be Published After Fiscal Year-End"}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {lang === "ne"
                    ? "UYCON आधिकारिक रूपमा २०८३/०८/०९ वि.सं. मा स्थापना भएको र यो हाम्रो सञ्चालनको पहिलो वर्ष भएकाले हाल वार्षिक संगठनात्मक प्रतिवेदन र स्वतन्त्र लेखापरीक्षण प्रतिवेदन तयार भइसकेका छैनन्। पहिलो आर्थिक वर्ष समाप्त भएपछि आधिकारिक चार्टर्ड एकाउन्टेन्टद्वारा प्रमाणित लेखापरीक्षण र वार्षिक प्रतिवेदन यहाँ सार्वजनिक गरिनेछ।"
                    : "United Youth Crew of Nepal (UYCON) was officially established on 2083/08/09 B.S. Because we are currently in our founding year, annual organizational and audit reports are not yet due. Our first independent Chartered Accountant (CA) audit report and annual report will be published here immediately after our inaugural fiscal year closes."}
                </p>
              </div>
              <Link
                href="/transparency"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#1ABBCD] px-5 py-3 text-xs font-semibold text-white hover:bg-[#149AA9]"
              >
                <span>{lang === "ne" ? "दर्ता प्रमाणपत्रहरू हेर्नुहोस्" : "View Registration Certificates"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filtered.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1ABBCD]/8 px-3 py-1 text-xs font-semibold text-[#1ABBCD]">
                      <FileSpreadsheet className="h-3.5 w-3.5" />
                      {doc.fiscal_year}
                    </span>
                    {doc.is_placeholder && <PlaceholderBadge />}
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#1ABBCD]">
                    {pickText(doc.title, lang)}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    {pickText(doc.description, lang)}
                  </p>
                  <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>
                      {lang === "ne" ? "प्रकाशन मिति:" : "Published:"} {doc.publication_date}
                    </span>
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    {doc.file_size_label}
                  </span>
                  <a
                    href={doc.file_url}
                    download
                    className="inline-flex items-center gap-2 rounded-xl bg-[#159EAC] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F8591]"
                  >
                    <Download className="h-4 w-4" />
                    <span>{lang === "ne" ? "PDF डाउनलोड" : "Download PDF"}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
