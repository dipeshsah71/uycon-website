"use client";

import React, { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Download,
  FileText,
  Handshake,
  Send,
} from "lucide-react";
import type { PublicContent } from "@/lib/db";
import { pickText } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";
import { PageHeader } from "./PageHeader";
import { PlaceholderBadge } from "./PlaceholderBadge";

const PARTNER_TYPES = [
  "National and International NGOs / INGOs",
  "Corporate CSR Partners",
  "Government Institutions",
  "Municipalities & Local Authorities",
  "Schools, Colleges & Universities",
  "Hospitals & Healthcare Institutions",
  "Financial Institutions",
  "Environmental Organizations",
  "Development Agencies",
  "National & International Funding Agencies",
  "Individual Donors & Sponsors",
  "Others",
];

const OPPORTUNITIES = [
  "Project-Based Collaboration",
  "Financial Support & Grants",
  "Technical Assistance",
  "Resource & Knowledge Sharing",
  "Joint Social Initiatives",
  "Institutional Partnerships",
  "Research & Development Collaboration",
  "Others",
];

export function PartnershipClient({ content }: { content: PublicContent }) {
  const { lang } = useLanguage();
  const [form, setForm] = useState({
    organization_name: "",
    organization_type: "NGO / INGO",
    contact_person: "",
    email: "",
    phone: "",
    country: "Nepal",
    area_of_interest: "Education",
    proposed_collaboration: "",
    message: "",
    website_hp: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const portfolioDocs = content.documents.filter((d) =>
    [
      "partnership_profile",
      "proposal",
      "concept_note",
      "annual_report",
      "certificate",
    ].includes(d.category)
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "partnership", data: form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      setStatus("success");
      setFeedback(
        lang === "ne"
          ? "तपाईँको साझेदारी प्रस्ताव सफलतापूर्वक प्राप्त भयो। हाम्रो टोलीले छिट्टै सम्पर्क गर्नेछ।"
          : "Your partnership inquiry has been submitted. Our partnerships team will respond shortly."
      );
      setForm({
        organization_name: "",
        organization_type: "NGO / INGO",
        contact_person: "",
        email: "",
        phone: "",
        country: "Nepal",
        area_of_interest: "Education",
        proposed_collaboration: "",
        message: "",
        website_hp: "",
      });
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Failed to submit");
    }
  }

  return (
    <div className="bg-white">
      <PageHeader
        badge={lang === "ne" ? "रणनीतिक सहकार्य" : "Strategic Partnerships"}
        title={
          lang === "ne"
            ? "सँगै मिलेर, हामी अझ ठूलो प्रभाव सिर्जना गर्न सक्छौँ।"
            : "Together, We Can Create Greater Impact."
        }
        subtitle={
          lang === "ne"
            ? "नेपालभरि शिक्षा, सचेतना, स्वास्थ्य र वातावरणमा दिगो परिवर्तन ल्याउन राष्ट्रिय तथा अन्तर्राष्ट्रिय संस्थाहरूसँग सहकार्यको निमन्त्रणा।"
            : "Collaborate with United Youth Crew of Nepal (UYCON) to co-design transparent, community-rooted programs across Nepal."
        }
        breadcrumbLabel={lang === "ne" ? "साझेदारी" : "Partnership"}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-16">
        {/* Invited Partners & Opportunities */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-[#1ABBCD]">
              <Building2 className="h-5 w-5 text-[#159EAC]" />
              <h2 className="font-display text-xl font-bold">
                {lang === "ne" ? "सहकार्यका लागि आमन्त्रित संस्थाहरू" : "Who We Collaborate With"}
              </h2>
            </div>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {PARTNER_TYPES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-xl bg-white p-3 text-xs font-medium text-slate-700 border border-slate-200/80"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#159EAC]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-[#1ABBCD] p-6 sm:p-8 text-white">
            <div className="flex items-center gap-2">
              <Handshake className="h-5 w-5 text-amber-300" />
              <h2 className="font-display text-xl font-bold">
                {lang === "ne" ? "साझेदारीका अवसरहरू" : "Partnership Opportunities"}
              </h2>
            </div>
            <ul className="mt-5 space-y-3">
              {OPPORTUNITIES.map((opp) => (
                <li
                  key={opp}
                  className="flex items-center gap-3 rounded-xl bg-white/8 px-4 py-3 text-sm font-medium border border-white/10"
                >
                  <span className="h-2 w-2 rounded-full bg-amber-300" />
                  <span>{opp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Downloadable Organizational Partnership Portfolio */}
        <div>
          <h2 className="font-display text-2xl font-bold text-[#1ABBCD]">
            {lang === "ne"
              ? "संस्थागत साझेदारी पोर्टफोलियो (डाउनलोड)"
              : "Organizational Partnership Portfolio"}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {lang === "ne"
              ? "संस्थागत परिचय, साझेदारी प्रस्ताव, अवधारणा पत्र, वार्षिक प्रतिवेदन र कानुनी कागजातहरू डाउनलोड गर्नुहोस्।"
              : "Download UYCON's organizational profile, partnership proposal, concept notes, annual reports, and official legal documents."}
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {portfolioDocs.map((doc) => (
              <div
                key={doc.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <FileText className="h-5 w-5 text-[#159EAC]" />
                    {doc.is_placeholder && <PlaceholderBadge />}
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold text-[#1ABBCD]">
                    {pickText(doc.title, lang)}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {doc.fiscal_year} • {doc.file_size_label}
                  </p>
                </div>
                <a
                  href={doc.file_url}
                  download
                  className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1ABBCD] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#149AA9]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{lang === "ne" ? "डाउनलोड PDF" : "Download PDF"}</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Partnership Inquiry Form */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#1ABBCD]">
              {lang === "ne" ? "साझेदारी प्रस्ताव फारम" : "Partnership Inquiry Form"}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {lang === "ne"
                ? "तपाईँको संस्थाको विवरण र सहकार्यको प्रस्ताव पठाउनुहोस्।"
                : "Share your organization details and proposed collaboration directly with UYCON leadership."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
            {/* Honeypot */}
            <input
              type="text"
              name="website_hp"
              value={form.website_hp}
              onChange={(e) => setForm({ ...form, website_hp: e.target.value })}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Organization Name *
              </label>
              <input
                type="text"
                required
                value={form.organization_name}
                onChange={(e) =>
                  setForm({ ...form, organization_name: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#1ABBCD] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Organization Type *
              </label>
              <select
                value={form.organization_type}
                onChange={(e) =>
                  setForm({ ...form, organization_type: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#1ABBCD] focus:outline-none"
              >
                <option value="NGO / INGO">NGO / INGO</option>
                <option value="Corporate CSR">Corporate CSR</option>
                <option value="Government / Municipality">Government / Municipality</option>
                <option value="School / University">School / College / University</option>
                <option value="Hospital / Health Institution">Hospital / Healthcare</option>
                <option value="Development / Funding Agency">Development / Funding Agency</option>
                <option value="Individual Donor / Sponsor">Individual Donor / Sponsor</option>
                <option value="Others">Others</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Contact Person *
              </label>
              <input
                type="text"
                required
                value={form.contact_person}
                onChange={(e) =>
                  setForm({ ...form, contact_person: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#1ABBCD] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#1ABBCD] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#1ABBCD] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Country *
              </label>
              <input
                type="text"
                required
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#1ABBCD] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Area of Interest *
              </label>
              <select
                value={form.area_of_interest}
                onChange={(e) =>
                  setForm({ ...form, area_of_interest: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#1ABBCD] focus:outline-none"
              >
                <option value="Education">Education</option>
                <option value="Awareness">Awareness</option>
                <option value="Health">Health</option>
                <option value="Environment">Environment</option>
                <option value="Youth Empowerment">Youth Empowerment</option>
                <option value="Community Development">Community Development</option>
                <option value="Others">Others</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Proposed Collaboration *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Joint school literacy camp / CSR grant"
                value={form.proposed_collaboration}
                onChange={(e) =>
                  setForm({ ...form, proposed_collaboration: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#1ABBCD] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Message *
              </label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#1ABBCD] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#159EAC] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0F8591] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>
                  {status === "submitting"
                    ? "Submitting..."
                    : "Submit Partnership Inquiry"}
                </span>
              </button>

              {feedback && (
                <p
                  className={`text-sm font-medium ${
                    status === "success" ? "text-[#159EAC]" : "text-red-600"
                  }`}
                >
                  {feedback}
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
