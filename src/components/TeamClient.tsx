"use client";

import React, { useState } from "react";
import { Mail, Users } from "lucide-react";
import { LinkedinIcon } from "./SocialIcons";
import { pickText } from "@/lib/i18n";
import type { TeamCategory, TeamMember } from "@/types/cms";
import { useLanguage } from "./LanguageProvider";
import { PageHeader } from "./PageHeader";
import { PlaceholderBadge } from "./PlaceholderBadge";

const TEAM_TABS: Array<{ key: TeamCategory | "all"; en: string; ne: string }> = [
  { key: "all", en: "All Members", ne: "सबै सदस्यहरू" },
  { key: "founder", en: "Founder Members", ne: "संस्थापक सदस्य" },
  { key: "executive", en: "Executive Committee", ne: "कार्यसमिति" },
  { key: "advisory", en: "Advisory Members", ne: "सल्लाहकार" },
  { key: "coordinator", en: "Coordinators", ne: "संयोजकहरू" },
  { key: "volunteer", en: "Volunteers", ne: "स्वयंसेवकहरू" },
];

export function TeamClient({ members }: { members: TeamMember[] }) {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<TeamCategory | "all">("all");

  const activeTabs = TEAM_TABS.filter((tab) => {
    const key = tab.key;
    if (key === "all") return true;
    return members.some(
      (m) =>
        m.category === key ||
        (Array.isArray(m.categories) && m.categories.includes(key))
    );
  });

  const visible = members.filter(
    (m) =>
      filter === "all" ||
      m.category === filter ||
      (Array.isArray(m.categories) && m.categories.includes(filter))
  );

  return (
    <div className="bg-white">
      <PageHeader
        badge={lang === "ne" ? "नेतृत्व र जनशक्ति" : "Governance & People"}
        title={lang === "ne" ? "हाम्रो टोली" : "Our Team"}
        subtitle={
          lang === "ne"
            ? "संस्थापक सदस्यहरू, कार्यसमिति, सल्लाहकार, कार्यक्रम संयोजक र समर्पित युवा स्वयंसेवकहरू।"
            : "Meet the founder members, executive committee, advisory board, program coordinators, and youth volunteers guiding UYCON."
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-5">
          {activeTabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                filter === tab.key
                  ? "bg-[#1ABBCD] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {lang === "ne" ? tab.ne : tab.en}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
            <Users className="mx-auto h-10 w-10 text-slate-400" />
            <p className="mt-3 text-sm font-medium text-slate-600">
              {lang === "ne"
                ? "यस श्रेणीमा हाल कुनै प्रोफाइल प्रकाशित छैन। प्रशासक पोर्टलबाट सदस्य थप्नुहोस्।"
                : "No profiles published in this category yet. Add verified profiles via Admin CMS."}
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((member) => (
              <article
                key={member.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="flex h-72 w-full items-end justify-center overflow-hidden bg-gradient-to-b from-[#1ABBCD]/12 via-slate-50 to-white">
                  <img
                    src={member.photo_url || "/images/about-uycon.jpg"}
                    alt={member.name}
                    className={
                      member.photo_url?.endsWith(".png")
                        ? "h-full w-full object-contain object-bottom pt-3"
                        : "h-full w-full object-cover object-top"
                    }
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(member.categories?.length ? member.categories : [member.category]).map(
                        (cat) => (
                          <span
                            key={cat}
                            className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-[#159EAC]"
                          >
                            {cat}
                          </span>
                        )
                      )}
                      {member.is_placeholder && <PlaceholderBadge />}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#1ABBCD]">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#D49A2A]">
                      {pickText(member.position, lang)}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {pickText(member.bio, lang)}
                    </p>
                  </div>

                  {(member.linkedin_url || member.email) && (
                    <div className="mt-4 flex items-center gap-2 pt-3 border-t border-slate-100">
                      {member.linkedin_url && (
                        <a
                          href={member.linkedin_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-[#1ABBCD] hover:bg-[#1ABBCD] hover:text-white"
                          aria-label="LinkedIn"
                        >
                          <LinkedinIcon className="h-4 w-4" />
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-[#1ABBCD] hover:bg-[#159EAC] hover:text-white"
                          aria-label="Email"
                        >
                          <Mail className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
