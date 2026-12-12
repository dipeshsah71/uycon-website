"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Download,
  ExternalLink,
  FileText,
  HelpCircle,
  Newspaper,
  PlayCircle,
} from "lucide-react";
import type { PublicContent } from "@/lib/db";
import { pickText } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";
import { PageHeader } from "./PageHeader";
import { PlaceholderBadge } from "./PlaceholderBadge";

type ResourceTab =
  | "blog"
  | "events"
  | "press"
  | "news"
  | "reports"
  | "faqs"
  | "downloads";

const TABS: Array<{ key: ResourceTab; en: string; ne: string }> = [
  { key: "blog", en: "Blog", ne: "ब्लग" },
  { key: "events", en: "Event Glimpses", ne: "कार्यक्रम झलक" },
  { key: "press", en: "Press Coverage", ne: "प्रेस कभरेज" },
  { key: "news", en: "News", ne: "समाचार" },
  { key: "reports", en: "Annual Reports", ne: "वार्षिक प्रतिवेदन" },
  { key: "faqs", en: "FAQs", ne: "बारम्बार सोधिने प्रश्न" },
  { key: "downloads", en: "Download Center", ne: "डाउनलोड केन्द्र" },
];

export function ResourcesClient({ content }: { content: PublicContent }) {
  const { lang } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab") as ResourceTab | null;
  const tab: ResourceTab =
    tabParam && TABS.some((t) => t.key === tabParam) ? tabParam : "blog";
  const [openFaqId, setOpenFaqId] = useState<string>(content.faqs[0]?.id || "");

  const setTab = (next: ResourceTab) => {
    router.replace(`/resources?tab=${next}`, { scroll: false });
  };

  const blogArticles = content.articles.filter((a) => a.kind === "blog");
  const newsArticles = content.articles.filter((a) => a.kind === "news");
  const annualReports = content.documents.filter((d) =>
    ["annual_report", "audit_report"].includes(d.category)
  );

  return (
    <div className="bg-white">
      <PageHeader
        badge={lang === "ne" ? "ज्ञान र अभिलेख केन्द्र" : "Knowledge & Media Hub"}
        title={lang === "ne" ? "स्रोत तथा प्रकाशनहरू" : "Resources & Publications"}
        subtitle={
          lang === "ne"
            ? "ब्लग लेखहरू, कार्यक्रम ग्यालरी, प्रेस कभरेज, आधिकारिक समाचार, वार्षिक प्रतिवेदन, प्रश्नोत्तर र डाउनलोड केन्द्र।"
            : "Explore UYCON articles, event glimpses, press coverage, official news, annual reports, FAQs, and downloadable organizational resources."
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {TABS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                tab === item.key
                  ? "bg-[#1ABBCD] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {lang === "ne" ? item.ne : item.en}
            </button>
          ))}
        </div>

        {/* BLOG OR NEWS */}
        {(tab === "blog" || tab === "news") && (
          <div className="mt-8">
            {(tab === "blog" ? blogArticles : newsArticles).length === 0 ? (
              <div className="rounded-2xl border border-cyan-200 bg-cyan-50/40 p-10 text-center">
                <p className="text-sm text-slate-600">
                  {tab === "blog"
                    ? lang === "ne"
                      ? "हालसम्म कुनै ब्लग लेख प्रकाशित भएको छैन। ताजा समाचार वा प्रेस कभरेज हेर्नुहोस्।"
                      : "No blog articles published yet. View News or Press Coverage for our latest updates."
                    : lang === "ne"
                    ? "हालसम्म कुनै समाचार प्रकाशित भएको छैन।"
                    : "No news updates published yet."}
                </p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {(tab === "blog" ? blogArticles : newsArticles).map((art) => (
                  <article
                    key={art.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
                  >
                    <img
                      src={art.cover_image || "/images/about-uycon.jpg"}
                      alt={pickText(art.title, lang)}
                      className="h-48 w-full object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span className="font-semibold text-[#159EAC]">
                            {art.category}
                          </span>
                          <span>{art.published_at}</span>
                        </div>
                        {art.is_placeholder && (
                          <div className="mt-2">
                            <PlaceholderBadge />
                          </div>
                        )}
                        <h2 className="mt-2 font-display text-lg font-bold text-[#1ABBCD]">
                          {pickText(art.title, lang)}
                        </h2>
                        <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                          {pickText(art.excerpt, lang)}
                        </p>
                      </div>
                      <Link
                        href={`/resources/${art.slug}`}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1ABBCD] hover:text-[#159EAC]"
                      >
                        <span>{lang === "ne" ? "पूरा पढ्नुहोस्" : "Read Full Article"}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* EVENT GLIMPSES */}
        {tab === "events" && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {content.gallery_items.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
              >
                <div className="relative h-56 bg-slate-100">
                  {item.media_type === "video" ? (
                    <video
                      src={item.media_url}
                      controls
                      className="h-full w-full bg-black"
                    />
                  ) : (
                    <img
                      src={item.media_url}
                      alt={pickText(item.title, lang)}
                      className="h-full w-full object-cover"
                    />
                  )}
                  {item.media_type === "video" && (
                    <PlayCircle className="absolute right-3 top-3 h-7 w-7 text-white" />
                  )}
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-semibold uppercase text-[#159EAC]">
                    {item.category} • {item.event_date}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-[#1ABBCD]">
                    {pickText(item.title, lang)}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    {pickText(item.description, lang)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PRESS COVERAGE */}
        {tab === "press" && (
          <div className="mt-8 space-y-4">
            {content.press_coverage.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Newspaper className="h-4 w-4 text-[#D49A2A]" />
                    <span className="text-xs font-bold text-[#1ABBCD]">
                      {item.outlet_name}
                    </span>
                    <span className="text-xs text-slate-500">
                      • {item.published_date}
                    </span>
                    {item.is_placeholder && <PlaceholderBadge />}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1ABBCD]">
                    {pickText(item.title, lang)}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {pickText(item.summary, lang)}
                  </p>
                </div>
                <a
                  href={item.source_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-[#1ABBCD] hover:bg-slate-50"
                >
                  <span>{lang === "ne" ? "स्रोत हेर्नुहोस्" : "Source Link"}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        )}

        {/* ANNUAL REPORTS OR DOWNLOAD CENTER */}
        {(tab === "reports" || tab === "downloads") && (
          <div className="mt-8">
            {(tab === "reports" ? annualReports : content.documents).length === 0 ? (
              <div className="rounded-2xl border border-cyan-200 bg-cyan-50/40 p-10 text-center">
                <p className="font-display text-base font-bold text-[#1ABBCD]">
                  {lang === "ne"
                    ? "स्थापना वर्ष (२०८३/८४ वि.सं.) — वार्षिक प्रतिवेदन चाँडै आउँदैछ"
                    : "Inaugural Year (FY 2083/84 B.S.) — Annual Report Forthcoming"}
                </p>
                <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
                  {lang === "ne"
                    ? "UYCON आफ्नो स्थापनाको पहिलो वर्षमा रहेकाले वार्षिक तथा लेखापरीक्षण प्रतिवेदन पहिलो आर्थिक वर्ष समाप्त भएपछि प्रकाशित गरिनेछ।"
                    : "Since this is UYCON's starting year (established 2083/08/09 B.S.), formal annual and financial audit reports will be published after our first fiscal year closes."}
                </p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {(tab === "reports" ? annualReports : content.documents).map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <FileText className="h-4 w-4 text-[#159EAC]" />
                        <span className="text-xs font-semibold uppercase text-slate-500">
                          {doc.category.replace(/_/g, " ")} • {doc.fiscal_year}
                        </span>
                        {doc.is_placeholder && <PlaceholderBadge />}
                      </div>
                      <h3 className="font-display text-base font-bold text-[#1ABBCD]">
                        {pickText(doc.title, lang)}
                      </h3>
                      <p className="text-xs text-slate-600">
                        {pickText(doc.description, lang)}
                      </p>
                    </div>
                    <a
                      href={doc.file_url}
                      download
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#1ABBCD] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#149AA9]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>PDF</span>
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* FAQS */}
        {tab === "faqs" && (
          <div className="mt-8 max-w-3xl space-y-3">
            {content.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <HelpCircle className="h-5 w-5 shrink-0 text-[#159EAC]" />
                      <span className="font-display text-base font-bold text-[#1ABBCD]">
                        {pickText(faq.question, lang)}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 text-sm leading-relaxed text-slate-600">
                      {pickText(faq.answer, lang)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
