"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  HeartHandshake,
  Leaf,
  MapPin,
  Quote,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import { pickText } from "@/lib/i18n";
import type { StoryCategory, SuccessStory, TestimonialItem } from "@/types/cms";
import { useLanguage } from "./LanguageProvider";

export const STORY_CATEGORIES: Array<{
  key: StoryCategory | "all";
  en: string;
  ne: string;
  subEn?: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    key: "all",
    en: "All Stories",
    ne: "सबै कथाहरू",
    icon: Sparkles,
  },
  {
    key: "education",
    en: "Education & Learning Support",
    ne: "शिक्षा तथा सिकाइ सहयोग",
    subEn: "Materials, scholarships & skill development",
    icon: BookOpen,
  },
  {
    key: "community_care",
    en: "Community Care & Humanitarian Support",
    ne: "सामुदायिक हेरचाह तथा मानवीय सहयोग",
    subEn: "Food relief, children's homes & vulnerable care",
    icon: HeartHandshake,
  },
  {
    key: "health",
    en: "Health & Social Awareness",
    ne: "स्वास्थ्य तथा सामाजिक सचेतना",
    subEn: "Health camps, blood drives & anti-abuse awareness",
    icon: Stethoscope,
  },
  {
    key: "environment",
    en: "Environmental Protection",
    ne: "वातावरण संरक्षण",
    subEn: "Tree plantation, cleanliness & biodiversity",
    icon: Leaf,
  },
  {
    key: "youth_leadership",
    en: "Youth Empowerment & Leadership",
    ne: "युवा सशक्तीकरण तथा नेतृत्व",
    subEn: "Youth leadership, volunteering & community action",
    icon: Users,
  },
];

function getCategoryLabel(category: StoryCategory, lang: "en" | "ne"): string {
  if (category === "awareness") {
    return lang === "ne" ? "स्वास्थ्य तथा सामाजिक सचेतना" : "Health & Social Awareness";
  }
  const found = STORY_CATEGORIES.find((c) => c.key === category);
  if (!found) return category;
  return lang === "ne" ? found.ne : found.en;
}

export function StoriesAndTestimonialsSection({
  stories,
  testimonials,
  showHeader = true,
  initialCategory = "all",
}: {
  stories: SuccessStory[];
  testimonials: TestimonialItem[];
  showHeader?: boolean;
  initialCategory?: StoryCategory | "all";
}) {
  const { lang } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<StoryCategory | "all">(
    initialCategory
  );
  const [activeStory, setActiveStory] = useState<SuccessStory | null>(null);

  const publishedStories = useMemo(
    () => stories.filter((s) => s.is_published && s.consent_obtained && !s.is_placeholder),
    [stories]
  );

  const filteredStories = useMemo(() => {
    if (selectedCategory === "all") return publishedStories;
    if (selectedCategory === "health") {
      return publishedStories.filter(
        (s) => s.category === "health" || s.category === "awareness"
      );
    }
    return publishedStories.filter((s) => s.category === selectedCategory);
  }, [publishedStories, selectedCategory]);

  const verifiedTestimonials = useMemo(
    () =>
      testimonials.filter(
        (t) =>
          t.is_published &&
          t.consent_obtained &&
          t.verification_status === "verified" &&
          !t.is_placeholder
      ),
    [testimonials]
  );

  return (
    <section
      id="stories-testimonials"
      className="bg-white py-16 sm:py-20 border-t border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-16">
        {/* UYCON Identity Banner */}
        {showHeader && (
          <div className="rounded-3xl border border-[#1ABBCD]/25 bg-white p-7 sm:p-10 shadow-sm relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#1ABBCD] via-[#D49A2A] to-[#159EAC]" />
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl space-y-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#1ABBCD]/30 bg-[#1ABBCD]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#159EAC]">
                  <Sparkles className="h-3.5 w-3.5 text-[#D49A2A]" />
                  {lang === "ne"
                    ? "युनाइटेड युथ क्रिउ अफ नेपाल (UYCON)"
                    : "United Youth Crew Of Nepal (UYCON)"}
                </span>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#1ABBCD] sm:text-4xl">
                  {lang === "ne"
                    ? "सफलताका कथा र प्रमाणित प्रशंसापत्रहरू"
                    : "Success Stories & Verified Testimonials"}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                  {lang === "ne"
                    ? "युवाहरूलाई सशक्त बनाउने, वञ्चित समुदायलाई सहयोग गर्ने, शिक्षा प्रवर्द्धन गर्ने, जनस्वास्थ्य सचेतना अभिवृद्धि गर्ने, वातावरण संरक्षण गर्ने र दिगो सामुदायिक विकासमा योगदान पुर्‍याउने हाम्रो वास्तविक सामाजिक यात्रा।"
                    : "To empower youth, support underprivileged communities, promote education, improve public health awareness, protect the environment, and contribute to sustainable community development."}
                </p>
              </div>
              <div className="shrink-0 rounded-2xl border border-[#159EAC]/30 bg-gradient-to-br from-[#1ABBCD] to-[#159EAC] px-5 py-4 text-white shadow-xs">
                <p className="text-[11px] font-bold uppercase tracking-widest text-amber-200">
                  {lang === "ne" ? "मूल नारा" : "Official Slogan"}
                </p>
                <p className="mt-1 font-display text-sm font-bold text-white">
                  {lang === "ne"
                    ? "एकता, सेवा र समर्पण – उज्ज्वल भविष्यको लागि।"
                    : "Unity, Service and Dedication – For a Better Tomorrow."}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* PART 1: SUCCESS STORIES */}
        <div>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D49A2A]">
                {lang === "ne" ? "वास्तविक सामुदायिक प्रभाव" : "Field Impact & Initiatives"}
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#1ABBCD] sm:text-3xl">
                {lang === "ne" ? "सफलताका कथाहरू" : "Success Stories"}
              </h3>
            </div>
            <p className="text-xs font-medium text-slate-500">
              {lang === "ne"
                ? "वास्तविक र सहमति–प्राप्त कार्यक्रम अभिलेख मात्र प्रकाशित"
                : "Only authentic, consent-verified organizational initiatives are published."}
            </p>
          </div>

          {/* 5 Category Filter Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {STORY_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                    isActive
                      ? "border-[#1ABBCD] bg-[#1ABBCD] text-white shadow-xs"
                      : "border-slate-200 bg-white text-slate-700 hover:border-[#1ABBCD] hover:text-[#159EAC]"
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 ${isActive ? "text-white" : "text-[#159EAC]"}`}
                  />
                  <span>{lang === "ne" ? cat.ne : cat.en}</span>
                </button>
              );
            })}
          </div>

          {/* Stories Grid or Required Empty State */}
          {filteredStories.length === 0 ? (
            <div className="mt-8 rounded-2xl border-2 border-dashed border-[#1ABBCD]/35 bg-[#F0FDFF] p-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1ABBCD]/12 text-[#159EAC]">
                <BookOpen className="h-6 w-6" />
              </div>
              <p className="mx-auto mt-4 max-w-2xl font-display text-base font-semibold text-[#159EAC]">
                “Our community journey is just beginning. Our initiatives, achievements, and
                positive community impact will be shared here.”
              </p>
              {lang === "ne" && (
                <p className="mx-auto mt-2 max-w-2xl text-xs text-slate-600">
                  “हाम्रो सामुदायिक यात्रा भर्खरै सुरु हुँदैछ। हाम्रा पहल, उपलब्धि र सकारात्मक
                  सामुदायिक प्रभावहरू यहाँ साझा गरिनेछन्।”
                </p>
              )}
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredStories.map((story) => {
                const shortDesc = story.summary
                  ? pickText(story.summary, lang)
                  : pickText(story.story, lang);
                return (
                  <article
                    key={story.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1ABBCD]/60 hover:shadow-md"
                  >
                    <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                      <img
                        src={story.photo_url || "/images/about-uycon.jpg"}
                        alt={pickText(story.title, lang)}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                        <span className="rounded-full bg-[#1ABBCD]/90 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                          {getCategoryLabel(story.category, lang)}
                        </span>
                      </div>
                      {story.is_verified && (
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#159EAC] px-2.5 py-1 text-[11px] font-bold text-white shadow-xs">
                          <CheckCircle2 className="h-3 w-3" />
                          <span>{lang === "ne" ? "प्रमाणित" : "Verified"}</span>
                        </span>
                      )}
                      {story.program_date && (
                        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-xs font-medium text-white">
                          <Calendar className="h-3.5 w-3.5 text-[#D49A2A]" />
                          <span>{story.program_date}</span>
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        {story.location && (
                          <p className="flex items-center gap-1.5 text-xs font-semibold text-[#159EAC]">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D49A2A]" />
                            <span className="line-clamp-1">{story.location}</span>
                          </p>
                        )}
                        <h4 className="mt-2 font-display text-lg font-bold leading-snug text-[#1ABBCD]">
                          {pickText(story.title, lang)}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-3">
                          {shortDesc}
                        </p>

                        {/* Activities conducted */}
                        {Array.isArray(story.activities) && story.activities.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {story.activities.slice(0, 3).map((act) => (
                              <span
                                key={act}
                                className="rounded-md border border-[#1ABBCD]/25 bg-[#F0FDFF] px-2.5 py-0.5 text-[11px] font-medium text-[#159EAC]"
                              >
                                {act}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                        <div className="text-xs">
                          {story.is_verified &&
                          (story.impact_metric || (story.beneficiaries_count ?? 0) > 0) ? (
                            <span className="font-bold text-[#159EAC]">
                              {story.impact_metric
                                ? pickText(story.impact_metric, lang)
                                : `${story.beneficiaries_count?.toLocaleString()}+ ${
                                    lang === "ne" ? "लाभग्राही" : "Beneficiaries"
                                  }`}
                            </span>
                          ) : (
                            <span className="font-medium text-slate-400">
                              {lang === "ne"
                                ? "प्रभाव प्रमाणीकरण प्रतीक्षारत"
                                : "Impact Pending Verification"}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveStory(story)}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#1ABBCD] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#149AA9]"
                        >
                          <span>
                            {lang === "ne" ? "पूरा कथा पढ्नुहोस्" : "Read Full Story"}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* PART 2: VERIFIED TESTIMONIALS */}
        <div className="rounded-3xl border border-[#1ABBCD]/25 bg-gradient-to-b from-[#F0FDFF] to-white p-6 sm:p-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#159EAC]">
                <ShieldCheck className="h-4 w-4 text-[#1ABBCD]" />
                {lang === "ne"
                  ? "सहमति र प्रशासकीय प्रमाणीकरण प्रणाली"
                  : "Consent & Administrative Verification"}
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#1ABBCD] sm:text-3xl">
                {lang === "ne" ? "प्रमाणित प्रशंसापत्रहरू" : "Verified Testimonials"}
              </h3>
            </div>
            <p className="text-xs text-slate-600 max-w-md">
              {lang === "ne"
                ? "लिखित सहमति र प्रशासकीय प्रमाणीकरण पूरा भएपछि मात्र लाभग्राही, समुदाय, विद्यालय र साझेदारका प्रतिक्रिया प्रकाशित गरिन्छन्।"
                : "Genuine feedback from beneficiaries, community leaders, schools, children's homes, partners, and volunteers—published strictly with documented written consent."}
            </p>
          </div>

          {verifiedTestimonials.length === 0 ? (
            <div className="mt-8 rounded-2xl border-2 border-dashed border-[#1ABBCD]/35 bg-white p-10 text-center shadow-2xs">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1ABBCD]/12 text-[#159EAC]">
                <Quote className="h-6 w-6" />
              </div>
              <p className="mx-auto mt-4 max-w-2xl font-display text-base font-semibold text-[#159EAC]">
                “Every voice matters. Genuine testimonials will be published here after
                verification and consent.”
              </p>
              {lang === "ne" && (
                <p className="mx-auto mt-2 max-w-2xl text-xs text-slate-600">
                  “प्रत्येक आवाज महत्त्वपूर्ण छ। प्रमाणीकरण र लिखित सहमतिपछि वास्तविक
                  प्रशंसापत्रहरू यहाँ प्रकाशित गरिनेछन्।”
                </p>
              )}
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {verifiedTestimonials.map((t) => {
                const showPhoto = Boolean(t.photo_consent && t.photo_url);
                const initials = t.author_name
                  .split(" ")
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((part) => part[0]?.toUpperCase())
                  .join("");
                return (
                  <article
                    key={t.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#1ABBCD]/50 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#1ABBCD]/10 px-3 py-1 text-[11px] font-semibold text-[#159EAC]">
                          {t.category}
                        </span>
                        {t.verification_status === "verified" && t.consent_obtained && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-[#159EAC]">
                            <ShieldCheck className="h-3.5 w-3.5 text-[#159EAC]" />
                            <span>{lang === "ne" ? "प्रमाणित" : "Verified"}</span>
                          </span>
                        )}
                      </div>

                      <Quote className="mt-4 h-6 w-6 text-[#D49A2A]" />
                      <blockquote className="mt-2 text-sm leading-relaxed text-slate-700">
                        “{pickText(t.quote, lang)}”
                      </blockquote>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3">
                      {showPhoto ? (
                        <img
                          src={t.photo_url}
                          alt={t.author_name}
                          className="h-11 w-11 rounded-full object-cover border-2 border-[#1ABBCD]"
                        />
                      ) : (
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1ABBCD] font-display text-xs font-bold text-white">
                          {initials || "UY"}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-bold text-[#1ABBCD]">
                          {t.author_name}
                        </p>
                        <p className="truncate text-xs font-medium text-slate-600">
                          {t.designation || t.category}
                        </p>
                        {t.affiliation && (
                          <p className="truncate text-[11px] text-slate-500">
                            {t.affiliation}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Footer Slogan */}
          <div className="mt-8 pt-6 border-t border-[#1ABBCD]/20 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#159EAC]">
              United Youth Crew Of Nepal (UYCON)
            </span>
            <span className="font-bold text-[#D49A2A]">
              “Unity, Service and Dedication – For a Better Tomorrow.”
            </span>
          </div>
        </div>
      </div>

      {/* Full Story Modal */}
      {activeStory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setActiveStory(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveStory(null)}
              aria-label="Close story modal"
              className="absolute right-4 top-4 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="h-64 sm:h-72 w-full overflow-hidden bg-slate-100">
              <img
                src={activeStory.photo_url || "/images/about-uycon.jpg"}
                alt={pickText(activeStory.title, lang)}
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#1ABBCD] px-3 py-1 text-xs font-semibold text-white">
                  {getCategoryLabel(activeStory.category, lang)}
                </span>
                {activeStory.is_verified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#159EAC]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#159EAC]" />
                    <span>{lang === "ne" ? "प्रमाणित" : "Verified Impact"}</span>
                  </span>
                )}
              </div>

              <h3 className="font-display text-2xl font-bold text-[#1ABBCD]">
                {pickText(activeStory.title, lang)}
              </h3>

              <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-600">
                {activeStory.program_date && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-[#D49A2A]" />
                    {activeStory.program_date}
                  </span>
                )}
                {activeStory.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#159EAC]" />
                    {activeStory.location}
                  </span>
                )}
              </div>

              <div className="space-y-3 text-sm leading-relaxed text-slate-700 whitespace-pre-line">
                {pickText(activeStory.story, lang)}
              </div>

              {Array.isArray(activeStory.activities) &&
                activeStory.activities.length > 0 && (
                  <div className="rounded-2xl border border-[#1ABBCD]/25 bg-[#F0FDFF] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#159EAC]">
                      {lang === "ne" ? "सञ्चालित गतिविधिहरू" : "Activities Conducted"}
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {activeStory.activities.map((act) => (
                        <li
                          key={act}
                          className="rounded-lg border border-[#1ABBCD]/25 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                        >
                          {act}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              {activeStory.is_verified &&
                (activeStory.impact_metric ||
                  (activeStory.beneficiaries_count ?? 0) > 0) && (
                  <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#1ABBCD] to-[#159EAC] px-5 py-3.5 text-white">
                    <span className="text-xs font-semibold uppercase tracking-wider text-amber-200">
                      {lang === "ne" ? "प्रमाणित प्रभाव" : "Verified Impact"}
                    </span>
                    <span className="font-display text-sm font-bold">
                      {activeStory.impact_metric
                        ? pickText(activeStory.impact_metric, lang)
                        : `${activeStory.beneficiaries_count?.toLocaleString()}+ Beneficiaries`}
                    </span>
                  </div>
                )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
