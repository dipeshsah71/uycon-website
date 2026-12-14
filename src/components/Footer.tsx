"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  TiktokIcon,
  YoutubeIcon,
} from "./SocialIcons";
import { UI_DICT, pickText } from "@/lib/i18n";
import type { SiteSettings } from "@/types/cms";
import { useLanguage } from "./LanguageProvider";
import { UyconLogo } from "./UyconLogo";

export function Footer({ settings }: { settings: SiteSettings }) {
  const { lang } = useLanguage();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setMsg("");
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "newsletter",
          data: { email: email.trim(), website_hp: "" },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to subscribe");
      setStatus("success");
      setEmail("");
      setMsg(
        lang === "ne"
          ? "तपाईँको इमेल सफलतापूर्वक दर्ता भयो।"
          : "Thank you for subscribing to UYCON updates."
      );
    } catch (err) {
      setStatus("error");
      setMsg(err instanceof Error ? err.message : "Subscription failed.");
    }
  }

  return (
    <footer className="bg-gradient-to-b from-[#1ABBCD] to-[#1296A6] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Org Intro */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <UyconLogo className="h-11 w-11 shrink-0" />
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {pickText(settings.org_name, lang)}
                </h3>
                <p className="text-xs font-medium text-cyan-50">
                  {pickText(settings.tagline, lang)}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/90">
              {lang === "ne"
                ? "शिक्षा, सचेतना, स्वास्थ्य, वातावरण, युवा सशक्तीकरण र समुदाय विकासमा समर्पित युवा-नेतृत्वको गैर-सरकारी संस्था।"
                : "A youth-led non-governmental organization advancing Education, Awareness, Health, Environment, Youth Empowerment, and Community Development across Nepal."}
            </p>
            <div className="flex items-center gap-3 pt-1">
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
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 text-white hover:bg-white hover:text-[#1296A6] transition-colors"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              {pickText(UI_DICT.footer.quickLinks, lang)}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-amber-300 transition-colors">
                  {pickText(UI_DICT.nav.about, lang)}
                </Link>
              </li>
              <li>
                <Link href="/what-we-do" className="hover:text-amber-300 transition-colors">
                  {pickText(UI_DICT.nav.whatWeDo, lang)}
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-amber-300 transition-colors">
                  {pickText(UI_DICT.nav.team, lang)}
                </Link>
              </li>
              <li>
                <Link href="/impact" className="hover:text-amber-300 transition-colors">
                  {pickText(UI_DICT.nav.impact, lang)}
                </Link>
              </li>
              <li>
                <Link href="/partnership" className="hover:text-amber-300 transition-colors">
                  {pickText(UI_DICT.nav.partnership, lang)}
                </Link>
              </li>
              <li>
                <Link href="/donors" className="hover:text-amber-300 transition-colors">
                  {pickText(UI_DICT.nav.donors, lang)}
                </Link>
              </li>
            </ul>
          </div>

          {/* Important Sections */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              {pickText(UI_DICT.footer.sections, lang)}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/transparency" className="hover:text-amber-300 transition-colors">
                  {pickText(UI_DICT.nav.transparency, lang)}
                </Link>
              </li>
              <li>
                <Link
                  href="/about/financial-reports"
                  className="hover:text-amber-300 transition-colors"
                >
                  {pickText(UI_DICT.nav.financialReports, lang)}
                </Link>
              </li>
              <li>
                <Link href="/volunteer-portal" className="hover:text-amber-300 transition-colors">
                  {pickText(UI_DICT.nav.volunteerPortal, lang)}
                </Link>
              </li>
              <li>
                <Link href="/get-involved" className="hover:text-amber-300 transition-colors">
                  {pickText(UI_DICT.nav.getInvolved, lang)}
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-amber-300 transition-colors">
                  {pickText(UI_DICT.nav.resources, lang)}
                </Link>
              </li>
              <li>
                <Link href="/donate" className="hover:text-amber-300 transition-colors">
                  {pickText(UI_DICT.nav.donate, lang)}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-5">
            <div>
              <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
                {pickText(UI_DICT.footer.contactInfo, lang)}
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-white/90">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <span>{pickText(settings.office_address, lang)}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-white" />
                  <a href={`mailto:${settings.email}`} className="hover:text-white underline-offset-2 hover:underline">
                    {settings.email}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-white" />
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="hover:text-white underline-offset-2 hover:underline"
                  >
                    {settings.phone}
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-xl bg-white/15 p-4 border border-white/25">
              <h5 className="text-sm font-semibold text-white">
                {pickText(UI_DICT.footer.newsletterTitle, lang)}
              </h5>
              <p className="mt-1 text-xs text-white/90">
                {pickText(UI_DICT.footer.newsletterDesc, lang)}
              </p>
              <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.org"
                  className="w-full rounded-lg border border-white/30 bg-white/20 px-3 py-2 text-xs text-white placeholder:text-white/75 focus:border-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="shrink-0 rounded-lg bg-white px-3 py-2 text-xs font-bold text-[#1296A6] hover:bg-cyan-50 disabled:opacity-60"
                >
                  {pickText(UI_DICT.footer.subscribe, lang)}
                </button>
              </form>
              {status === "success" && (
                <p className="mt-2 flex items-center gap-1 text-xs text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{msg}</span>
                </p>
              )}
              {status === "error" && (
                <p className="mt-2 text-xs text-amber-300">{msg}</p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-8 text-xs text-white/90 sm:flex-row">
          <p>
            © {new Date().getFullYear()} United Youth Crew of Nepal (UYCON).{" "}
            {lang === "ne" ? "सर्वाधिकार सुरक्षित।" : "All rights reserved."}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/legal/privacy" className="hover:underline">
              {pickText(UI_DICT.footer.privacy, lang)}
            </Link>
            <Link href="/legal/terms" className="hover:underline">
              {pickText(UI_DICT.footer.terms, lang)}
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 font-semibold text-white hover:underline"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{pickText(UI_DICT.footer.adminPortal, lang)}</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
