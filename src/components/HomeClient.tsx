"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Handshake,
  HeartPulse,
  MapPin,
  Megaphone,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Trees,
  Users,
  X,
} from "lucide-react";
import type { PublicContent } from "@/lib/db";
import { UI_DICT, pickText } from "@/lib/i18n";
import type { FocusCategory, GalleryItem } from "@/types/cms";
import { AnimatedCounter } from "./AnimatedCounter";
import { useLanguage } from "./LanguageProvider";
import { NepalInteractiveMap } from "./NepalInteractiveMap";
import { PlaceholderBadge } from "./PlaceholderBadge";
import { StoriesAndTestimonialsSection } from "./StoriesAndTestimonialsSection";

const FOCUS_ICONS: Record<FocusCategory, React.ComponentType<{ className?: string }>> = {
  education: BookOpen,
  awareness: Megaphone,
  health: HeartPulse,
  environment: Trees,
};

export function HomeClient({ content }: { content: PublicContent }) {
  const { lang } = useLanguage();
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const { site_settings: s, impact_stats: stats } = content;

  const heroSlides =
    s.hero_images && s.hero_images.length > 0
      ? s.hero_images
      : [
          "/images/hero-slide-1.jpg",
          "/images/hero-slide-2.jpg",
          "/images/hero-slide-3.jpg",
        ];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const statCards = [
    {
      label: pickText(UI_DICT.stats.programs, lang),
      value: stats.total_programs,
      icon: Sparkles,
      accent: "text-[#1ABBCD]",
    },
    {
      label: pickText(UI_DICT.stats.communities, lang),
      value: stats.communities_reached,
      icon: MapPin,
      accent: "text-[#159EAC]",
    },
    {
      label: pickText(UI_DICT.stats.volunteers, lang),
      value: stats.volunteers_engaged,
      icon: Users,
      accent: "text-[#D49A2A]",
    },
    {
      label: pickText(UI_DICT.stats.benefited, lang),
      value: stats.people_benefited,
      suffix: stats.people_benefited_suffix ?? "+",
      icon: HeartPulse,
      accent: "text-[#1ABBCD]",
    },
    {
      label: pickText(UI_DICT.stats.partnerships, lang),
      value: stats.partnerships_established,
      icon: Handshake,
      accent: "text-[#159EAC]",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-[#F4FCFD] via-white to-[#F4FCFD]">
      {/* A. HERO SECTION - ANIMATED 3-PHOTO SLIDESHOW */}
      <section className="relative min-h-[600px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#063940]">
        {heroSlides.map((slideSrc, idx) => {
          const isCurrent = idx === activeSlide % heroSlides.length;
          return (
            <img
              key={`${slideSrc}-${idx}`}
              src={slideSrc}
              alt={`${pickText(s.org_name, lang)} — Slide ${idx + 1}`}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-[1400ms] ease-in-out ${
                isCurrent ? "opacity-100 scale-105" : "opacity-0 scale-100"
              }`}
            />
          );
        })}
        <div className="absolute inset-0 bg-gradient-to-r from-[#063940]/90 via-[#063940]/65 to-[#063940]/20" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24 w-full">
          <div className="max-w-3xl animate-fade-in-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1ABBCD]/60 bg-[#1ABBCD]/25 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white shadow-xs backdrop-blur-xs">
              <Globe2 className="h-3.5 w-3.5 text-cyan-200" />
              {pickText(UI_DICT.hero.badge, lang)}
            </span>

            <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-[54px]">
              {pickText(s.hero_heading, lang)}
            </h1>

            <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-cyan-50/95 sm:text-lg">
              {pickText(s.hero_description, lang)}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1ABBCD] px-6 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-[#149AA9] transition-all"
              >
                <span>{pickText(UI_DICT.hero.ctaMission, lang)}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/what-we-do"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#0F8591] shadow-md hover:bg-cyan-50 transition-all"
              >
                <span>{pickText(UI_DICT.hero.ctaActivities, lang)}</span>
              </Link>
              <Link
                href="/partnership"
                className="inline-flex items-center gap-2 rounded-xl border border-white/60 bg-white/15 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/25 transition-all"
              >
                <Handshake className="h-4 w-4 text-cyan-200" />
                <span>{pickText(UI_DICT.hero.ctaPartner, lang)}</span>
              </Link>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
            <a
              href="#impact-stats"
              className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur-xs hover:bg-white/25 transition-colors"
            >
              <ArrowDown className="h-4 w-4 animate-bounce text-cyan-200" />
              <span>{pickText(UI_DICT.hero.scroll, lang)}</span>
            </a>

            {heroSlides.length > 1 && (
              <div className="flex items-center gap-2 rounded-full bg-black/30 px-3 py-1.5 backdrop-blur-xs">
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={() =>
                    setActiveSlide(
                      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
                    )
                  }
                  className="rounded-full p-1 text-white/80 hover:bg-white/20 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-1.5">
                  {heroSlides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Show slide ${idx + 1}`}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeSlide % heroSlides.length
                          ? "w-6 bg-[#1ABBCD]"
                          : "w-2 bg-white/55 hover:bg-white/85"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={() =>
                    setActiveSlide((prev) => (prev + 1) % heroSlides.length)
                  }
                  className="rounded-full p-1 text-white/80 hover:bg-white/20 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* B. IMPACT STATISTICS DASHBOARD */}
      <section
        id="impact-stats"
        className="relative z-10 -mt-10 mx-auto max-w-7xl px-4 sm:px-6"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-xl font-bold text-[#1ABBCD]">
                {pickText(UI_DICT.stats.title, lang)}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {pickText(UI_DICT.stats.subtitle, lang)}
              </p>
            </div>
            <div>
              {stats.is_verified ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-[#159EAC]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {lang === "ne" ? "प्रमाणित तथ्याङ्क" : "Officially Verified Figures"}
                </span>
              ) : (
                <PlaceholderBadge label={pickText(stats.verification_note, lang)} />
              )}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {statCards.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-center hover:border-slate-200 transition-colors"
              >
                <stat.icon className={`mx-auto h-6 w-6 ${stat.accent}`} />
                <div className="mt-2 font-display text-3xl font-extrabold text-[#1ABBCD]">
                  <AnimatedCounter value={stat.value} />
                  {"suffix" in stat && stat.suffix ? stat.suffix : ""}
                </div>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C. ABOUT UYCON PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
              <img
                src={s.about_preview_image || "/images/about-uycon.jpg"}
                alt={pickText(s.about_preview_title, lang)}
                className="h-[360px] w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 rounded-xl bg-[#1ABBCD]/95 px-4 py-2.5 text-white backdrop-blur-xs shadow-sm">
                <p className="text-xs font-semibold text-white">
                  {pickText(s.tagline, lang)}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#159EAC]">
              {pickText(UI_DICT.sections.aboutPreview, lang)}
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#1ABBCD] sm:text-4xl">
              {pickText(s.about_preview_title, lang)}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-slate-600 whitespace-pre-line">
              {pickText(s.about_preview_text, lang)}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 pt-1">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1ABBCD]">
                  {lang === "ne" ? "हाम्रो दृष्टिकोण" : "Our Vision"}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {pickText(s.vision, lang)}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#159EAC]">
                  {lang === "ne" ? "हाम्रो लक्ष्य" : "Our Mission"}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {pickText(s.mission, lang)}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1ABBCD] px-5 py-3 text-sm font-semibold text-white hover:bg-[#149AA9] transition-colors"
              >
                <span>{pickText(UI_DICT.sections.readMore, lang)}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/transparency"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-[#1ABBCD] hover:bg-slate-50 transition-colors"
              >
                <ShieldCheck className="h-4 w-4 text-[#159EAC]" />
                <span>{pickText(UI_DICT.nav.transparency, lang)}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* D. OUR FOCUS AREAS */}
      <section className="bg-slate-50 py-16 lg:py-20 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#159EAC]">
              {lang === "ne" ? "हाम्रा चार स्तम्भ" : "Four Core Pillars"}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#1ABBCD] sm:text-4xl">
              {pickText(UI_DICT.sections.focusAreas, lang)}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.focus_areas.map((area) => {
              const Icon = FOCUS_ICONS[area.slug] || BookOpen;
              return (
                <div
                  key={area.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:shadow-lg transition-all"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={area.banner_image}
                      alt={pickText(area.title, lang)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute left-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#1ABBCD] shadow-sm">
                      <Icon className="h-5 w-5 text-[#159EAC]" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#1ABBCD]">
                        {pickText(area.title, lang)}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {pickText(area.short_description, lang)}
                      </p>
                    </div>
                    <Link
                      href={`/what-we-do/${area.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#159EAC] hover:text-[#0F8591]"
                    >
                      <span>{pickText(UI_DICT.sections.learnMore, lang)}</span>
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. FEATURED PROGRAMS & ACTIVITIES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D49A2A]">
              {lang === "ne" ? "फिल्ड पहलहरू" : "Field Initiatives"}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#1ABBCD] sm:text-4xl">
              {pickText(UI_DICT.sections.featuredPrograms, lang)}
            </h2>
          </div>
          <Link
            href="/what-we-do"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1ABBCD] hover:text-[#159EAC]"
          >
            <span>{lang === "ne" ? "सबै कार्यक्रम हेर्नुहोस्" : "Explore all focus areas"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div
          className={`mt-10 grid gap-6 ${
            content.programs.length === 4
              ? "sm:grid-cols-2 lg:grid-cols-4"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {content.programs.slice(0, 6).map((prog) => (
            <article
              key={prog.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="relative h-52 overflow-hidden bg-slate-100">
                <img
                  src={prog.image_url || "/images/focus-education.jpg"}
                  alt={pickText(prog.title, lang)}
                  className={`h-full w-full object-cover ${
                    prog.image_position || "object-center"
                  }`}
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#1ABBCD]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                  {prog.badge_label ? pickText(prog.badge_label, lang) : prog.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  {prog.is_placeholder && (
                    <div className="mb-2">
                      <PlaceholderBadge />
                    </div>
                  )}
                  <h3 className="font-display text-lg font-bold text-[#1ABBCD]">
                    {pickText(prog.title, lang)}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-4">
                    {pickText(prog.summary, lang)}
                  </p>
                  <div className="mt-4 space-y-1.5 text-xs text-slate-500">
                    <p className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#159EAC]" />
                      <span>{prog.location}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#D49A2A]" />
                      <span>
                        {prog.start_date === prog.end_date || !prog.end_date
                          ? prog.start_date
                          : `${prog.start_date} — ${prog.end_date}`}{" "}
                        ({prog.status})
                      </span>
                    </p>
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <Link
                    href={`/programs/${prog.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1ABBCD] hover:text-[#159EAC]"
                  >
                    <span>{pickText(UI_DICT.sections.viewDetails, lang)}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* F & G. PROGRESS MILESTONES + AWARDS & RECOGNITION */}
      <section className="bg-gradient-to-br from-[#1ABBCD] to-[#1296A6] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Milestones */}
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-white/90">
                {lang === "ne" ? "संस्थागत यात्रा" : "Organizational Journey"}
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold">
                {pickText(UI_DICT.sections.progress, lang)}
              </h2>
              <div className="mt-8 space-y-5 border-l-2 border-white/45 pl-6">
                {content.milestones.map((ms) => (
                  <div
                    key={ms.id}
                    className="relative rounded-xl border border-white/25 bg-white/12 p-5 backdrop-blur-xs transition-all hover:bg-white/18"
                  >
                    <span className="absolute -left-[33px] top-6 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#1ABBCD]" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-white/25 px-2.5 py-0.5 text-xs font-bold text-white">
                          {ms.year}
                        </span>
                        {ms.date_label && (
                          <span className="rounded-md bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-white">
                            {lang === "ne" ? "स्थापना मिति:" : "Established:"} {ms.date_label}
                          </span>
                        )}
                      </div>
                      {ms.status && (
                        <span className="rounded-full border border-white/30 bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                          {ms.status}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2.5 font-display text-lg font-semibold text-white">
                      {pickText(ms.title, lang)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/95">
                      {pickText(ms.description, lang)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Awards & Recognition */}
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-white/90">
                {lang === "ne" ? "प्रतिबद्धता र सेवा" : "Commitment & Impact"}
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold">
                {pickText(UI_DICT.sections.awards, lang)}
              </h2>
              <div className="mt-8 space-y-4">
                {content.awards.length === 0 ? (
                  <div className="rounded-2xl border border-white/25 bg-white/12 p-6 backdrop-blur-xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/20 px-3 py-1 text-xs font-semibold text-white">
                        {lang === "ne"
                          ? "हालसम्म आधिकारिक पुरस्कार प्राप्त नभएको"
                          : "No Official Awards Yet"}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {lang === "ne"
                        ? "सम्मानतर्फको हाम्रो यात्रा"
                        : "Our Journey Towards Recognition"}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/95">
                      {lang === "ne"
                        ? "हरेक अर्थपूर्ण परिवर्तन सानो पाइलाबाट सुरु हुन्छ। UYCON ले हालसम्म कुनै आधिकारिक पुरस्कार वा सम्मान प्राप्त नगरेको भए तापनि, हामी समुदायको सेवा गर्न, युवाहरूलाई सशक्त बनाउन, वातावरण संरक्षण गर्न र दिगो सकारात्मक परिवर्तन ल्याउन निरन्तर प्रतिबद्ध छौँ।"
                        : "Every meaningful change begins with a small step. Although UYCON has not yet received any official awards or recognitions, we remain committed to serving communities, empowering young people, protecting our environment, and creating lasting positive change."}
                    </p>
                    <blockquote className="rounded-xl border-l-4 border-white bg-white/15 p-4 text-sm font-semibold italic text-white">
                      {lang === "ne"
                        ? "“सम्मान हाम्रो गन्तव्य होइन; सकारात्मक सामाजिक प्रभाव नै हाम्रो लक्ष्य हो।”"
                        : "“Recognition is not our destination; positive social impact is our mission.”"}
                    </blockquote>
                  </div>
                ) : (
                  content.awards.map((award) => (
                    <div
                      key={award.id}
                      className="rounded-2xl border border-white/25 bg-white/12 p-5 backdrop-blur-xs"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white">
                          <Award className="h-6 w-6" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold text-white">
                              {award.year} • {award.issuer}
                            </span>
                          </div>
                          <h3 className="mt-1 font-display text-base font-bold text-white">
                            {pickText(award.title, lang)}
                          </h3>
                          <p className="mt-1.5 text-sm text-white/90">
                            {pickText(award.description, lang)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
                <Link
                  href="/about#awards"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:underline pt-2"
                >
                  <span>
                    {lang === "ne"
                      ? "हाम्रो यात्रा र पारदर्शिता हेर्नुहोस्"
                      : "Explore Our Journey & About Us"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. OUR PRESENCE IN NEPAL – INTERACTIVE MAP */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#159EAC]">
            {lang === "ne" ? "भौगोलिक पहुँच" : "Geographic Reach"}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#1ABBCD] sm:text-4xl">
            {pickText(UI_DICT.sections.mapTitle, lang)}
          </h2>
          <p className="mt-2 text-base text-slate-600">
            {pickText(UI_DICT.sections.mapSubtitle, lang)}
          </p>
        </div>

        <NepalInteractiveMap locations={content.map_locations} />
      </section>

      {/* I. OUR PARTNERS & DONORS */}
      <section className="bg-slate-50 py-16 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1ABBCD]">
                {lang === "ne" ? "अधिकृत सहकार्य" : "Authorized Collaboration"}
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#1ABBCD]">
                {pickText(UI_DICT.sections.partnersTitle, lang)}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {lang === "ne"
                  ? "प्रकाशनका लागि आधिकारिक अनुमति प्राप्त संस्थाहरू मात्र यहाँ प्रदर्शित छन्।"
                  : "Only organizations that have formally authorized publication of their names and logos are displayed."}
              </p>
            </div>
            <Link
              href="/partnership"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1ABBCD] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#149AA9] transition-colors shrink-0"
            >
              <Handshake className="h-4 w-4" />
              <span>{pickText(UI_DICT.sections.becomePartner, lang)}</span>
            </Link>
          </div>

          {content.partners_donors.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-cyan-200 bg-white p-8 sm:p-10 shadow-xs">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-2xl space-y-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#159EAC]/30 bg-cyan-50 px-3 py-1 text-xs font-semibold text-[#159EAC]">
                    {lang === "ne"
                      ? "संस्थापक साझेदारीका लागि खुला"
                      : "No Official Partners or Donors Yet • Open for Founding Partnerships"}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#159EAC]">
                    {lang === "ne"
                      ? "UYCON को प्रारम्भिक साझेदार र समर्थक बन्नुहोस्"
                      : "Growing Together With Transparency & Purpose"}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {lang === "ne"
                      ? "२०८३/०८/०९ वि.सं. मा स्थापित युवा-नेतृत्वको संस्था भएकाले UYCON का हालसम्म आधिकारिक साझेदार वा दाताहरू सूचीबद्ध भएका छैनन्। हामी पारदर्शी र समुदाय-केन्द्रित सहकार्यका लागि विद्यालय, स्थानीय तह, गैर-सरकारी संस्था, CSR साझेदार र समर्थकहरूलाई हार्दिक स्वागत गर्दछौँ।"
                      : "As a newly established youth-led organization (Est. 2083/08/09 B.S.), UYCON does not yet have official partners or institutional donors listed. We warmly welcome transparent collaborations with schools, municipalities, NGOs, INGOs, corporate CSR teams, and community supporters. Official names and logos will be published here strictly with formal written authorization."}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href="/partnership"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1ABBCD] px-5 py-3 text-sm font-semibold text-white hover:bg-[#149AA9] transition-colors"
                  >
                    <Handshake className="h-4 w-4" />
                    <span>{pickText(UI_DICT.sections.becomePartner, lang)}</span>
                  </Link>
                  <Link
                    href="/donate"
                    className="btn-donate-highlight inline-flex items-center gap-2 rounded-xl border border-[#D49A2A]/60 bg-gradient-to-r from-[#159EAC] to-[#0F8591] px-5 py-3 text-sm font-bold text-white"
                  >
                    <Sparkles className="h-4 w-4 text-amber-200 animate-pulse" />
                    <span>{lang === "ne" ? "सहयोग गर्नुहोस्" : "Support Our Mission"}</span>
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {content.partners_donors.map((pd) => (
                <div
                  key={pd.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div>
                    <div className="flex h-16 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-3">
                      {pd.logo_url ? (
                        <img
                          src={pd.logo_url}
                          alt={pd.name}
                          className="max-h-12 object-contain"
                        />
                      ) : (
                        <Building2 className="h-8 w-8 text-slate-400" />
                      )}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-[#1ABBCD]/8 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-[#1ABBCD]">
                        {pd.kind} • {pd.category}
                      </span>
                      {pd.is_placeholder && <PlaceholderBadge />}
                    </div>
                    <h3 className="mt-2 font-display text-sm font-bold text-slate-900">
                      {pd.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      {pickText(pd.thank_you_message, lang)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* J. EVENT GLIMPSES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#159EAC]">
              {lang === "ne" ? "फोटो र भिडियो ग्यालरी" : "Photo & Video Gallery"}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#1ABBCD]">
              {pickText(UI_DICT.sections.eventGlimpses, lang)}
            </h2>
          </div>
          <Link
            href="/resources?tab=events"
            className="text-sm font-semibold text-[#1ABBCD] hover:text-[#159EAC]"
          >
            {lang === "ne" ? "पूर्ण ग्यालरी हेर्नुहोस् →" : "Full Gallery →"}
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.gallery_items.slice(0, 4).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightbox(item)}
              className="group relative h-64 overflow-hidden rounded-2xl border border-slate-200 text-left shadow-xs"
            >
              <img
                src={item.thumbnail_url || item.media_url}
                alt={pickText(item.title, lang)}
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#063940]/85 via-transparent to-transparent" />
              {item.media_type === "video" && (
                <PlayCircle className="absolute right-3 top-3 h-8 w-8 text-white drop-shadow" />
              )}
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-cyan-200">
                  {item.category}
                </span>
                <p className="text-xs font-semibold line-clamp-1">
                  {pickText(item.title, lang)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* J2. SUCCESS STORIES & VERIFIED TESTIMONIALS */}
      <StoriesAndTestimonialsSection
        stories={content.success_stories}
        testimonials={content.testimonials}
      />

      {/* K. LATEST NEWS & UPDATES */}
      <section className="bg-slate-50 py-16 border-t border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D49A2A]">
                {lang === "ne" ? "सूचना र लेखहरू" : "Newsroom & Blog"}
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#1ABBCD]">
                {pickText(UI_DICT.sections.latestNews, lang)}
              </h2>
            </div>
            <Link
              href="/resources?tab=news"
              className="text-sm font-semibold text-[#1ABBCD] hover:text-[#159EAC]"
            >
              {lang === "ne" ? "सबै समाचार हेर्नुहोस् →" : "All News & Updates →"}
            </Link>
          </div>

          {content.articles.length === 1 ? (
            (() => {
              const art = content.articles[0];
              return (
                <article className="mt-8 grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs md:grid-cols-12">
                  <div className="md:col-span-5">
                    <img
                      src={art.cover_image || "/images/event-2.jpg"}
                      alt={pickText(art.title, lang)}
                      className="h-64 md:h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="md:col-span-7 flex flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="rounded-full bg-[#1ABBCD]/10 px-3 py-0.5 font-semibold uppercase text-[#159EAC]">
                          {art.author_name || art.kind}
                        </span>
                        <span className="font-medium text-slate-600">
                          {art.published_at}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-bold text-[#159EAC]">
                        {pickText(art.title, lang)}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {pickText(art.excerpt, lang)}
                      </p>
                    </div>
                    <div className="mt-6">
                      <Link
                        href={`/resources/${art.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#159EAC] hover:text-[#0F8591]"
                      >
                        <span>{pickText(UI_DICT.sections.readMore, lang)}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })()
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {content.articles.slice(0, 3).map((art) => (
                <article
                  key={art.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
                >
                  <img
                    src={art.cover_image || "/images/about-uycon.jpg"}
                    alt={pickText(art.title, lang)}
                    className="h-44 w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="rounded-full bg-[#1ABBCD]/8 px-2.5 py-0.5 font-semibold uppercase text-[#1ABBCD]">
                          {art.kind}
                        </span>
                        <span>{art.published_at}</span>
                      </div>
                      {art.is_placeholder && (
                        <div className="mt-2">
                          <PlaceholderBadge />
                        </div>
                      )}
                      <h3 className="mt-2 font-display text-lg font-bold text-[#1ABBCD]">
                        {pickText(art.title, lang)}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                        {pickText(art.excerpt, lang)}
                      </p>
                    </div>
                    <Link
                      href={`/resources/${art.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#159EAC] hover:text-[#0F8591]"
                    >
                      <span>{pickText(UI_DICT.sections.readMore, lang)}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* L & M. VOLUNTEER CTA & PARTNERSHIP CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* L. Volunteer CTA */}
          <div className="rounded-2xl bg-gradient-to-br from-[#159EAC] to-[#0F8591] p-8 sm:p-10 text-white shadow-lg">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              {lang === "ne" ? "युवा स्वयंसेवा" : "Youth Volunteering"}
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
              {pickText(UI_DICT.sections.volunteerCtaHeading, lang)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-emerald-50">
              {lang === "ne"
                ? "शिक्षा, सचेतना, स्वास्थ्य वा वातावरण क्षेत्रमा आफ्नो सीप र समय योगदान गरी समुदायमा सकारात्मक परिवर्तन ल्याउनुहोस्।"
                : "Contribute your skills, time, and leadership across Education, Awareness, Health, and Environment programs throughout Nepal."}
            </p>
            <Link
              href="/volunteer-portal"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0F8591] shadow-sm hover:bg-emerald-50 transition-colors"
            >
              <span>{pickText(UI_DICT.sections.volunteerCtaBtn, lang)}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* M. Partnership CTA */}
          <div className="rounded-2xl bg-gradient-to-br from-[#1ABBCD] to-[#1296A6] p-8 sm:p-10 text-white shadow-lg">
            <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              {lang === "ne" ? "संस्थागत सहकार्य" : "Institutional Collaboration"}
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
              {pickText(UI_DICT.sections.partnerCtaHeading, lang)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/90">
              {lang === "ne"
                ? "NGO/INGO, स्थानीय तह, कर्पोरेट CSR, विद्यालय र विकास साझेदारहरूसँग दिगो साझेदारीका लागि हामी सदैव तत्पर छौँ।"
                : "We welcome transparent, outcome-driven collaboration with NGOs, INGOs, municipalities, corporate CSR teams, schools, and development agencies."}
            </p>
            <Link
              href="/partnership"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#1296A6] shadow-sm hover:bg-cyan-50 transition-colors"
            >
              <span>{pickText(UI_DICT.sections.partnerCtaBtn, lang)}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Event Glimpses */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-3xl w-full overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close preview"
              className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            {lightbox.media_type === "video" ? (
              <video
                src={lightbox.media_url}
                controls
                className="max-h-[70vh] w-full bg-black"
              />
            ) : (
              <img
                src={lightbox.media_url}
                alt={pickText(lightbox.title, lang)}
                className="max-h-[70vh] w-full object-contain bg-slate-950"
              />
            )}
            <div className="p-5">
              <h3 className="font-display text-lg font-bold text-[#1ABBCD]">
                {pickText(lightbox.title, lang)}
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {pickText(lightbox.description, lang)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
