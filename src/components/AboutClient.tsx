"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Download,
  Eye,
  FileCheck2,
  Handshake,
  HeartHandshake,
  Layers,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  ZoomIn,
} from "lucide-react";
import type { PublicContent } from "@/lib/db";
import type { OfficialDocument } from "@/types/cms";
import { pickText } from "@/lib/i18n";
import { DocumentPreviewModal } from "./DocumentPreviewModal";
import { useLanguage } from "./LanguageProvider";
import { PageHeader } from "./PageHeader";
import { PlaceholderBadge } from "./PlaceholderBadge";

const CORE_VALUES = [
  { en: "Youth Leadership", ne: "युवा नेतृत्व", icon: Sparkles },
  { en: "Transparency", ne: "पारदर्शिता", icon: Eye },
  { en: "Accountability", ne: "जवाफदेहिता", icon: ShieldCheck },
  { en: "Integrity", ne: "इमानदारी", icon: Scale },
  { en: "Inclusiveness", ne: "समावेशिता", icon: Users },
  { en: "Collaboration", ne: "सहकार्य", icon: Handshake },
  { en: "Social Responsibility", ne: "सामाजिक उत्तरदायित्व", icon: HeartHandshake },
  { en: "Sustainability", ne: "दिगोपन", icon: Layers },
];

const OBJECTIVES = [
  {
    en: "Expand inclusive learning, digital literacy, and youth mentorship.",
    ne: "समावेशी सिकाइ, डिजिटल साक्षरता र युवा मार्गदर्शन विस्तार गर्नु।",
    icon: BookOpen,
  },
  {
    en: "Strengthen civic awareness, human rights, and gender equality.",
    ne: "नागरिक सचेतना, मानव अधिकार र लैङ्गिक समानता सुदृढ गर्नु।",
    icon: Compass,
  },
  {
    en: "Support community health camps, sanitation, and preventive wellness.",
    ne: "सामुदायिक स्वास्थ्य शिविर, सरसफाइ र निवारक स्वास्थ्य प्रवर्द्धन गर्नु।",
    icon: HeartHandshake,
  },
  {
    en: "Mobilize youth for tree plantation, waste management, and climate action.",
    ne: "वृक्षारोपण, फोहोर व्यवस्थापन र जलवायु कार्यमा युवा परिचालन गर्नु।",
    icon: Target,
  },
];

export function AboutClient({ content }: { content: PublicContent }) {
  const { lang } = useLanguage();
  const s = content.site_settings;
  const [selectedMilestoneId, setSelectedMilestoneId] = useState(
    content.milestones[0]?.id || ""
  );
  const [previewDoc, setPreviewDoc] = useState<OfficialDocument | null>(null);

  const officialCerts = content.documents.filter(
    (d) => d.category === "certificate"
  );
  const legalGovernanceDocs = content.documents.filter(
    (d) => d.category === "constitution"
  );
  const auditDocs = content.documents.filter((d) =>
    ["audit_report", "financial_statement"].includes(d.category)
  );

  return (
    <div className="bg-white">
      <PageHeader
        badge={lang === "ne" ? "हाम्रो संस्था" : "About Our Organization"}
        title={pickText(s.org_name, lang)}
        subtitle={pickText(s.tagline, lang)}
        breadcrumbLabel={lang === "ne" ? "हाम्रो बारेमा" : "About Us"}
      />

      {/* Organization Overview */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#1ABBCD] sm:text-3xl">
              {lang === "ne" ? "संस्थाको समग्र परिचय" : "Organization Overview"}
            </h2>
            <div className="space-y-5 text-sm leading-relaxed text-slate-600">
              <div className="space-y-2">
                <h3 className="font-display text-base font-bold text-[#159EAC]">
                  {lang === "ne" ? "परिचय र उद्देश्य" : "Introduction & Purpose"}
                </h3>
                <p className="whitespace-pre-line">{pickText(s.overview_intro, lang)}</p>
                <p className="whitespace-pre-line">{pickText(s.overview_purpose, lang)}</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-base font-bold text-[#159EAC]">
                  {lang === "ne" ? "पृष्ठभूमि र इतिहास" : "Background & History"}
                </h3>
                <p className="whitespace-pre-line">{pickText(s.overview_background, lang)}</p>
                <p className="whitespace-pre-line">{pickText(s.overview_history, lang)}</p>
              </div>
              <div className="space-y-2.5">
                <h3 className="font-display text-base font-bold text-[#159EAC]">
                  {lang === "ne" ? "स्थापना विवरण" : "Establishment Details"}
                </h3>
                <ul className="grid gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-xs sm:grid-cols-2">
                  {[
                    {
                      k: lang === "ne" ? "आधिकारिक नाम" : "Official Name",
                      v: "United Youth Crew of Nepal (UYCON)",
                    },
                    {
                      k: lang === "ne" ? "स्थापना मिति" : "Established Date",
                      v: "2083/08/09 B.S.",
                    },
                    {
                      k: lang === "ne" ? "संस्थाको प्रकार" : "Organization Type",
                      v: "Non-Profit, Non-Governmental and Non-Political Social Organization",
                    },
                    {
                      k: lang === "ne" ? "दर्ता निकाय" : "Registration Authority",
                      v: "District Administration Office (DAO), Sunsari, Nepal",
                    },
                    {
                      k: lang === "ne" ? "मुख्य कार्यालय" : "Head Office",
                      v: "Koshi Rural Municipality, Ward No. 2, Sunsari, Koshi Province, Nepal",
                    },
                    {
                      k: lang === "ne" ? "मुख्य कार्यक्षेत्र" : "Primary Working Area",
                      v: "Koshi Province, Nepal",
                    },
                    {
                      k: lang === "ne" ? "विस्तारित कार्यक्षेत्र" : "Extended Working Area",
                      v: "Across Nepal, as required.",
                    },
                    {
                      k: lang === "ne" ? "संस्थाको स्थिति" : "Organizational Status",
                      v: "Registered Organization (2083 B.S.)",
                    },
                  ].map((row) => (
                    <li
                      key={row.k}
                      className="rounded-xl border border-slate-200/80 bg-white p-3"
                    >
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        {row.k}
                      </span>
                      <span className="mt-0.5 block font-semibold text-slate-800">
                        {row.v}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2.5">
                <h3 className="font-display text-base font-bold text-[#159EAC]">
                  {lang === "ne" ? "हाम्रा मुख्य कार्यक्षेत्रहरू" : "Our Core Areas of Work"}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      n: "1. Education",
                      d: "Scholarships, educational material distribution, technical education, and skill development.",
                    },
                    {
                      n: "2. Public Awareness",
                      d: "Campaigns against child marriage, dowry practices, and drug abuse, along with youth leadership development.",
                    },
                    {
                      n: "3. Health",
                      d: "Free health camps, blood donation programs, mental health awareness, and reproductive health education.",
                    },
                    {
                      n: "4. Environment",
                      d: "Tree plantation, waste management, climate change awareness, and biodiversity conservation.",
                    },
                  ].map((area) => (
                    <div
                      key={area.n}
                      className="rounded-xl border border-cyan-200 bg-cyan-50/40 p-3.5"
                    >
                      <p className="font-display text-xs font-bold text-[#159EAC]">
                        {area.n}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {area.d}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <img
              src={s.about_preview_image || "/images/about-uycon.jpg"}
              alt="UYCON Team Collaboration"
              className="w-full h-64 object-cover rounded-2xl border border-slate-200 shadow-md"
            />
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#159EAC]">
                  {lang === "ne" ? "आधिकारिक दर्ता जानकारी" : "Official Registration Summary"}
                </h3>
                <span className="rounded-full bg-cyan-50 border border-cyan-200 px-2.5 py-0.5 text-[11px] font-semibold text-[#159EAC]">
                  Registered 2083 B.S.
                </span>
              </div>
              <dl className="space-y-2 text-xs">
                <div className="flex justify-between gap-2 border-b border-slate-200 pb-1.5">
                  <dt className="text-slate-500">Established Date</dt>
                  <dd className="font-semibold text-slate-800">2083/08/09 B.S.</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-200 pb-1.5">
                  <dt className="text-slate-500">Authority</dt>
                  <dd className="font-semibold text-slate-800 text-right">
                    DAO, Sunsari, Nepal
                  </dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-200 pb-1.5">
                  <dt className="text-slate-500">DAO Reg. No.</dt>
                  <dd className="font-semibold text-slate-800">{s.registration_number}</dd>
                </div>
                {s.swc_affiliation && (
                  <div className="flex justify-between gap-2 border-b border-slate-200 pb-1.5">
                    <dt className="text-slate-500">SWC Affiliation</dt>
                    <dd className="font-semibold text-slate-800">{s.swc_affiliation}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">PAN Number</dt>
                  <dd className="font-semibold text-slate-800">{s.pan_number}</dd>
                </div>
              </dl>
              <p className="text-[11px] text-slate-500">
                {pickText(s.registration_status_note, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-slate-50 py-14 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-[#1ABBCD] p-8 text-white shadow-md">
            <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">
              {lang === "ne" ? "हाम्रो दृष्टिकोण" : "Our Vision"}
            </span>
            <p className="mt-4 font-display text-xl font-bold leading-relaxed">
              {pickText(s.vision, lang)}
            </p>
          </div>
          <div className="rounded-2xl bg-[#159EAC] p-8 text-white shadow-md">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
              {lang === "ne" ? "हाम्रो लक्ष्य" : "Our Mission"}
            </span>
            <p className="mt-4 font-display text-xl font-bold leading-relaxed">
              {pickText(s.mission, lang)}
            </p>
          </div>
        </div>
      </section>

      {/* Objectives & Core Values */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-14">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#1ABBCD] sm:text-3xl">
            {lang === "ne" ? "हाम्रा उद्देश्यहरू" : "Our Objectives"}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OBJECTIVES.map((obj, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1ABBCD]/8 text-[#159EAC]">
                  <obj.icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-sm font-medium leading-relaxed text-slate-700">
                  {lang === "ne" ? obj.ne : obj.en}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold text-[#1ABBCD] sm:text-3xl">
            {lang === "ne" ? "हाम्रा मूल मूल्यहरू" : "Our Core Values"}
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {CORE_VALUES.map((val) => (
              <div
                key={val.en}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <val.icon className="h-5 w-5 shrink-0 text-[#D49A2A]" />
                <span className="font-display text-sm font-bold text-[#1ABBCD]">
                  {lang === "ne" ? val.ne : val.en}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Progress Timeline */}
      <section id="progress" className="bg-gradient-to-br from-[#1ABBCD] to-[#1296A6] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            {lang === "ne" ? "हाम्रो प्रगति समयरेखा" : "Our Progress & Achievements"}
          </h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {content.milestones.map((ms) => (
              <button
                key={ms.id}
                type="button"
                onClick={() => setSelectedMilestoneId(ms.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                  selectedMilestoneId === ms.id
                    ? "bg-white text-[#1296A6] shadow-xs"
                    : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                {ms.year}
              </button>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {content.milestones.map((ms) => (
              <div
                key={ms.id}
                onClick={() => setSelectedMilestoneId(ms.id)}
                className={`cursor-pointer rounded-2xl border p-5 transition-all ${
                  selectedMilestoneId === ms.id
                    ? "border-white bg-white/20 shadow-lg"
                    : "border-white/20 bg-white/10 hover:bg-white/15"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">{ms.year}</span>
                  {ms.status && (
                    <span className="text-[11px] rounded-full border border-white/30 bg-white/20 px-2.5 py-0.5 font-semibold text-white">
                      {ms.status}
                    </span>
                  )}
                </div>
                {ms.date_label && (
                  <p className="mt-2 text-xs font-semibold text-cyan-50">
                    {lang === "ne" ? "स्थापना मिति:" : "Establishment Date:"} {ms.date_label}
                  </p>
                )}
                <h3 className="mt-2 font-display text-base font-bold text-white">
                  {pickText(ms.title, lang)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/90">
                  {pickText(ms.description, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Certificates */}
      <section id="awards" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-12">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#1ABBCD] sm:text-3xl">
            {lang === "ne" ? "सम्मान तथा पुरस्कार" : "Awards & Recognition"}
          </h2>
          {content.awards.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-cyan-200 bg-cyan-50/50 p-6 sm:p-8 space-y-4 max-w-3xl">
              <span className="inline-block rounded-full border border-[#159EAC]/30 bg-white px-3 py-1 text-xs font-semibold text-[#159EAC]">
                {lang === "ne"
                  ? "हालसम्म आधिकारिक पुरस्कार प्राप्त नभएको"
                  : "No Official Awards Yet"}
              </span>
              <h3 className="font-display text-xl font-bold text-[#159EAC]">
                {lang === "ne"
                  ? "सम्मानतर्फको हाम्रो यात्रा"
                  : "Our Journey Towards Recognition"}
              </h3>
              <p className="text-sm leading-relaxed text-slate-700">
                {lang === "ne"
                  ? "हरेक अर्थपूर्ण परिवर्तन सानो पाइलाबाट सुरु हुन्छ। UYCON ले हालसम्म कुनै आधिकारिक पुरस्कार वा सम्मान प्राप्त नगरेको भए तापनि, हामी समुदायको सेवा गर्न, युवाहरूलाई सशक्त बनाउन, वातावरण संरक्षण गर्न र दिगो सकारात्मक परिवर्तन ल्याउन निरन्तर प्रतिबद्ध छौँ।"
                  : "Every meaningful change begins with a small step. Although UYCON has not yet received any official awards or recognitions, we remain committed to serving communities, empowering young people, protecting our environment, and creating lasting positive change."}
              </p>
              <blockquote className="rounded-xl border-l-4 border-[#1ABBCD] bg-white p-4 text-sm font-semibold italic text-[#0F8591] shadow-2xs">
                {lang === "ne"
                  ? "“सम्मान हाम्रो गन्तव्य होइन; सकारात्मक सामाजिक प्रभाव नै हाम्रो लक्ष्य हो।”"
                  : "“Recognition is not our destination; positive social impact is our mission.”"}
              </blockquote>
            </div>
          ) : (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {content.awards.map((award) => (
                <div
                  key={award.id}
                  className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  {award.image_url && (
                    <img
                      src={award.image_url}
                      alt={pickText(award.title, lang)}
                      className="h-28 w-full sm:w-36 rounded-xl object-cover shrink-0"
                    />
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Award className="h-4 w-4 text-[#D49A2A]" />
                      <span className="text-xs font-semibold text-slate-500">
                        {award.issuer} • {award.year}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-[#1ABBCD]">
                      {pickText(award.title, lang)}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {pickText(award.description, lang)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div id="certificates">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-[#1ABBCD] sm:text-3xl">
              {lang === "ne"
                ? "दर्ता प्रमाणपत्र र कानुनी कागजात"
                : "Certificates & Legal Documents"}
            </h2>
            <Link
              href="/transparency"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#159EAC] hover:underline"
            >
              <span>{lang === "ne" ? "पूर्ण पारदर्शिता पोर्टल" : "Full Transparency Portal"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {/* Official Certificates: Registration & PAN */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {officialCerts.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-cyan-200 bg-white shadow-xs transition hover:border-[#1ABBCD]/60 hover:shadow-md"
              >
                {doc.preview_image && (
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(doc)}
                    className="group relative aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-100 text-left"
                    aria-label={pickText(doc.title, lang)}
                  >
                    <img
                      src={doc.preview_image}
                      alt={pickText(doc.title, lang)}
                      className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-slate-900/75 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-xs transition group-hover:bg-[#159EAC]">
                      <ZoomIn className="h-3.5 w-3.5" />
                      <span>{lang === "ne" ? "प्रमाणपत्र हेर्नुहोस्" : "View Full Scan"}</span>
                    </span>
                  </button>
                )}
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {doc.is_placeholder ? (
                        <PlaceholderBadge />
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                          <ShieldCheck className="h-3 w-3" />
                          {lang === "ne" ? "आधिकारिक प्रमाणित" : "Verified Official Document"}
                        </span>
                      )}
                      <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#159EAC]">
                        {doc.fiscal_year}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#159EAC]">
                      {pickText(doc.title, lang)}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {pickText(doc.description, lang)}
                    </p>
                    <p className="text-xs font-medium text-slate-500">
                      {lang === "ne" ? "जारी मिति:" : "Issued Date:"} {doc.publication_date} •{" "}
                      {doc.file_size_label}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                    {doc.preview_image && (
                      <button
                        type="button"
                        onClick={() => setPreviewDoc(doc)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#1ABBCD] hover:text-[#159EAC]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>{lang === "ne" ? "पूर्वावलोकन" : "Preview"}</span>
                      </button>
                    )}
                    <a
                      href={doc.file_url}
                      download
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#1ABBCD] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#149AA9]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{lang === "ne" ? "PDF डाउनलोड" : "Download PDF"}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Governance & Legal Documents */}
          {legalGovernanceDocs.length > 0 && (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {legalGovernanceDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="space-y-1">
                    {doc.is_placeholder && <PlaceholderBadge />}
                    <h3 className="font-display text-sm font-bold text-[#1ABBCD]">
                      {pickText(doc.title, lang)}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {doc.fiscal_year} • {doc.publication_date}
                    </p>
                  </div>
                  <a
                    href={doc.file_url}
                    download
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#1ABBCD] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#149AA9]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>PDF</span>
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Financial Audit Reports & Team Preview */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <FileCheck2 className="h-7 w-7 text-[#159EAC]" />
            <h3 className="mt-3 font-display text-xl font-bold text-[#1ABBCD]">
              {lang === "ne" ? "वित्तीय लेखापरीक्षण प्रतिवेदन" : "Financial Audit Reports"}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              {auditDocs.length > 0
                ? lang === "ne"
                  ? `${auditDocs.length} लेखापरीक्षण तथा वित्तीय कागजातहरू वर्ष अनुसार उपलब्ध छन्।`
                  : `Access ${auditDocs.length} published financial audit and transparency documents organized by fiscal year.`
                : lang === "ne"
                ? "२०८३/०८/०९ वि.सं. मा स्थापित — UYCON स्थापनाको पहिलो वर्षमा छ। प्रथम लेखापरीक्षण प्रतिवेदन आर्थिक वर्ष समाप्त भएपछि प्रकाशित गरिनेछ।"
                : "Established 2083/08/09 B.S. — UYCON is in its inaugural year. Our first independent CA audit report will be published after fiscal year-end."}
            </p>
            <Link
              href="/about/financial-reports"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#159EAC]"
            >
              <span>{lang === "ne" ? "वित्तीय पृष्ठ हेर्नुहोस्" : "View Financial Transparency"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <Users className="h-7 w-7 text-[#1ABBCD]" />
            <h3 className="mt-3 font-display text-xl font-bold text-[#1ABBCD]">
              {lang === "ne" ? "हाम्रो नेतृत्व र टोली" : "Leadership & Our Team"}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              {lang === "ne"
                ? "संस्थापक सदस्य, कार्यसमिति, सल्लाहकार, संयोजक र स्वयंसेवकहरूको विवरण हेर्नुहोस्।"
                : "Meet UYCON's founder members, executive committee, advisors, coordinators, and active volunteers."}
            </p>
            <Link
              href="/team"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1ABBCD]"
            >
              <span>{lang === "ne" ? "सबै सदस्यहरू हेर्नुहोस्" : "Meet Our Full Team"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <DocumentPreviewModal
        doc={previewDoc}
        lang={lang}
        onClose={() => setPreviewDoc(null)}
      />
    </div>
  );
}
