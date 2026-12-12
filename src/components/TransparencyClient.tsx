"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Download, Eye, FileText, ShieldCheck } from "lucide-react";
import { pickText } from "@/lib/i18n";
import type { DocumentCategory, OfficialDocument } from "@/types/cms";
import { DocumentPreviewModal } from "./DocumentPreviewModal";
import { useLanguage } from "./LanguageProvider";
import { PageHeader } from "./PageHeader";
import { PlaceholderBadge } from "./PlaceholderBadge";

const DOC_GROUPS: Array<{
  key: "all" | "financial" | "governance" | "policies" | "reports";
  en: string;
  ne: string;
  cats?: DocumentCategory[];
}> = [
  { key: "all", en: "All Official Documents", ne: "सबै आधिकारिक कागजात" },
  {
    key: "financial",
    en: "Audit & Financial Reports",
    ne: "लेखापरीक्षण र वित्तीय प्रतिवेदन",
    cats: ["audit_report", "financial_statement"],
  },
  {
    key: "reports",
    en: "Annual & Project Reports",
    ne: "वार्षिक र परियोजना प्रतिवेदन",
    cats: ["annual_report", "project_report"],
  },
  {
    key: "governance",
    en: "Registration & Constitution",
    ne: "दर्ता प्रमाणपत्र र विधान",
    cats: ["certificate", "constitution"],
  },
  {
    key: "policies",
    en: "Safeguarding & Policies",
    ne: "संरक्षण र आचारसंहिता नीति",
    cats: [
      "child_protection",
      "safeguarding",
      "privacy_policy",
      "code_of_conduct",
      "other_policy",
    ],
  },
];

export function TransparencyClient({
  documents,
}: {
  documents: OfficialDocument[];
}) {
  const { lang } = useLanguage();
  const [group, setGroup] = useState<string>("all");
  const [previewDoc, setPreviewDoc] = useState<OfficialDocument | null>(null);

  const activeGroup = DOC_GROUPS.find((g) => g.key === group);
  const visible =
    !activeGroup?.cats
      ? documents
      : documents.filter((d) => activeGroup.cats?.includes(d.category));

  return (
    <div className="bg-white">
      <PageHeader
        badge={lang === "ne" ? "सार्वजनिक जवाफदेहिता" : "Accountability & Governance"}
        title={
          lang === "ne"
            ? "पारदर्शिता तथा जवाफदेहिता पोर्टल"
            : "Transparency & Accountability Portal"
        }
        subtitle={
          lang === "ne"
            ? "वार्षिक लेखापरीक्षण, संगठनात्मक प्रतिवेदन, दर्ता प्रमाणपत्र, विधान, बाल संरक्षण नीति र आचारसंहिता।"
            : "Open public access to UYCON's financial audits, annual reports, legal registration certificates, constitution, child protection, safeguarding, and governance policies."
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-8">
        <div className="rounded-2xl border border-[#1ABBCD]/15 bg-slate-50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-7 w-7 shrink-0 text-[#159EAC] mt-0.5" />
            <div>
              <h2 className="font-display text-lg font-bold text-[#1ABBCD]">
                {lang === "ne"
                  ? "खुला र प्रमाणित अभिलेख प्रणाली"
                  : "Verified Public Document Repository"}
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                {lang === "ne"
                  ? "प्रत्येक कागजात प्रकाशन मिति र आर्थिक वर्षसहित व्यवस्थित गरिएको छ।"
                  : "Every document includes fiscal year metadata, publication date, and direct PDF download."}
              </p>
            </div>
          </div>
          <Link
            href="/about/financial-reports"
            className="shrink-0 rounded-xl bg-[#1ABBCD] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#149AA9]"
          >
            {lang === "ne" ? "वित्तीय लेखापरीक्षण पृष्ठ" : "Dedicated Audit Reports Page"}
          </Link>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {DOC_GROUPS.map((g) => (
            <button
              key={g.key}
              type="button"
              onClick={() => setGroup(g.key)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                group === g.key
                  ? "bg-[#159EAC] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {lang === "ne" ? g.ne : g.en}
            </button>
          ))}
        </div>

        {/* Document Cards */}
        {visible.length === 0 ? (
          <div className="rounded-2xl border border-[#1ABBCD]/20 bg-slate-50 p-8 text-center">
            <FileText className="mx-auto h-8 w-8 text-[#159EAC]" />
            <h3 className="mt-3 font-display text-lg font-bold text-[#1ABBCD]">
              {lang === "ne"
                ? "स्थापना वर्ष — प्रतिवेदन प्रकाशनको क्रममा"
                : "Founding Year — Reports Pending Fiscal Year-End"}
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
              {lang === "ne"
                ? "UYCON २०८३/०८/०९ वि.सं. मा स्थापना भएको र यो हाम्रो पहिलो सञ्चालन वर्ष भएकाले वार्षिक तथा लेखापरीक्षण प्रतिवेदनहरू पहिलो आर्थिक वर्ष समाप्त भएपछि यहाँ प्रकाशित गरिनेछन्।"
                : "UYCON was established on 2083/08/09 B.S. and is in its inaugural operating year. Annual and audit reports will be published here once the first fiscal year concludes."}
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {visible.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase text-[#1ABBCD]">
                      <FileText className="h-3.5 w-3.5 text-[#159EAC]" />
                      {doc.category.replace(/_/g, " ")}
                    </span>
                    {doc.is_placeholder && <PlaceholderBadge />}
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#1ABBCD]">
                    {pickText(doc.title, lang)}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    {pickText(doc.description, lang)}
                  </p>
                  {doc.preview_image && (
                    <button
                      type="button"
                      onClick={() => setPreviewDoc(doc)}
                      className="mt-4 block w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                    >
                      <img
                        src={doc.preview_image}
                        alt={pickText(doc.title, lang)}
                        className="h-44 w-full object-contain p-2 transition hover:scale-[1.02]"
                      />
                    </button>
                  )}
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                  <span>
                    {doc.fiscal_year} • {doc.publication_date} • {doc.file_size_label}
                  </span>
                  <div className="flex items-center gap-2">
                    {doc.preview_image && (
                      <button
                        type="button"
                        onClick={() => setPreviewDoc(doc)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#1ABBCD] hover:text-[#159EAC]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>{lang === "ne" ? "हेर्नुहोस्" : "View"}</span>
                      </button>
                    )}
                    <a
                      href={doc.file_url}
                      download
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#1ABBCD] px-4 py-2 text-xs font-semibold text-white hover:bg-[#149AA9]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{lang === "ne" ? "डाउनलोड PDF" : "Download PDF"}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <DocumentPreviewModal
        doc={previewDoc}
        lang={lang}
        onClose={() => setPreviewDoc(null)}
      />
    </div>
  );
}
