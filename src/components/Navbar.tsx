"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Globe,
  HeartHandshake,
  Menu,
  Search,
  X,
} from "lucide-react";
import { UI_DICT, pickText } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";
import { UyconLogo } from "./UyconLogo";

interface SearchResult {
  type: string;
  title: string;
  titleNe: string;
  subtitle: string;
  href: string;
}

export function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    if (!searchOpen) return;
    const trimmed = query.trim();
    if (!trimmed) return;
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`);
        const data = await res.json();
        setResults(data.results || []);
      } catch {
        setResults([]);
      } finally {
        setSearching(false);
      }
    }, 220);
    return () => clearTimeout(timer);
  }, [query, searchOpen]);

  const navItems = [
    { href: "/", label: pickText(UI_DICT.nav.home, lang) },
    {
      href: "/about",
      label: pickText(UI_DICT.nav.about, lang),
      children: [
        {
          href: "/about",
          label: lang === "ne" ? "संस्थाको परिचय" : "Organization Overview",
        },
        {
          href: "/about#progress",
          label: lang === "ne" ? "हाम्रो प्रगति" : "Our Progress & Timeline",
        },
        {
          href: "/about#awards",
          label: lang === "ne" ? "सम्मान तथा पुरस्कार" : "Awards & Recognition",
        },
        {
          href: "/about#certificates",
          label:
            lang === "ne"
              ? "प्रमाणपत्र र कानुनी कागजात"
              : "Certificates & Legal Docs",
        },
        {
          href: "/about/financial-reports",
          label: pickText(UI_DICT.nav.financialReports, lang),
        },
        {
          href: "/transparency",
          label: pickText(UI_DICT.nav.transparency, lang),
        },
      ],
    },
    {
      href: "/what-we-do",
      label: pickText(UI_DICT.nav.whatWeDo, lang),
      children: [
        { href: "/what-we-do/education", label: lang === "ne" ? "शिक्षा" : "Education" },
        { href: "/what-we-do/awareness", label: lang === "ne" ? "सचेतना" : "Awareness" },
        { href: "/what-we-do/health", label: lang === "ne" ? "स्वास्थ्य" : "Health" },
        { href: "/what-we-do/environment", label: lang === "ne" ? "वातावरण" : "Environment" },
      ],
    },
    { href: "/team", label: pickText(UI_DICT.nav.team, lang) },
    { href: "/impact", label: pickText(UI_DICT.nav.impact, lang) },
    { href: "/partnership", label: pickText(UI_DICT.nav.partnership, lang) },
    {
      href: "/get-involved",
      label: pickText(UI_DICT.nav.getInvolved, lang),
      children: [
        {
          href: "/get-involved#volunteer",
          label: lang === "ne" ? "स्वयंसेवक बन्नुहोस्" : "Volunteer Opportunities",
        },
        {
          href: "/volunteer-portal",
          label: pickText(UI_DICT.nav.volunteerPortal, lang),
        },
        {
          href: "/get-involved#membership",
          label: lang === "ne" ? "सदस्यता आवेदन" : "Membership",
        },
        {
          href: "/get-involved#internship",
          label: lang === "ne" ? "प्रशिक्षण (Internship)" : "Internship",
        },
        {
          href: "/get-involved#support",
          label: lang === "ne" ? "हाम्रा कार्यलाई सहयोग" : "Support Our Activities",
        },
      ],
    },
    { href: "/donors", label: pickText(UI_DICT.nav.donors, lang) },
    {
      href: "/resources",
      label: pickText(UI_DICT.nav.resources, lang),
      children: [
        { href: "/resources?tab=blog", label: lang === "ne" ? "ब्लग" : "Blog" },
        {
          href: "/resources?tab=events",
          label: lang === "ne" ? "कार्यक्रम झलक" : "Event Glimpses",
        },
        {
          href: "/resources?tab=press",
          label: lang === "ne" ? "प्रेस कभरेज" : "Press Coverage",
        },
        { href: "/resources?tab=news", label: lang === "ne" ? "समाचार" : "News" },
        {
          href: "/resources?tab=reports",
          label: lang === "ne" ? "वार्षिक प्रतिवेदन" : "Annual Reports",
        },
        { href: "/resources?tab=faqs", label: lang === "ne" ? "बारम्बार सोधिने प्रश्न" : "FAQs" },
        {
          href: "/resources?tab=downloads",
          label: lang === "ne" ? "डाउनलोड केन्द्र" : "Download Center",
        },
      ],
    },
    { href: "/contact", label: pickText(UI_DICT.nav.contact, lang) },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md shadow-xs">
        {/* Top Utility Strip */}
        <div className="bg-[#1ABBCD] text-white text-xs">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6">
            <p className="truncate font-medium text-white">
              {lang === "ne"
                ? "युनाइटेड युथ क्रु अफ नेपाल (UYCON) — युवा, समुदाय र उज्ज्वल भविष्यका लागि सँगै"
                : "United Youth Crew of Nepal (UYCON) — Together for Youth, Community & a Better Future"}
            </p>
            <div className="hidden items-center gap-4 sm:flex">
              <Link
                href="/transparency"
                className="font-semibold text-white/95 hover:text-white hover:underline transition-colors"
              >
                {pickText(UI_DICT.nav.transparency, lang)}
              </Link>
              <Link
                href="/volunteer-portal"
                className="rounded-md bg-white/20 px-2.5 py-0.5 font-semibold text-white hover:bg-white/30 transition-colors"
              >
                {pickText(UI_DICT.nav.volunteerPortal, lang)}
              </Link>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 overflow-x-clip">
          <Link href="/" className="flex items-center gap-2 shrink-0 group">
            <UyconLogo className="h-9 w-9 sm:h-10 sm:w-10 transition-transform group-hover:scale-105" />
            <div className="leading-tight">
              <span className="block font-display text-base font-bold tracking-tight text-[#1ABBCD]">
                UYCON
              </span>
              <span className="hidden text-[11px] font-medium text-slate-500 2xl:block">
                {lang === "ne"
                  ? "युनाइटेड युथ क्रु अफ नेपाल"
                  : "United Youth Crew of Nepal"}
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-0.5 min-w-0"
          >
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (!item.children) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-lg px-1.5 2xl:px-2.5 py-2 text-xs 2xl:text-[13px] font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "bg-[#1ABBCD]/8 text-[#1ABBCD] font-semibold"
                        : "text-slate-700 hover:bg-slate-100 hover:text-[#1ABBCD]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.href)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-0.5 rounded-lg px-1.5 2xl:px-2.5 py-2 text-xs 2xl:text-[13px] font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "bg-[#1ABBCD]/8 text-[#1ABBCD] font-semibold"
                        : "text-slate-700 hover:bg-slate-100 hover:text-[#1ABBCD]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="h-3 w-3 opacity-60" />
                  </Link>

                  {openDropdown === item.href && (
                    <div className="absolute left-0 top-full w-60 pt-1.5 z-50">
                      <div className="rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-[#1ABBCD]/5 hover:text-[#1ABBCD] transition-colors"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site"
              className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-[#1ABBCD] transition-colors"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={toggleLang}
              aria-label="Switch Language"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs font-semibold text-[#1ABBCD] hover:bg-slate-100 transition-colors"
            >
              <Globe className="h-3.5 w-3.5 text-[#159EAC]" />
              <span>{lang === "en" ? "नेपाली" : "EN"}</span>
            </button>

            <Link
              href="/donate"
              className="btn-donate-highlight hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#D49A2A]/60 bg-gradient-to-r from-[#159EAC] to-[#0F8591] px-3 2xl:px-4 py-2 text-xs font-bold text-white shadow-md whitespace-nowrap"
            >
              <HeartHandshake className="h-4 w-4 shrink-0 text-amber-200 animate-pulse" />
              <span>{pickText(UI_DICT.nav.donate, lang)}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-[#1ABBCD] xl:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white xl:hidden max-h-[80vh] overflow-y-auto">
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-4">
              {navItems.map((item) => (
                <div key={item.href} className="border-b border-slate-100 pb-1 last:border-0">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#1ABBCD] hover:bg-slate-50"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 space-y-0.5 border-l-2 border-slate-200 pl-3 pb-1">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-md px-2 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-[#159EAC]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-3">
                <Link
                  href="/donate"
                  onClick={() => setMobileOpen(false)}
                  className="btn-donate-highlight flex w-full items-center justify-center gap-2 rounded-lg border border-[#D49A2A]/60 bg-gradient-to-r from-[#159EAC] to-[#0F8591] px-4 py-2.5 text-sm font-bold text-white"
                >
                  <HeartHandshake className="h-4 w-4 text-amber-200 animate-pulse" />
                  <span>{pickText(UI_DICT.nav.donate, lang)}</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#1ABBCD]/60 p-4 pt-20 backdrop-blur-xs"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
              <Search className="h-5 w-5 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  const val = e.target.value;
                  setQuery(val);
                  if (!val.trim()) setResults([]);
                }}
                placeholder={pickText(UI_DICT.nav.searchPlaceholder, lang)}
                className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-3 max-h-80 overflow-y-auto">
              {searching && (
                <p className="py-6 text-center text-sm text-slate-500">
                  {lang === "ne" ? "खोजिँदैछ..." : "Searching..."}
                </p>
              )}
              {!searching && query.trim() && results.length === 0 && (
                <p className="py-6 text-center text-sm text-slate-500">
                  {lang === "ne"
                    ? "कुनै नतिजा फेला परेन।"
                    : "No matching records found."}
                </p>
              )}
              {!searching &&
                results.map((r, idx) => (
                  <Link
                    key={`${r.href}-${idx}`}
                    href={r.href}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-start justify-between gap-3 rounded-xl p-3 hover:bg-slate-50 transition-colors"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-[#1ABBCD]/10 px-2 py-0.5 text-[11px] font-semibold text-[#1ABBCD]">
                        {r.type}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {lang === "ne" ? r.titleNe || r.title : r.title}
                      </p>
                      <p className="line-clamp-1 text-xs text-slate-500">
                        {r.subtitle}
                      </p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
