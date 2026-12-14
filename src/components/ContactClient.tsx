"use client";

import React, { useState } from "react";
import {
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { pickText } from "@/lib/i18n";
import type { SiteSettings } from "@/types/cms";
import { useLanguage } from "./LanguageProvider";
import { PageHeader } from "./PageHeader";
import {
  FacebookIcon,
  InstagramIcon,
  TiktokIcon,
  YoutubeIcon,
} from "./SocialIcons";

export function ContactClient({ settings }: { settings: SiteSettings }) {
  const { lang } = useLanguage();
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    subject: "",
    message: "",
    website_hp: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "contact", data: form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send message");
      setStatus("success");
      setFeedback(
        lang === "ne"
          ? "तपाईँको सन्देश सफलतापूर्वक पठाइयो। हामी छिट्टै जवाफ दिनेछौँ।"
          : "Thank you for contacting UYCON. Your message has been received and logged."
      );
      setForm({
        full_name: "",
        email: "",
        subject: "",
        message: "",
        website_hp: "",
      });
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Failed to send");
    }
  }

  const whatsappClean = settings.whatsapp_number.replace(/[^\d]/g, "");

  return (
    <div className="bg-white">
      <PageHeader
        badge={lang === "ne" ? "हामीसँग जोडिनुहोस्" : "Reach Out"}
        title={lang === "ne" ? "सम्पर्क गर्नुहोस्" : "Contact Us"}
        subtitle={
          lang === "ne"
            ? "कार्यक्रम, साझेदारी, स्वयंसेवा वा पारदर्शितासम्बन्धी कुनै पनि जिज्ञासाका लागि सम्पर्क गर्नुहोस्।"
            : "Connect with United Youth Crew of Nepal (UYCON) for inquiries, partnerships, volunteering, or official documentation requests."
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Details + Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-5">
              <h2 className="font-display text-xl font-bold text-[#1ABBCD]">
                {lang === "ne" ? "आधिकारिक सम्पर्क विवरण" : "Official Contact Details"}
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#159EAC]" />
                  <div>
                    <span className="block text-xs text-slate-500">Email</span>
                    <a
                      href={`mailto:${settings.email}`}
                      className="font-semibold text-[#1ABBCD] hover:underline"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#159EAC]" />
                  <div>
                    <span className="block text-xs text-slate-500">Phone</span>
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                      className="font-semibold text-[#1ABBCD] hover:underline"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#159EAC]" />
                  <div>
                    <span className="block text-xs text-slate-500">
                      Office Address
                    </span>
                    <span className="font-semibold text-[#1ABBCD]">
                      {pickText(settings.office_address, lang)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200">
                <span className="block text-xs font-semibold text-slate-500 mb-2.5">
                  {lang === "ne" ? "सामाजिक सञ्जाल" : "Follow UYCON"}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {[
                    { href: settings.facebook_url, icon: FacebookIcon, label: "Facebook" },
                    { href: settings.instagram_url, icon: InstagramIcon, label: "Instagram" },
                    { href: settings.tiktok_url, icon: TiktokIcon, label: "TikTok" },
                    { href: settings.youtube_url, icon: YoutubeIcon, label: "YouTube" },
                  ]
                    .filter((s) => s.href)
                    .map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={social.label}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#159EAC] hover:bg-[#1ABBCD] hover:text-white hover:border-[#1ABBCD] transition-colors"
                      >
                        <social.icon className="h-4 w-4" />
                        <span>{social.label}</span>
                      </a>
                    ))}
                </div>
              </div>

              {whatsappClean ? (
                <a
                  href={`https://wa.me/${whatsappClean}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#159EAC] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0F8591]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              ) : (
                <p className="rounded-xl border border-dashed border-slate-300 bg-white p-3 text-xs text-slate-500">
                  WhatsApp quick-connect button activates automatically once a verified WhatsApp number is configured in Admin CMS → Site Settings.
                </p>
              )}
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              <iframe
                title="UYCON Office Location Map"
                src={settings.google_maps_embed_url}
                className="h-64 w-full border-0"
                loading="lazy"
              />
              <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs text-slate-600">
                  {pickText(settings.office_address, lang)}
                </span>
                <a
                  href={settings.google_maps_link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1ABBCD] hover:text-[#159EAC]"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="font-display text-2xl font-bold text-[#1ABBCD]">
              {lang === "ne" ? "हामीलाई सन्देश पठाउनुहोस्" : "Send Us a Message"}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {lang === "ne"
                ? "कृपया तलको फारम भर्नुहोस्। हाम्रो टोलीले छिट्टै सम्पर्क गर्नेछ।"
                : "Complete the form below and an authorized UYCON coordinator will respond."}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <input
                type="text"
                value={form.website_hp}
                onChange={(e) => setForm({ ...form, website_hp: e.target.value })}
                className="hidden"
                tabIndex={-1}
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.full_name}
                    onChange={(e) =>
                      setForm({ ...form, full_name: e.target.value })
                    }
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
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Subject *
                </label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Message *
                </label>
                <textarea
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1ABBCD] px-6 py-3 text-sm font-semibold text-white hover:bg-[#149AA9] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </span>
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
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
