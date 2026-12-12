"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { PageHeader } from "./PageHeader";

export function GetInvolvedClient() {
  const { lang } = useLanguage();

  const [memberForm, setMemberForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    address: "",
    occupation: "",
    education: "",
    membership_type: "youth" as "general" | "youth" | "life",
    motivation: "",
    website_hp: "",
  });
  const [memberState, setMemberState] = useState<{
    status: "idle" | "loading" | "success" | "error";
    msg: string;
  }>({ status: "idle", msg: "" });

  const [internForm, setInternForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    institution: "",
    field_of_study: "",
    semester_or_year: "",
    area_of_interest: "education" as const,
    availability: "",
    statement_of_purpose: "",
    website_hp: "",
  });
  const [internState, setInternState] = useState<{
    status: "idle" | "loading" | "success" | "error";
    msg: string;
  }>({ status: "idle", msg: "" });

  async function submitMembership(e: React.FormEvent) {
    e.preventDefault();
    setMemberState({ status: "loading", msg: "" });
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "membership", data: memberForm }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit");
      setMemberState({
        status: "success",
        msg: "Membership application submitted successfully!",
      });
      setMemberForm({
        full_name: "",
        email: "",
        phone: "",
        address: "",
        occupation: "",
        education: "",
        membership_type: "youth",
        motivation: "",
        website_hp: "",
      });
    } catch (err) {
      setMemberState({
        status: "error",
        msg: err instanceof Error ? err.message : "Submission error",
      });
    }
  }

  async function submitInternship(e: React.FormEvent) {
    e.preventDefault();
    setInternState({ status: "loading", msg: "" });
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "internship", data: internForm }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit");
      setInternState({
        status: "success",
        msg: "Internship application submitted successfully!",
      });
      setInternForm({
        full_name: "",
        email: "",
        phone: "",
        institution: "",
        field_of_study: "",
        semester_or_year: "",
        area_of_interest: "education",
        availability: "",
        statement_of_purpose: "",
        website_hp: "",
      });
    } catch (err) {
      setInternState({
        status: "error",
        msg: err instanceof Error ? err.message : "Submission error",
      });
    }
  }

  return (
    <div className="bg-white">
      <PageHeader
        badge={lang === "ne" ? "सहभागिता" : "Join the Movement"}
        title={lang === "ne" ? "UYCON सँग संलग्न हुनुहोस्" : "Get Involved With UYCON"}
        subtitle={
          lang === "ne"
            ? "स्वयंसेवा, सदस्यता, विद्यार्थी प्रशिक्षण (Internship), वा कार्यक्रम सहयोगमार्फत समुदायमा परिवर्तन ल्याउनुहोस्।"
            : "Participate as a field volunteer, official member, student intern, or resource supporter."
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-16">
        {/* Volunteer Section */}
        <div
          id="volunteer"
          className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-[#159EAC]">
              <Users className="h-3.5 w-3.5" />
              <span>{lang === "ne" ? "स्वयंसेवक अवसर" : "Volunteer Opportunities"}</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#1ABBCD]">
              {lang === "ne"
                ? "युवा स्वयंसेवक पोर्टलमार्फत दर्ता हुनुहोस्"
                : "Register via the Dedicated UYCON Volunteer Portal"}
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              {lang === "ne"
                ? "शिक्षा मार्गदर्शन, सचेतना अभियान, स्वास्थ्य शिविर र वृक्षारोपण कार्यक्रममा आबद्ध हुन आफ्नो सीप, जिल्ला र समय तालिका सहित दर्ता गर्नुहोस्।"
                : "Submit your skills, qualifications, preferred district, and availability to join our verified Education, Awareness, Health, and Environment programs."}
            </p>
            <ul className="flex flex-wrap gap-3 text-xs font-medium text-slate-700 pt-1">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#159EAC]" />
                Code of Conduct & Safeguarding Orientation
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#159EAC]" />
                Program Assignment & Skill Matching
              </li>
            </ul>
          </div>
          <Link
            href="/volunteer-portal"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#159EAC] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0F8591]"
          >
            <span>{lang === "ne" ? "स्वयंसेवक पोर्टल खोल्नुहोस्" : "Open Volunteer Portal"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Membership + Internship */}
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Membership */}
          <div
            id="membership"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs"
          >
            <div className="flex items-center gap-2 text-[#1ABBCD]">
              <UserPlus className="h-5 w-5 text-[#D49A2A]" />
              <h2 className="font-display text-2xl font-bold">
                {lang === "ne" ? "सदस्यता आवेदन" : "Membership Application"}
              </h2>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              {lang === "ne"
                ? "UYCON को विधान अनुसार योग्य युवा तथा नागरिकहरूले सामान्य, युवा वा आजीवन सदस्यताका लागि आवेदन दिन सक्छन्।"
                : "Eligibility: Nepali youth and community advocates committed to UYCON's non-partisan, transparent mission and Code of Conduct."}
            </p>

            <form onSubmit={submitMembership} className="mt-6 space-y-4">
              <input
                type="text"
                value={memberForm.website_hp}
                onChange={(e) =>
                  setMemberForm({ ...memberForm, website_hp: e.target.value })
                }
                className="hidden"
                tabIndex={-1}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={memberForm.full_name}
                  onChange={(e) =>
                    setMemberForm({ ...memberForm, full_name: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={memberForm.email}
                  onChange={(e) =>
                    setMemberForm({ ...memberForm, email: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number *"
                  value={memberForm.phone}
                  onChange={(e) =>
                    setMemberForm({ ...memberForm, phone: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Address / District *"
                  value={memberForm.address}
                  onChange={(e) =>
                    setMemberForm({ ...memberForm, address: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Occupation *"
                  value={memberForm.occupation}
                  onChange={(e) =>
                    setMemberForm({ ...memberForm, occupation: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Education Qualification *"
                  value={memberForm.education}
                  onChange={(e) =>
                    setMemberForm({ ...memberForm, education: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <select
                value={memberForm.membership_type}
                onChange={(e) =>
                  setMemberForm({
                    ...memberForm,
                    membership_type: e.target.value as "general" | "youth" | "life",
                  })
                }
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              >
                <option value="youth">Youth Member</option>
                <option value="general">General Member</option>
                <option value="life">Life Member</option>
              </select>
              <textarea
                rows={3}
                required
                placeholder="Motivation for joining UYCON *"
                value={memberForm.motivation}
                onChange={(e) =>
                  setMemberForm({ ...memberForm, motivation: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                disabled={memberState.status === "loading"}
                className="w-full rounded-xl bg-[#1ABBCD] px-5 py-3 text-sm font-semibold text-white hover:bg-[#149AA9] disabled:opacity-60"
              >
                {memberState.status === "loading"
                  ? "Submitting..."
                  : "Apply for Membership"}
              </button>
              {memberState.msg && (
                <p
                  className={`text-xs font-semibold ${
                    memberState.status === "success"
                      ? "text-[#159EAC]"
                      : "text-red-600"
                  }`}
                >
                  {memberState.msg}
                </p>
              )}
            </form>
          </div>

          {/* Internship */}
          <div
            id="internship"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs"
          >
            <div className="flex items-center gap-2 text-[#1ABBCD]">
              <GraduationCap className="h-5 w-5 text-[#159EAC]" />
              <h2 className="font-display text-2xl font-bold">
                {lang === "ne" ? "प्रशिक्षण (Internship) अवसर" : "Student Internship Program"}
              </h2>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              {lang === "ne"
                ? "विश्वविद्यालय तथा कलेजका विद्यार्थीहरूका लागि सामुदायिक परियोजना, अनुसन्धान र सञ्चार क्षेत्रमा व्यावहारिक अनुभव।"
                : "Structured field and research internships for college and university students seeking professional NGO development experience."}
            </p>

            <form onSubmit={submitInternship} className="mt-6 space-y-4">
              <input
                type="text"
                value={internForm.website_hp}
                onChange={(e) =>
                  setInternForm({ ...internForm, website_hp: e.target.value })
                }
                className="hidden"
                tabIndex={-1}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={internForm.full_name}
                  onChange={(e) =>
                    setInternForm({ ...internForm, full_name: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={internForm.email}
                  onChange={(e) =>
                    setInternForm({ ...internForm, email: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number *"
                  value={internForm.phone}
                  onChange={(e) =>
                    setInternForm({ ...internForm, phone: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="College / University *"
                  value={internForm.institution}
                  onChange={(e) =>
                    setInternForm({ ...internForm, institution: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Field of Study *"
                  value={internForm.field_of_study}
                  onChange={(e) =>
                    setInternForm({
                      ...internForm,
                      field_of_study: e.target.value,
                    })
                  }
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Current Semester / Year *"
                  value={internForm.semester_or_year}
                  onChange={(e) =>
                    setInternForm({
                      ...internForm,
                      semester_or_year: e.target.value,
                    })
                  }
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <select
                  value={internForm.area_of_interest}
                  onChange={(e) =>
                    setInternForm({
                      ...internForm,
                      area_of_interest: e.target.value as typeof internForm.area_of_interest,
                    })
                  }
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                >
                  <option value="education">Education</option>
                  <option value="awareness">Awareness</option>
                  <option value="health">Health</option>
                  <option value="environment">Environment</option>
                  <option value="communications">Communications & Media</option>
                  <option value="operations">Operations & Research</option>
                </select>
                <input
                  type="text"
                  required
                  placeholder="Availability (e.g. 3 months) *"
                  value={internForm.availability}
                  onChange={(e) =>
                    setInternForm({ ...internForm, availability: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <textarea
                rows={3}
                required
                placeholder="Statement of purpose & learning goals *"
                value={internForm.statement_of_purpose}
                onChange={(e) =>
                  setInternForm({
                    ...internForm,
                    statement_of_purpose: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                disabled={internState.status === "loading"}
                className="w-full rounded-xl bg-[#159EAC] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0F8591] disabled:opacity-60"
              >
                {internState.status === "loading"
                  ? "Submitting..."
                  : "Submit Internship Application"}
              </button>
              {internState.msg && (
                <p
                  className={`text-xs font-semibold ${
                    internState.status === "success"
                      ? "text-[#159EAC]"
                      : "text-red-600"
                  }`}
                >
                  {internState.msg}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Support Our Activities */}
        <div
          id="support"
          className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 text-[#1ABBCD]">
            <HeartHandshake className="h-6 w-6 text-[#159EAC]" />
            <h2 className="font-display text-2xl font-bold">
              {lang === "ne" ? "हाम्रा गतिविधिहरूलाई सहयोग" : "Support Our Activities"}
            </h2>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Financial Support",
                desc: "Transparent project grants and audited community program contributions.",
              },
              {
                title: "Technical Support",
                desc: "Training workshops, medical expertise, digital tools, and curriculum guidance.",
              },
              {
                title: "Educational Support",
                desc: "Books, stationery, school supplies, scholarships, and mentorship hours.",
              },
              {
                title: "Material & In-Kind",
                desc: "Hygiene kits, saplings, first-aid supplies, and community event logistics.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <ShieldCheck className="h-5 w-5 text-[#D49A2A]" />
                <h3 className="mt-2 font-display text-base font-bold text-[#1ABBCD]">
                  {card.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link
              href="/donate"
              className="btn-donate-highlight inline-flex items-center gap-2 rounded-xl border border-[#D49A2A]/60 bg-gradient-to-r from-[#159EAC] to-[#0F8591] px-5 py-3 text-sm font-bold text-white"
            >
              <span>{lang === "ne" ? "सहयोग तथा दान विवरण हेर्नुहोस्" : "View Donation & Support Details"}</span>
              <ArrowRight className="h-4 w-4 text-amber-200" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
