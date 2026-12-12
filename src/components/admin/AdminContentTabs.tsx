"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type {
  DocumentCategory,
  FocusCategory,
  TeamCategory,
  UyconStore,
} from "@/types/cms";
import { FileUploadButton } from "./AdminShared";

export function AdminProgramsTab({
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
  const [titleEn, setTitleEn] = useState("");
  const [titleNe, setTitleNe] = useState("");
  const [category, setCategory] = useState<FocusCategory>("education");
  const [location, setLocation] = useState("");
  const [district, setDistrict] = useState("");
  const [summaryEn, setSummaryEn] = useState("");
  const [beneficiaries, setBeneficiaries] = useState(0);
  const [imageUrl, setImageUrl] = useState("/images/focus-education.jpg");

  async function createProgram(e: React.FormEvent) {
    e.preventDefault();
    const slug =
      titleEn
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") +
      "-" +
      Date.now().toString().slice(-4);
    await onCollectionAction("programs", "create", {
      item: {
        slug,
        title: { en: titleEn, ne: titleNe || titleEn },
        category,
        summary: { en: summaryEn, ne: summaryEn },
        description: { en: summaryEn, ne: summaryEn },
        outcomes: { en: "Verified field outcomes logged.", ne: "प्रमाणित नतिजा।" },
        location: location || district,
        district: district || "Kathmandu",
        start_date: new Date().toISOString().slice(0, 10),
        end_date: new Date().toISOString().slice(0, 10),
        status: "ongoing",
        beneficiaries_count: Number(beneficiaries) || 0,
        is_verified: true,
        is_featured: true,
        is_placeholder: false,
        image_url: imageUrl,
      },
    });
    setTitleEn("");
    setTitleNe("");
    setLocation("");
    setDistrict("");
    setSummaryEn("");
    setBeneficiaries(0);
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={createProgram}
        className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4"
      >
        <h3 className="font-display text-base font-bold text-[#1ABBCD] flex items-center gap-2">
          <Plus className="h-4 w-4 text-[#159EAC]" />
          <span>Add Verified Program / Activity</span>
        </h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <input
            type="text"
            required
            placeholder="Program Title (English) *"
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Program Title (Nepali)"
            value={titleNe}
            onChange={(e) => setTitleNe(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as FocusCategory)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="education">Education</option>
            <option value="awareness">Awareness</option>
            <option value="health">Health</option>
            <option value="environment">Environment</option>
          </select>
          <input
            type="text"
            required
            placeholder="District (e.g. Lalitpur) *"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Municipality / Site Location *"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            type="number"
            min={0}
            placeholder="Verified Beneficiaries"
            value={beneficiaries}
            onChange={(e) => setBeneficiaries(Number(e.target.value))}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
        </div>
        <textarea
          rows={2}
          required
          placeholder="Program summary and key activities *"
          value={summaryEn}
          onChange={(e) => setSummaryEn(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <FileUploadButton
              kind="image"
              label="Upload Program Photo"
              onUploaded={({ url }) => setImageUrl(url)}
            />
            <span className="text-xs text-slate-500 truncate max-w-xs">
              {imageUrl}
            </span>
          </div>
          <button
            type="submit"
            className="rounded-xl bg-[#159EAC] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0F8591]"
          >
            Publish Program
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {store.programs.map((p) => (
          <div
            key={p.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
          >
            <div>
              <span className="text-[11px] font-bold uppercase text-[#159EAC]">
                {p.category} • {p.district} • {p.status}
              </span>
              <h4 className="font-display text-sm font-bold text-[#1ABBCD]">
                {p.title.en}
              </h4>
              <p className="text-xs text-slate-500">
                Beneficiaries: {p.beneficiaries_count} • Verified:{" "}
                {p.is_verified ? "Yes" : "No"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onCollectionAction("programs", "update", {
                    id: p.id,
                    item: {
                      is_verified: !p.is_verified,
                      is_placeholder: false,
                    },
                  })
                }
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50"
              >
                {p.is_verified ? "Mark Unverified" : "Verify Program"}
              </button>
              <button
                type="button"
                onClick={() =>
                  onCollectionAction("programs", "delete", { id: p.id })
                }
                className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminMapTab({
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
  const [district, setDistrict] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [province, setProvince] = useState("Bagmati Province");
  const [latitude, setLatitude] = useState("27.70");
  const [longitude, setLongitude] = useState("85.32");
  const [category, setCategory] = useState<FocusCategory>("education");
  const [titleEn, setTitleEn] = useState("");
  const [programsCount, setProgramsCount] = useState(1);
  const [beneficiaries, setBeneficiaries] = useState("");
  const [photoUrl, setPhotoUrl] = useState("/images/focus-education.jpg");

  async function addLocation(e: React.FormEvent) {
    e.preventDefault();
    await onCollectionAction("map_locations", "create", {
      item: {
        district,
        municipality,
        province,
        latitude: parseFloat(latitude) || 27.7,
        longitude: parseFloat(longitude) || 85.3,
        category,
        title: { en: titleEn || `${district} Activity Hub`, ne: titleEn || district },
        description: {
          en: `Verified UYCON activity in ${municipality}, ${district}.`,
          ne: `${district} मा सञ्चालित प्रमाणित कार्यक्रम।`,
        },
        programs_count: Number(programsCount) || 1,
        beneficiaries_count: beneficiaries ? Number(beneficiaries) : null,
        is_verified: true,
        photo_url: photoUrl,
        project_names: titleEn,
      },
    });
    setDistrict("");
    setMunicipality("");
    setTitleEn("");
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={addLocation}
        className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4"
      >
        <h3 className="font-display text-base font-bold text-[#1ABBCD]">
          Add Verified Nepal Map Location
        </h3>
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            required
            placeholder="District (e.g. Chitwan) *"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Municipality *"
            value={municipality}
            onChange={(e) => setMunicipality(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Province"
            value={province}
            onChange={(e) => setProvince(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Latitude (e.g. 27.5291)"
            value={latitude}
            onChange={(e) => setLatitude(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Longitude (e.g. 84.3542)"
            value={longitude}
            onChange={(e) => setLongitude(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as FocusCategory)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="education">Education</option>
            <option value="awareness">Awareness</option>
            <option value="health">Health</option>
            <option value="environment">Environment</option>
          </select>
          <input
            type="text"
            required
            placeholder="Marker Title *"
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            type="number"
            min={0}
            placeholder="Programs Count"
            value={programsCount}
            onChange={(e) => setProgramsCount(Number(e.target.value))}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            type="number"
            min={0}
            placeholder="Verified Beneficiaries (optional)"
            value={beneficiaries}
            onChange={(e) => setBeneficiaries(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <FileUploadButton
            kind="image"
            label="Upload Activity Photo"
            onUploaded={({ url }) => setPhotoUrl(url)}
          />
          <button
            type="submit"
            className="rounded-xl bg-[#159EAC] px-5 py-2.5 text-xs font-semibold text-white"
          >
            Add Map Marker
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {store.map_locations.map((loc) => (
          <div
            key={loc.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
          >
            <div>
              <h4 className="font-display text-sm font-bold text-[#1ABBCD]">
                {loc.district} — {loc.title.en}
              </h4>
              <p className="text-xs text-slate-500">
                {loc.municipality} ({loc.latitude}, {loc.longitude}) •{" "}
                {loc.category} • Programs: {loc.programs_count}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onCollectionAction("map_locations", "update", {
                    id: loc.id,
                    item: { is_verified: !loc.is_verified },
                  })
                }
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  loc.is_verified
                    ? "bg-emerald-100 text-[#159EAC]"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {loc.is_verified ? "Verified (Public)" : "Hidden (Unverified)"}
              </button>
              <button
                type="button"
                onClick={() =>
                  onCollectionAction("map_locations", "delete", { id: loc.id })
                }
                className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminDocumentsTab({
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
  const [titleEn, setTitleEn] = useState("");
  const [category, setCategory] = useState<DocumentCategory>("audit_report");
  const [fiscalYear, setFiscalYear] = useState("FY 2082/83");
  const [pubDate, setPubDate] = useState(new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [fileSize, setFileSize] = useState("PDF");

  async function addDocument(e: React.FormEvent) {
    e.preventDefault();
    if (!fileUrl) return;
    await onCollectionAction("documents", "create", {
      item: {
        title: { en: titleEn, ne: titleEn },
        category,
        fiscal_year: fiscalYear,
        publication_date: pubDate,
        description: { en: description, ne: description },
        file_url: fileUrl,
        file_size_label: fileSize,
        is_published: true,
        is_placeholder: false,
      },
    });
    setTitleEn("");
    setDescription("");
    setFileUrl("");
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={addDocument}
        className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4"
      >
        <h3 className="font-display text-base font-bold text-[#1ABBCD]">
          Upload Official PDF Document (Audit, Annual Report, Policy, Certificate)
        </h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input
            type="text"
            required
            placeholder="Document Title *"
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as DocumentCategory)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="audit_report">Financial Audit Report</option>
            <option value="annual_report">Annual Organizational Report</option>
            <option value="project_report">Project Completion Report</option>
            <option value="financial_statement">Financial Statement</option>
            <option value="certificate">Registration Certificate</option>
            <option value="constitution">Organizational Constitution</option>
            <option value="child_protection">Child Protection Policy</option>
            <option value="safeguarding">Safeguarding Policy</option>
            <option value="privacy_policy">Privacy Policy</option>
            <option value="code_of_conduct">Code of Conduct</option>
            <option value="partnership_profile">Partnership Profile</option>
            <option value="proposal">Partnership Proposal</option>
            <option value="concept_note">Project Concept Note</option>
            <option value="brochure">Brochure / Publication</option>
          </select>
          <input
            type="text"
            placeholder="Fiscal Year (e.g. FY 2082/83)"
            value={fiscalYear}
            onChange={(e) => setFiscalYear(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            type="date"
            value={pubDate}
            onChange={(e) => setPubDate(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
        </div>
        <input
          type="text"
          placeholder="Document description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <FileUploadButton
              kind="document"
              label="Select & Upload PDF *"
              onUploaded={({ url, sizeLabel }) => {
                setFileUrl(url);
                setFileSize(sizeLabel);
              }}
            />
            {fileUrl && (
              <span className="text-xs font-semibold text-[#159EAC]">
                Uploaded ({fileSize})
              </span>
            )}
          </div>
          <button
            type="submit"
            disabled={!fileUrl}
            className="rounded-xl bg-[#1ABBCD] px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-50"
          >
            Publish Document
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {store.documents.map((doc) => (
          <div
            key={doc.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
          >
            <div>
              <span className="text-[11px] font-bold uppercase text-[#159EAC]">
                {doc.category.replace(/_/g, " ")} • {doc.fiscal_year} •{" "}
                {doc.publication_date}
              </span>
              <h4 className="font-display text-sm font-bold text-[#1ABBCD]">
                {doc.title.en}
              </h4>
              <p className="text-xs text-slate-500">{doc.file_url}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onCollectionAction("documents", "update", {
                    id: doc.id,
                    item: { is_published: !doc.is_published },
                  })
                }
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold"
              >
                {doc.is_published ? "Published" : "Hidden"}
              </button>
              <button
                type="button"
                onClick={() =>
                  onCollectionAction("documents", "delete", { id: doc.id })
                }
                className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminPeoplePartnersMediaTab({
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
  const [memberName, setMemberName] = useState("");
  const [memberPos, setMemberPos] = useState("");
  const [memberCat, setMemberCat] = useState<TeamCategory>("executive");
  const [memberBio, setMemberBio] = useState("");
  const [memberPhoto, setMemberPhoto] = useState("/images/about-uycon.jpg");

  const [partnerName, setPartnerName] = useState("");
  const [partnerKind, setPartnerKind] = useState<"partner" | "donor">("partner");
  const [partnerCat, setPartnerCat] = useState("institutional");
  const [partnerAuthorized, setPartnerAuthorized] = useState(true);
  const [partnerLogo, setPartnerLogo] = useState("");

  const [articleTitle, setArticleTitle] = useState("");
  const [articleKind, setArticleKind] = useState<"news" | "blog">("news");
  const [articleContent, setArticleContent] = useState("");
  const [articleImage, setArticleImage] = useState("/images/hero-youth.jpg");

  async function addTeamMember(e: React.FormEvent) {
    e.preventDefault();
    await onCollectionAction("team_members", "create", {
      item: {
        name: memberName,
        position: { en: memberPos, ne: memberPos },
        category: memberCat,
        bio: { en: memberBio, ne: memberBio },
        photo_url: memberPhoto,
        sort_order: store.team_members.length + 1,
        is_active: true,
        is_placeholder: false,
      },
    });
    setMemberName("");
    setMemberPos("");
    setMemberBio("");
  }

  async function addPartnerDonor(e: React.FormEvent) {
    e.preventDefault();
    await onCollectionAction("partners_donors", "create", {
      item: {
        name: partnerName,
        kind: partnerKind,
        category: partnerCat,
        logo_url: partnerLogo,
        associated_projects: "Verified collaboration",
        thank_you_message: {
          en: "Published with formal written authorization.",
          ne: "लिखित अनुमति सहित प्रकाशित।",
        },
        is_authorized: partnerAuthorized,
        is_placeholder: false,
      },
    });
    setPartnerName("");
    setPartnerLogo("");
  }

  async function addArticle(e: React.FormEvent) {
    e.preventDefault();
    const slug =
      articleTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") +
      "-" +
      Date.now().toString().slice(-4);
    await onCollectionAction("articles", "create", {
      item: {
        slug,
        kind: articleKind,
        title: { en: articleTitle, ne: articleTitle },
        excerpt: { en: articleContent.slice(0, 140), ne: articleContent.slice(0, 140) },
        content: { en: articleContent, ne: articleContent },
        cover_image: articleImage,
        author_name: "UYCON Editorial Desk",
        category: articleKind === "news" ? "Announcement" : "Blog",
        published_at: new Date().toISOString().slice(0, 10),
        is_published: true,
        is_placeholder: false,
      },
    });
    setArticleTitle("");
    setArticleContent("");
  }

  return (
    <div className="space-y-10">
      {/* TEAM PROFILES */}
      <div className="space-y-4">
        <h3 className="font-display text-lg font-bold text-[#1ABBCD]">
          Team Profiles Management
        </h3>
        <form
          onSubmit={addTeamMember}
          className="rounded-2xl border border-slate-200 bg-slate-50 p-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          <input
            type="text"
            required
            placeholder="Full Name *"
            value={memberName}
            onChange={(e) => setMemberName(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Position / Title *"
            value={memberPos}
            onChange={(e) => setMemberPos(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <select
            value={memberCat}
            onChange={(e) => setMemberCat(e.target.value as TeamCategory)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="founder">Founder</option>
            <option value="executive">Executive Committee</option>
            <option value="advisory">Advisory Member</option>
            <option value="coordinator">Coordinator</option>
            <option value="volunteer">Volunteer</option>
          </select>
          <FileUploadButton
            kind="image"
            label="Upload Photo"
            onUploaded={({ url }) => setMemberPhoto(url)}
          />
          <input
            type="text"
            required
            placeholder="Short Biography *"
            value={memberBio}
            onChange={(e) => setMemberBio(e.target.value)}
            className="sm:col-span-2 lg:col-span-3 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#1ABBCD] px-4 py-2 text-xs font-semibold text-white"
          >
            Add Team Member
          </button>
        </form>
        <div className="grid gap-3 sm:grid-cols-2">
          {store.team_members.map((m) => (
            <div
              key={m.id}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5"
            >
              <div>
                <p className="text-sm font-bold text-[#1ABBCD]">{m.name}</p>
                <p className="text-xs text-slate-500">
                  {m.position.en} • {m.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onCollectionAction("team_members", "delete", { id: m.id })
                }
                className="text-red-600 p-1.5 hover:bg-red-50 rounded-lg"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* PARTNERS & DONORS */}
      <div className="space-y-4">
        <h3 className="font-display text-lg font-bold text-[#1ABBCD]">
          Partners & Donors (Published Only When Authorized)
        </h3>
        <form
          onSubmit={addPartnerDonor}
          className="rounded-2xl border border-slate-200 bg-slate-50 p-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          <input
            type="text"
            required
            placeholder="Organization / Donor Name *"
            value={partnerName}
            onChange={(e) => setPartnerName(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <select
            value={partnerKind}
            onChange={(e) =>
              setPartnerKind(e.target.value as "partner" | "donor")
            }
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="partner">Partner</option>
            <option value="donor">Donor</option>
          </select>
          <select
            value={partnerCat}
            onChange={(e) => setPartnerCat(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="institutional">Institutional</option>
            <option value="ingo">INGO</option>
            <option value="ngo">NGO</option>
            <option value="corporate">Corporate CSR</option>
            <option value="government">Government</option>
            <option value="individual">Individual</option>
            <option value="sponsor">Sponsor</option>
            <option value="in_kind">In-Kind</option>
          </select>
          <FileUploadButton
            kind="image"
            label="Upload Logo"
            onUploaded={({ url }) => setPartnerLogo(url)}
          />
          <label className="flex items-center gap-2 text-xs font-medium text-slate-700 sm:col-span-2">
            <input
              type="checkbox"
              checked={partnerAuthorized}
              onChange={(e) => setPartnerAuthorized(e.target.checked)}
              className="accent-[#159EAC]"
            />
            <span>Written authorization obtained for public publication</span>
          </label>
          <button
            type="submit"
            className="rounded-xl bg-[#159EAC] px-4 py-2 text-xs font-semibold text-white sm:col-span-2 lg:col-span-2"
          >
            Add Partner / Donor
          </button>
        </form>
        <div className="grid gap-3 sm:grid-cols-2">
          {store.partners_donors.map((pd) => (
            <div
              key={pd.id}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5"
            >
              <div>
                <p className="text-sm font-bold text-[#1ABBCD]">{pd.name}</p>
                <p className="text-xs text-slate-500">
                  {pd.kind} • {pd.category} •{" "}
                  {pd.is_authorized ? "Authorized" : "Private"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onCollectionAction("partners_donors", "update", {
                      id: pd.id,
                      item: {
                        is_authorized: !pd.is_authorized,
                        is_placeholder: false,
                      },
                    })
                  }
                  className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold"
                >
                  {pd.is_authorized ? "Hide" : "Authorize"}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onCollectionAction("partners_donors", "delete", { id: pd.id })
                  }
                  className="text-red-600 p-1.5 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* NEWS & BLOG ARTICLES */}
      <div className="space-y-4">
        <h3 className="font-display text-lg font-bold text-[#1ABBCD]">
          Publish News & Blog Articles
        </h3>
        <form
          onSubmit={addArticle}
          className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3"
        >
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              type="text"
              required
              placeholder="Article Title *"
              value={articleTitle}
              onChange={(e) => setArticleTitle(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm sm:col-span-2"
            />
            <select
              value={articleKind}
              onChange={(e) => setArticleKind(e.target.value as "news" | "blog")}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="news">News / Announcement</option>
              <option value="blog">Blog Article</option>
            </select>
          </div>
          <textarea
            rows={3}
            required
            placeholder="Article content *"
            value={articleContent}
            onChange={(e) => setArticleContent(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <FileUploadButton
              kind="image"
              label="Upload Cover Image"
              onUploaded={({ url }) => setArticleImage(url)}
            />
            <button
              type="submit"
              className="rounded-xl bg-[#1ABBCD] px-5 py-2 text-xs font-semibold text-white"
            >
              Publish Article
            </button>
          </div>
        </form>
        <div className="space-y-2">
          {store.articles.map((art) => (
            <div
              key={art.id}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5"
            >
              <div>
                <p className="text-sm font-bold text-[#1ABBCD]">{art.title.en}</p>
                <p className="text-xs text-slate-500">
                  {art.kind} • {art.published_at}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onCollectionAction("articles", "delete", { id: art.id })
                }
                className="text-red-600 p-1.5 hover:bg-red-50 rounded-lg"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
