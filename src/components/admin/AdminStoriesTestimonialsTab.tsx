"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  Plus,
  ShieldCheck,
  Trash2,
  XCircle,
} from "lucide-react";
import type {
  StoryCategory,
  SuccessStory,
  TestimonialItem,
  TestimonialVerificationStatus,
  UyconStore,
} from "@/types/cms";
import { FileUploadButton } from "./AdminShared";

const STORY_CATEGORY_OPTIONS: Array<{ value: StoryCategory; label: string }> = [
  { value: "education", label: "Education & Learning Support" },
  { value: "community_care", label: "Community Care & Humanitarian Support" },
  { value: "health", label: "Health & Social Awareness" },
  { value: "environment", label: "Environmental Protection" },
  { value: "youth_leadership", label: "Youth Empowerment & Leadership" },
];

const TESTIMONIAL_CATEGORY_OPTIONS = [
  "Beneficiary",
  "Community Member",
  "School Representative",
  "Children's Home Representative",
  "Community Leader",
  "Partner Organization",
  "UYCON Volunteer",
];

export function AdminStoriesTestimonialsTab({
  store,
  onCollectionAction,
}: {
  store: Omit<UyconStore, "admin_users">;
  onCollectionAction: (
    collection: string,
    action: "create" | "update" | "delete",
    payload: { item?: Record<string, unknown>; id?: string }
  ) => Promise<void>;
}) {
  // Story Form State
  const [editingStoryId, setEditingStoryId] = useState<string | null>(null);
  const [storyTitleEn, setStoryTitleEn] = useState("");
  const [storyTitleNe, setStoryTitleNe] = useState("");
  const [storyCat, setStoryCat] = useState<StoryCategory>("education");
  const [storyDate, setStoryDate] = useState("");
  const [storyLocation, setStoryLocation] = useState("");
  const [storySummary, setStorySummary] = useState("");
  const [storyFull, setStoryFull] = useState("");
  const [storyActivities, setStoryActivities] = useState("");
  const [storyBeneficiaries, setStoryBeneficiaries] = useState(0);
  const [storyPhoto, setStoryPhoto] = useState("/images/program-purbanchal-education.jpg");
  const [storyVerified, setStoryVerified] = useState(false);
  const [storyConsent, setStoryConsent] = useState(true);
  const [storyPublished, setStoryPublished] = useState(true);

  // Testimonial Form State
  const [editingTestId, setEditingTestId] = useState<string | null>(null);
  const [testAuthor, setTestAuthor] = useState("");
  const [testDesignation, setTestDesignation] = useState("");
  const [testAffiliation, setTestAffiliation] = useState("");
  const [testCat, setTestCat] = useState("Community Member");
  const [testQuoteEn, setTestQuoteEn] = useState("");
  const [testQuoteNe, setTestQuoteNe] = useState("");
  const [testPhoto, setTestPhoto] = useState("");
  const [testPhotoConsent, setTestPhotoConsent] = useState(false);
  const [testConsent, setTestConsent] = useState(false);

  function resetStoryForm() {
    setEditingStoryId(null);
    setStoryTitleEn("");
    setStoryTitleNe("");
    setStoryCat("education");
    setStoryDate("");
    setStoryLocation("");
    setStorySummary("");
    setStoryFull("");
    setStoryActivities("");
    setStoryBeneficiaries(0);
    setStoryPhoto("/images/program-purbanchal-education.jpg");
    setStoryVerified(false);
    setStoryConsent(true);
    setStoryPublished(true);
  }

  function startEditStory(s: SuccessStory) {
    setEditingStoryId(s.id);
    setStoryTitleEn(s.title.en);
    setStoryTitleNe(s.title.ne);
    setStoryCat(s.category);
    setStoryDate(s.program_date || "");
    setStoryLocation(s.location || "");
    setStorySummary(s.summary?.en || "");
    setStoryFull(s.story.en);
    setStoryActivities((s.activities || []).join(", "));
    setStoryBeneficiaries(s.beneficiaries_count || 0);
    setStoryPhoto(s.photo_url || "/images/about-uycon.jpg");
    setStoryVerified(Boolean(s.is_verified));
    setStoryConsent(Boolean(s.consent_obtained));
    setStoryPublished(Boolean(s.is_published));
  }

  async function submitStory(e: React.FormEvent) {
    e.preventDefault();
    const activitiesList = storyActivities
      .split(",")
      .map((a) => a.trim())
      .filter(Boolean);

    const payload: Record<string, unknown> = {
      title: { en: storyTitleEn, ne: storyTitleNe || storyTitleEn },
      person_name: "UYCON Initiative",
      role_label: {
        en:
          STORY_CATEGORY_OPTIONS.find((c) => c.value === storyCat)?.label ||
          storyCat,
        ne:
          STORY_CATEGORY_OPTIONS.find((c) => c.value === storyCat)?.label ||
          storyCat,
      },
      category: storyCat,
      summary: { en: storySummary || storyFull.slice(0, 180), ne: storySummary || storyFull.slice(0, 180) },
      story: { en: storyFull, ne: storyFull },
      program_date: storyDate,
      location: storyLocation,
      activities: activitiesList,
      beneficiaries_count: Number(storyBeneficiaries) || 0,
      impact_metric:
        storyVerified && Number(storyBeneficiaries) > 0
          ? {
              en: `${Number(storyBeneficiaries).toLocaleString()}+ Beneficiaries`,
              ne: `${Number(storyBeneficiaries).toLocaleString()}+ लाभग्राही`,
            }
          : undefined,
      is_verified: storyVerified,
      photo_url: storyPhoto,
      consent_obtained: storyConsent,
      is_placeholder: false,
      is_published: storyPublished && storyConsent,
    };

    if (editingStoryId) {
      await onCollectionAction("success_stories", "update", {
        id: editingStoryId,
        item: payload,
      });
    } else {
      await onCollectionAction("success_stories", "create", { item: payload });
    }
    resetStoryForm();
  }

  function resetTestimonialForm() {
    setEditingTestId(null);
    setTestAuthor("");
    setTestDesignation("");
    setTestAffiliation("");
    setTestCat("Community Member");
    setTestQuoteEn("");
    setTestQuoteNe("");
    setTestPhoto("");
    setTestPhotoConsent(false);
    setTestConsent(false);
  }

  function startEditTestimonial(t: TestimonialItem) {
    setEditingTestId(t.id);
    setTestAuthor(t.author_name);
    setTestDesignation(t.designation || "");
    setTestAffiliation(t.affiliation || "");
    setTestCat(t.category);
    setTestQuoteEn(t.quote.en);
    setTestQuoteNe(t.quote.ne);
    setTestPhoto(t.photo_url || "");
    setTestPhotoConsent(Boolean(t.photo_consent));
    setTestConsent(Boolean(t.consent_obtained));
  }

  async function submitTestimonial(e: React.FormEvent) {
    e.preventDefault();
    const payload: Record<string, unknown> = {
      author_name: testAuthor,
      designation: testDesignation,
      affiliation: testAffiliation,
      category: testCat,
      quote: { en: testQuoteEn, ne: testQuoteNe || testQuoteEn },
      photo_url: testPhoto,
      photo_consent: testPhotoConsent,
      consent_obtained: testConsent,
      is_placeholder: false,
    };

    if (editingTestId) {
      await onCollectionAction("testimonials", "update", {
        id: editingTestId,
        item: payload,
      });
    } else {
      await onCollectionAction("testimonials", "create", {
        item: {
          ...payload,
          verification_status: "pending",
          is_published: false,
        },
      });
    }
    resetTestimonialForm();
  }

  async function setTestimonialVerification(
    t: TestimonialItem,
    status: TestimonialVerificationStatus
  ) {
    if (status === "verified" && !t.consent_obtained) return;
    await onCollectionAction("testimonials", "update", {
      id: t.id,
      item: {
        verification_status: status,
        is_published: status === "verified" ? t.is_published : false,
      },
    });
  }

  return (
    <div className="space-y-12">
      {/* SECTION 1: SUCCESS STORIES */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#1ABBCD]">
              Success Stories Management
            </h2>
            <p className="text-xs text-slate-500">
              Publish only real UYCON social initiatives with verified dates, locations, and consent.
            </p>
          </div>
          {editingStoryId && (
            <button
              type="button"
              onClick={resetStoryForm}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700"
            >
              Cancel Editing
            </button>
          )}
        </div>

        <form
          onSubmit={submitStory}
          className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4"
        >
          <h3 className="font-display text-sm font-bold text-[#1ABBCD] flex items-center gap-2">
            <Plus className="h-4 w-4 text-[#159EAC]" />
            <span>{editingStoryId ? "Edit Success Story" : "Add New Success Story"}</span>
          </h3>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <input
              type="text"
              required
              placeholder="Program / Story Title (English) *"
              value={storyTitleEn}
              onChange={(e) => setStoryTitleEn(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Program Title (Nepali)"
              value={storyTitleNe}
              onChange={(e) => setStoryTitleNe(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <select
              value={storyCat}
              onChange={(e) => setStoryCat(e.target.value as StoryCategory)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {STORY_CATEGORY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              placeholder="Program Date (e.g. 2083 Mangsir 13) *"
              value={storyDate}
              onChange={(e) => setStoryDate(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="Location (e.g. Biratnagar, Morang) *"
              value={storyLocation}
              onChange={(e) => setStoryLocation(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <input
              type="number"
              min={0}
              placeholder="Verified Beneficiaries Count"
              value={storyBeneficiaries}
              onChange={(e) => setStoryBeneficiaries(Number(e.target.value) || 0)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            />
          </div>

          <input
            type="text"
            required
            placeholder="Short Card Description *"
            value={storySummary}
            onChange={(e) => setStorySummary(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />

          <textarea
            rows={3}
            required
            placeholder="Full Story Narrative *"
            value={storyFull}
            onChange={(e) => setStoryFull(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />

          <div className="grid gap-3 sm:grid-cols-2 items-center">
            <input
              type="text"
              placeholder="Activities Conducted (comma-separated)"
              value={storyActivities}
              onChange={(e) => setStoryActivities(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <div className="flex flex-wrap items-center gap-3">
              <FileUploadButton
                kind="image"
                label="Upload Program Photo"
                onUploaded={({ url }) => setStoryPhoto(url)}
              />
              <span className="truncate text-[11px] text-slate-500 max-w-[180px]">
                {storyPhoto}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex flex-wrap gap-5 text-xs font-medium text-slate-700">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={storyConsent}
                  onChange={(e) => setStoryConsent(e.target.checked)}
                  className="accent-[#159EAC]"
                />
                <span>Consent documented</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={storyVerified}
                  onChange={(e) => setStoryVerified(e.target.checked)}
                  className="accent-[#159EAC]"
                />
                <span>Impact figures verified</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={storyPublished}
                  onChange={(e) => setStoryPublished(e.target.checked)}
                  className="accent-[#159EAC]"
                />
                <span>Published publicly</span>
              </label>
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#1ABBCD] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#149AA9]"
            >
              {editingStoryId ? "Save Story Updates" : "Add Success Story"}
            </button>
          </div>
        </form>

        <div className="space-y-2.5">
          {store.success_stories.map((s) => (
            <div
              key={s.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[#1ABBCD]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#159EAC]">
                    {s.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      s.is_published && s.consent_obtained
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {s.is_published && s.consent_obtained ? "Published" : "Unpublished"}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      s.is_verified
                        ? "bg-amber-100 text-amber-800"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {s.is_verified ? "Verified Impact" : "Pending Verification"}
                  </span>
                </div>
                <p className="font-display text-sm font-bold text-[#1ABBCD]">
                  {s.title.en}
                </p>
                <p className="text-xs text-slate-500">
                  {s.program_date || "Date unset"} • {s.location || "Location unset"} •{" "}
                  {s.beneficiaries_count || 0} beneficiaries
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => startEditStory(s)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onCollectionAction("success_stories", "update", {
                      id: s.id,
                      item: { is_published: !s.is_published },
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {s.is_published ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>Unpublish</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>Publish</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onCollectionAction("success_stories", "delete", { id: s.id })
                  }
                  className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                  aria-label="Delete story"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: VERIFIED TESTIMONIALS */}
      <div className="space-y-5 pt-6 border-t border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#1ABBCD]">
              Testimonials & Consent Verification
            </h2>
            <p className="text-xs text-slate-500">
              Pending or unconsented testimonials remain unpublished until verified by an administrator.
            </p>
          </div>
          {editingTestId && (
            <button
              type="button"
              onClick={resetTestimonialForm}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700"
            >
              Cancel Editing
            </button>
          )}
        </div>

        <form
          onSubmit={submitTestimonial}
          className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4"
        >
          <h3 className="font-display text-sm font-bold text-[#1ABBCD] flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#159EAC]" />
            <span>
              {editingTestId
                ? "Edit Testimonial Record"
                : "Submit Testimonial for Verification"}
            </span>
          </h3>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <input
              type="text"
              required
              placeholder="Actual Person's Name *"
              value={testAuthor}
              onChange={(e) => setTestAuthor(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="Designation / Relationship *"
              value={testDesignation}
              onChange={(e) => setTestDesignation(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Organization (if applicable)"
              value={testAffiliation}
              onChange={(e) => setTestAffiliation(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <select
              value={testCat}
              onChange={(e) => setTestCat(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {TESTIMONIAL_CATEGORY_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <textarea
              rows={3}
              required
              placeholder="Genuine Testimonial (English) *"
              value={testQuoteEn}
              onChange={(e) => setTestQuoteEn(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <textarea
              rows={3}
              placeholder="Genuine Testimonial (Nepali, optional)"
              value={testQuoteNe}
              onChange={(e) => setTestQuoteNe(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-700">
              <FileUploadButton
                kind="image"
                label="Upload Photo (Optional)"
                onUploaded={({ url }) => setTestPhoto(url)}
              />
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={testConsent}
                  onChange={(e) => setTestConsent(e.target.checked)}
                  className="accent-[#159EAC]"
                />
                <span>Informed written consent documented</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={testPhotoConsent}
                  onChange={(e) => setTestPhotoConsent(e.target.checked)}
                  className="accent-[#159EAC]"
                />
                <span>Permission to publish photograph</span>
              </label>
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#1ABBCD] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#149AA9]"
            >
              {editingTestId ? "Update Testimonial" : "Save as Pending Review"}
            </button>
          </div>
        </form>

        {store.testimonials.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-xs text-slate-500">
            No testimonials recorded yet. Newly added testimonials remain pending and unpublished until written consent is documented and verified.
          </div>
        ) : (
          <div className="space-y-2.5">
            {store.testimonials.map((t) => {
              const status = t.verification_status || "pending";
              const canPublish = status === "verified" && Boolean(t.consent_obtained);
              return (
                <div
                  key={t.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div className="space-y-1 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                          status === "verified"
                            ? "bg-emerald-100 text-emerald-800"
                            : status === "rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {status}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          t.is_published && canPublish
                            ? "bg-[#159EAC] text-white"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {t.is_published && canPublish ? "Published" : "Unpublished"}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] text-slate-700">
                        {t.consent_obtained ? "Written Consent OK" : "No Consent"}
                      </span>
                      {t.photo_consent && t.photo_url && (
                        <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 text-[11px] text-cyan-800">
                          Photo Permitted
                        </span>
                      )}
                    </div>
                    <p className="font-display text-sm font-bold text-[#1ABBCD]">
                      {t.author_name} — {t.designation || t.category}
                      {t.affiliation ? ` (${t.affiliation})` : ""}
                    </p>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      “{t.quote.en}”
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startEditTestimonial(t)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                    {status !== "verified" && (
                      <button
                        type="button"
                        disabled={!t.consent_obtained}
                        title={
                          t.consent_obtained
                            ? "Verify testimonial"
                            : "Document written consent first"
                        }
                        onClick={() => setTestimonialVerification(t, "verified")}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white disabled:opacity-40"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Verify</span>
                      </button>
                    )}
                    {status !== "rejected" && (
                      <button
                        type="button"
                        onClick={() => setTestimonialVerification(t, "rejected")}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        <span>Reject</span>
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={!canPublish}
                      title={
                        canPublish
                          ? "Toggle public visibility"
                          : "Verify and confirm written consent before publishing"
                      }
                      onClick={() =>
                        onCollectionAction("testimonials", "update", {
                          id: t.id,
                          item: { is_published: !t.is_published },
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 disabled:opacity-40"
                    >
                      {t.is_published ? "Unpublish" : "Publish"}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onCollectionAction("testimonials", "delete", { id: t.id })
                      }
                      className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                      aria-label="Delete testimonial"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
