"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock, ShieldCheck, UserCheck } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { PageHeader } from "./PageHeader";

const INTEREST_OPTIONS = [
  "Education & Mentorship",
  "Social Awareness & Human Rights",
  "Community Health & WASH",
  "Environment & Climate Action",
  "Media, Photography & Communications",
  "Event Coordination & Logistics",
];

export function VolunteerPortalClient() {
  const { lang } = useLanguage();
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    address: "",
    district: "",
    skills: "",
    qualifications: "",
    interests: ["Education & Mentorship"] as string[],
    preferred_location: "",
    availability: "Weekends & Holidays",
    previous_experience: "",
    consent_privacy: false,
    website_hp: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  function toggleInterest(item: string) {
    setForm((prev) => {
      const exists = prev.interests.includes(item);
      const next = exists
        ? prev.interests.filter((x) => x !== item)
        : [...prev.interests, item];
      return { ...prev, interests: next };
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.consent_privacy) {
      setStatus("error");
      setFeedback("Please accept the Volunteer Privacy & Safeguarding notice.");
      return;
    }
    setStatus("submitting");
    setFeedback("");
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "volunteer", data: form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      setStatus("success");
      setFeedback(
        lang === "ne"
          ? "तपाईँको स्वयंसेवक आवेदन सुरक्षित रूपमा दर्ता भयो! हाम्रो टोलीले समीक्षा गरी सम्पर्क गर्नेछ।"
          : "Your volunteer registration has been securely received! Our volunteer coordination team will review your skills and contact you."
      );
      setForm({
        full_name: "",
        email: "",
        phone: "",
        address: "",
        district: "",
        skills: "",
        qualifications: "",
        interests: ["Education & Mentorship"],
        preferred_location: "",
        availability: "Weekends & Holidays",
        previous_experience: "",
        consent_privacy: false,
        website_hp: "",
      });
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Submission failed");
    }
  }

  return (
    <div className="bg-white">
      <PageHeader
        badge={lang === "ne" ? "स्वयंसेवक प्रणाली" : "Volunteer Management Portal"}
        title={lang === "ne" ? "स्वयंसेवक दर्ता पोर्टल" : "UYCON Volunteer Portal"}
        subtitle={
          lang === "ne"
            ? "व्यक्तिगत गोपनीयता सुरक्षासहितको आधिकारिक स्वयंसेवक दर्ता प्रणाली।"
            : "Register your skills, qualifications, preferred district, and availability to serve with verified UYCON field programs."
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Guidelines & Privacy Sidebar */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#1ABBCD]">
                <ShieldCheck className="h-5 w-5 text-[#159EAC]" />
                <h2 className="font-display text-lg font-bold">
                  {lang === "ne" ? "स्वयंसेवक मार्गनिर्देशन" : "Volunteer Guidelines"}
                </h2>
              </div>
              <ul className="space-y-2.5 text-xs leading-relaxed text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#159EAC] mt-0.5" />
                  <span>Uphold UYCON&apos;s Code of Conduct and Child Safeguarding Policy at all times.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#159EAC] mt-0.5" />
                  <span>Applications are reviewed by coordinators and matched by skill category and district.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#159EAC] mt-0.5" />
                  <span>Active volunteers receive orientation and verified service certificates.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
              <div className="flex items-center gap-2 text-[#1ABBCD]">
                <Lock className="h-4 w-4 text-[#159EAC]" />
                <h3 className="font-display text-sm font-bold">
                  {lang === "ne" ? "व्यक्तिगत डेटा सुरक्षा" : "Privacy Protection"}
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                Your contact details and personal records are stored securely and are never exposed publicly. Only authorized UYCON coordinators can review applications inside the protected Admin Dashboard.
              </p>
              <Link
                href="/legal/privacy"
                className="mt-2 inline-block text-xs font-semibold text-[#159EAC] underline"
              >
                Read Privacy Policy
              </Link>
            </div>
          </div>

          {/* Registration Form */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <UserCheck className="h-6 w-6 text-[#159EAC]" />
              <h2 className="font-display text-2xl font-bold text-[#1ABBCD]">
                {lang === "ne" ? "स्वयंसेवक आवेदन फारम" : "Volunteer Registration Form"}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <input
                type="text"
                value={form.website_hp}
                onChange={(e) => setForm({ ...form, website_hp: e.target.value })}
                className="hidden"
                tabIndex={-1}
              />

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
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
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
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
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Current District *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Kathmandu, Kaski, Morang"
                  value={form.district}
                  onChange={(e) => setForm({ ...form, district: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Address *
                </label>
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Skills *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Teaching, First Aid, Graphic Design"
                  value={form.skills}
                  onChange={(e) => setForm({ ...form, skills: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Academic / Professional Qualifications *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Bachelor's in Public Health / +2"
                  value={form.qualifications}
                  onChange={(e) =>
                    setForm({ ...form, qualifications: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Areas of Interest * (Select one or more)
                </label>
                <div className="grid gap-2 sm:grid-cols-2">
                  {INTEREST_OPTIONS.map((opt) => {
                    const checked = form.interests.includes(opt);
                    return (
                      <label
                        key={opt}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-xs font-medium transition-colors ${
                          checked
                            ? "border-[#159EAC] bg-emerald-50 text-[#1ABBCD]"
                            : "border-slate-200 bg-slate-50 text-slate-700"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleInterest(opt)}
                          className="accent-[#159EAC]"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Preferred Volunteering Location *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Kathmandu Valley / Remote / Rural Nepal"
                  value={form.preferred_location}
                  onChange={(e) =>
                    setForm({ ...form, preferred_location: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Availability *
                </label>
                <select
                  value={form.availability}
                  onChange={(e) =>
                    setForm({ ...form, availability: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                >
                  <option value="Weekends & Holidays">Weekends & Holidays</option>
                  <option value="Part-time (10-15 hrs/week)">Part-time (10-15 hrs/week)</option>
                  <option value="Full-time / Field Camp">Full-time / Field Camp</option>
                  <option value="Project-Based">Project-Based</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Previous Volunteering / Community Experience
                </label>
                <textarea
                  rows={3}
                  value={form.previous_experience}
                  onChange={(e) =>
                    setForm({ ...form, previous_experience: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent_privacy}
                    onChange={(e) =>
                      setForm({ ...form, consent_privacy: e.target.checked })
                    }
                    className="mt-0.5 accent-[#159EAC]"
                  />
                  <span>
                    I consent to UYCON processing my volunteer application securely in accordance with the Privacy Policy and Volunteer Code of Conduct.
                  </span>
                </label>
              </div>

              <div className="sm:col-span-2 space-y-3">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full rounded-xl bg-[#159EAC] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0F8591] disabled:opacity-60"
                >
                  {status === "submitting"
                    ? "Submitting Registration..."
                    : "Submit Volunteer Application"}
                </button>
                {feedback && (
                  <p
                    className={`text-sm font-semibold ${
                      status === "success" ? "text-[#159EAC]" : "text-red-600"
                    }`}
                  >
                    {feedback}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
