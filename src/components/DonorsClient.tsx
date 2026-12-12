"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Building2, HeartHandshake, ShieldCheck } from "lucide-react";
import { pickText } from "@/lib/i18n";
import type { PartnerDonor } from "@/types/cms";
import { useLanguage } from "./LanguageProvider";
import { PageHeader } from "./PageHeader";
import { PlaceholderBadge } from "./PlaceholderBadge";

const DONOR_CATS = [
  { key: "all", en: "All Authorized Supporters", ne: "सबै अधिकृत दाताहरू" },
  { key: "individual", en: "Individual Donors", ne: "व्यक्तिगत दाता" },
  { key: "institutional", en: "Institutional Donors", ne: "संस्थागत दाता" },
  { key: "corporate", en: "Corporate Supporters", ne: "कर्पोरेट समर्थक" },
  { key: "sponsor", en: "Project Sponsors", ne: "परियोजना प्रायोजक" },
  { key: "in_kind", en: "Material & In-Kind", ne: "सामग्री सहयोग" },
];

export function DonorsClient({ items }: { items: PartnerDonor[] }) {
  const { lang } = useLanguage();
  const [cat, setCat] = useState("all");

  const visible = items.filter((i) => cat === "all" || i.category === cat);

  return (
    <div className="bg-white">
      <PageHeader
        badge={lang === "ne" ? "दाता तथा समर्थक" : "Donor Recognition"}
        title={lang === "ne" ? "हाम्रा दाता तथा समर्थकहरू" : "Our Donors & Supporters"}
        subtitle={
          lang === "ne"
            ? "UYCON ले दाताहरूको लिखित अनुमति प्राप्त भएपछि मात्र नाम, लोगो र सहयोग विवरण प्रकाशित गर्दछ।"
            : "Recognizing individuals, institutions, corporate supporters, and sponsors who advance youth-led social impact—published strictly with donor permission."
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-8">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 flex items-start gap-3">
          <ShieldCheck className="h-6 w-6 shrink-0 text-[#159EAC] mt-0.5" />
          <p className="text-sm text-slate-700">
            {lang === "ne"
              ? "गोपनीयता र नैतिक मापदण्ड अनुसार, अधिकृत अनुमति प्राप्त दाता र साझेदारहरू मात्र सार्वजनिक रूपमा देखाइन्छ।"
              : "In alignment with UYCON's Donor Privacy & Transparency Policy, only donors and partners who have explicitly authorized public recognition are displayed here."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {DONOR_CATS.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setCat(c.key)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                cat === c.key
                  ? "bg-[#1ABBCD] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {lang === "ne" ? c.ne : c.en}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <div className="rounded-2xl border border-cyan-200 bg-cyan-50/40 p-8 sm:p-10 text-center space-y-3">
            <span className="inline-block rounded-full border border-[#159EAC]/30 bg-white px-3 py-1 text-xs font-semibold text-[#159EAC]">
              {lang === "ne"
                ? "हालसम्म आधिकारिक दाता सूचीबद्ध नभएको"
                : "No Official Donors Listed Yet"}
            </span>
            <h3 className="font-display text-xl font-bold text-[#159EAC]">
              {lang === "ne"
                ? "हामी संस्थागत तथा व्यक्तिगत सहयोगका लागि खुला छौँ"
                : "Our Journey Begins With Community Action"}
            </h3>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600">
              {items.length === 0
                ? lang === "ne"
                  ? "२०८३/०८/०९ वि.सं. मा स्थापित युवा-नेतृत्वको संस्था भएकाले UYCON का हालसम्म आधिकारिक दाताहरू सूचीबद्ध भएका छैनन्। भविष्यमा दाताहरूको लिखित अनुमति प्राप्त भएपछि मात्र यहाँ विवरण प्रकाशित गरिनेछ।"
                  : "As a newly established youth-led NGO (Est. 2083/08/09 B.S.), UYCON does not have official donors listed yet. As we grow, authorized supporters and sponsors will be recognized here strictly with their written permission."
                : lang === "ne"
                ? "यस श्रेणीमा हाल कुनै अधिकृत दाता प्रकाशित छैन।"
                : "No authorized donors published in this category yet."}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((d) => (
              <div
                key={d.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-20 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-4">
                    {d.logo_url ? (
                      <img
                        src={d.logo_url}
                        alt={d.name}
                        className="max-h-14 object-contain"
                      />
                    ) : (
                      <Building2 className="h-9 w-9 text-slate-400" />
                    )}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#1ABBCD]/8 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-[#1ABBCD]">
                      {d.category.replace("_", " ")}
                    </span>
                    {d.is_placeholder && <PlaceholderBadge />}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#1ABBCD]">
                    {d.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#159EAC]">
                    {lang === "ne" ? "सम्बद्ध परियोजना: " : "Associated Projects: "}
                    {d.associated_projects}
                  </p>
                  <p className="mt-3 text-sm text-slate-600">
                    {pickText(d.thank_you_message, lang)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="rounded-2xl bg-[#1ABBCD] p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold">
              {lang === "ne"
                ? "UYCON को अभियानमा सहयोगी बन्नुहोस्"
                : "Support Youth-Led Impact in Nepal"}
            </h3>
            <p className="mt-1 text-sm text-white/90">
              {lang === "ne"
                ? "आर्थिक, प्राविधिक, शैक्षिक वा सामग्री सहयोगका लागि सम्पर्क गर्नुहोस्।"
                : "Learn how financial, technical, educational, and in-kind support reaches communities transparently."}
            </p>
          </div>
          <Link
            href="/donate"
            className="btn-donate-highlight inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#D49A2A]/70 bg-gradient-to-r from-[#159EAC] to-[#0F8591] px-5 py-3 text-sm font-bold text-white"
          >
            <HeartHandshake className="h-4 w-4 text-amber-200 animate-pulse" />
            <span>{lang === "ne" ? "सहयोग विवरण हेर्नुहोस्" : "Support & Donate"}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
