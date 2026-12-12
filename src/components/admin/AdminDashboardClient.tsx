"use client";

import React, { useCallback, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  ExternalLink,
  FileText,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LogOut,
  MapPin,
  Save,
  Settings,
  Sparkles,
  Users,
} from "lucide-react";
import type { AdminSession } from "@/lib/auth";
import type { UyconStore } from "@/types/cms";
import { UyconLogo } from "../UyconLogo";
import { AdminApplicationsTab } from "./AdminApplicationsTab";
import {
  AdminDocumentsTab,
  AdminMapTab,
  AdminPeoplePartnersMediaTab,
  AdminProgramsTab,
} from "./AdminContentTabs";
import { AdminStoriesTestimonialsTab } from "./AdminStoriesTestimonialsTab";
import { FileUploadButton } from "./AdminShared";

type AdminTab =
  | "overview"
  | "settings"
  | "impact"
  | "programs"
  | "stories"
  | "map"
  | "documents"
  | "people"
  | "applications";

export function AdminDashboardClient({
  admin,
  storageMode,
  initialStore,
}: {
  admin: AdminSession;
  storageMode: "supabase" | "local";
  initialStore: Omit<UyconStore, "admin_users">;
}) {
  const router = useRouter();
  const [store, setStore] = useState(initialStore);
  const [tab, setTab] = useState<AdminTab>("overview");
  const [toast, setToast] = useState("");
  const [saving, setSaving] = useState(false);

  const [siteForm, setSiteForm] = useState(initialStore.site_settings);
  const [statsForm, setStatsForm] = useState(initialStore.impact_stats);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const refreshStore = useCallback(async () => {
    const res = await fetch("/api/admin/store", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      setStore(data.store);
      setSiteForm(data.store.site_settings);
      setStatsForm(data.store.impact_stats);
    }
  }, []);

  async function saveSection(
    section: "site_settings" | "impact_stats",
    data: unknown
  ) {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/store", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section, data }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Save failed");
      }
      await refreshStore();
      showToast("Saved changes successfully.");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  async function handleCollectionAction(
    collection: string,
    action: "create" | "update" | "delete",
    payload: { item?: Record<string, unknown>; id?: string }
  ) {
    const res = await fetch("/api/admin/store", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ collection, action, ...payload }),
    });
    if (!res.ok) {
      const err = await res.json();
      showToast(err.error || "Operation failed");
      return;
    }
    await refreshStore();
    showToast("Updated database record.");
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const pendingVolunteers = store.volunteer_applications.filter(
    (v) => v.status === "pending"
  ).length;
  const pendingPartnerships = store.partnership_inquiries.filter(
    (p) => p.status === "pending"
  ).length;

  const navTabs: Array<{
    key: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { key: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
    { key: "settings", label: "Site, Hero, About & Contact", icon: Settings },
    { key: "impact", label: "Impact Statistics", icon: BarChart3 },
    { key: "programs", label: "Programs & Activities", icon: FolderKanban },
    { key: "stories", label: "Stories & Testimonials", icon: Sparkles },
    { key: "map", label: "Nepal Map Locations", icon: MapPin },
    { key: "documents", label: "Documents & Reports (PDF)", icon: FileText },
    { key: "people", label: "Team, Partners & News", icon: Users },
    { key: "applications", label: "Applications & Inquiries", icon: Inbox },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top Admin Header */}
      <div className="border-b border-slate-200 bg-[#1ABBCD] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <UyconLogo className="h-9 w-9" />
            <div>
              <h1 className="font-display text-base font-bold">
                UYCON Admin CMS
              </h1>
              <p className="text-[11px] text-slate-300">
                Signed in as {admin.name} ({admin.role}) • Mode:{" "}
                {storageMode.toUpperCase()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20"
            >
              <span>View Public Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-500/20 px-3 py-1.5 text-xs font-semibold text-red-100 hover:bg-red-500/30"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-[#159EAC] px-4 py-3 text-xs font-semibold text-white shadow-xl">
          {toast}
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="lg:col-span-3 space-y-1.5">
            <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-2xs space-y-1">
              {navTabs.map((item) => {
                const active = tab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setTab(item.key)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#1ABBCD] text-white"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main Workspace */}
          <main className="lg:col-span-9 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            {/* OVERVIEW */}
            {tab === "overview" && (
              <div className="space-y-8">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#1ABBCD]">
                    Dashboard Overview
                  </h2>
                  <p className="text-sm text-slate-500">
                    Real-time summary of UYCON programs, volunteers, partnerships, and pending submissions.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      label: "Total Programs (CMS)",
                      value: store.programs.length,
                    },
                    {
                      label: "Volunteers Engaged (Stat)",
                      value: store.impact_stats.volunteers_engaged,
                    },
                    {
                      label: "People Benefited (Stat)",
                      value: store.impact_stats.people_benefited,
                    },
                    {
                      label: "Authorized Partners/Donors",
                      value: store.partners_donors.filter((p) => p.is_authorized)
                        .length,
                    },
                    {
                      label: "Pending Volunteer Applications",
                      value: pendingVolunteers,
                    },
                    {
                      label: "Pending Partnership Inquiries",
                      value: pendingPartnerships,
                    },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <span className="text-xs font-medium text-slate-500">
                        {kpi.label}
                      </span>
                      <p className="mt-1 font-display text-3xl font-extrabold text-[#1ABBCD]">
                        {kpi.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold text-[#1ABBCD] mb-3">
                    Recent Submissions Activity
                  </h3>
                  <div className="space-y-2 text-xs">
                    {store.volunteer_applications.slice(0, 3).map((v) => (
                      <div
                        key={v.id}
                        className="flex justify-between rounded-xl border border-slate-200 p-3"
                      >
                        <span>
                          <strong>Volunteer:</strong> {v.full_name} ({v.district})
                        </span>
                        <span className="uppercase font-semibold text-[#159EAC]">
                          {v.status}
                        </span>
                      </div>
                    ))}
                    {store.partnership_inquiries.slice(0, 3).map((p) => (
                      <div
                        key={p.id}
                        className="flex justify-between rounded-xl border border-slate-200 p-3"
                      >
                        <span>
                          <strong>Partnership:</strong> {p.organization_name} (
                          {p.country})
                        </span>
                        <span className="uppercase font-semibold text-[#D49A2A]">
                          {p.status}
                        </span>
                      </div>
                    ))}
                    {store.volunteer_applications.length === 0 &&
                      store.partnership_inquiries.length === 0 && (
                        <p className="text-slate-500">
                          No public form submissions recorded yet.
                        </p>
                      )}
                  </div>
                </div>
              </div>
            )}

            {/* SITE, HERO, ABOUT & CONTACT */}
            {tab === "settings" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-bold text-[#1ABBCD]">
                    Site, Hero, About Us & Contact Settings
                  </h2>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => saveSection("site_settings", siteForm)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#159EAC] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F8591]"
                  >
                    <Save className="h-4 w-4" />
                    <span>{saving ? "Saving..." : "Save Settings"}</span>
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Hero Heading (EN)
                    </label>
                    <input
                      type="text"
                      value={siteForm.hero_heading.en}
                      onChange={(e) =>
                        setSiteForm({
                          ...siteForm,
                          hero_heading: {
                            ...siteForm.hero_heading,
                            en: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Hero Heading (NE)
                    </label>
                    <input
                      type="text"
                      value={siteForm.hero_heading.ne}
                      onChange={(e) =>
                        setSiteForm({
                          ...siteForm,
                          hero_heading: {
                            ...siteForm.hero_heading,
                            ne: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Hero Description (EN)
                    </label>
                    <textarea
                      rows={2}
                      value={siteForm.hero_description.en}
                      onChange={(e) =>
                        setSiteForm({
                          ...siteForm,
                          hero_description: {
                            ...siteForm.hero_description,
                            en: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2 flex items-center gap-4">
                    <FileUploadButton
                      kind="image"
                      label="Update Hero Image"
                      onUploaded={({ url }) =>
                        setSiteForm({ ...siteForm, hero_image: url })
                      }
                    />
                    <span className="text-xs text-slate-500">
                      {siteForm.hero_image}
                    </span>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Vision (EN)
                    </label>
                    <textarea
                      rows={2}
                      value={siteForm.vision.en}
                      onChange={(e) =>
                        setSiteForm({
                          ...siteForm,
                          vision: { ...siteForm.vision, en: e.target.value },
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Mission (EN)
                    </label>
                    <textarea
                      rows={2}
                      value={siteForm.mission.en}
                      onChange={(e) =>
                        setSiteForm({
                          ...siteForm,
                          mission: { ...siteForm.mission, en: e.target.value },
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Official Registration No.
                    </label>
                    <input
                      type="text"
                      value={siteForm.registration_number}
                      onChange={(e) =>
                        setSiteForm({
                          ...siteForm,
                          registration_number: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      SWC Affiliation No.
                    </label>
                    <input
                      type="text"
                      value={siteForm.swc_affiliation}
                      onChange={(e) =>
                        setSiteForm({
                          ...siteForm,
                          swc_affiliation: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Official Email
                    </label>
                    <input
                      type="email"
                      value={siteForm.email}
                      onChange={(e) =>
                        setSiteForm({ ...siteForm, email: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Official Phone
                    </label>
                    <input
                      type="text"
                      value={siteForm.phone}
                      onChange={(e) =>
                        setSiteForm({ ...siteForm, phone: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Office Address (EN)
                    </label>
                    <input
                      type="text"
                      value={siteForm.office_address.en}
                      onChange={(e) =>
                        setSiteForm({
                          ...siteForm,
                          office_address: {
                            ...siteForm.office_address,
                            en: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      WhatsApp Number (with country code, e.g. +9779762949392)
                    </label>
                    <input
                      type="text"
                      value={siteForm.whatsapp_number}
                      onChange={(e) =>
                        setSiteForm({
                          ...siteForm,
                          whatsapp_number: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Facebook URL
                    </label>
                    <input
                      type="url"
                      value={siteForm.facebook_url}
                      onChange={(e) =>
                        setSiteForm({ ...siteForm, facebook_url: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Instagram URL
                    </label>
                    <input
                      type="url"
                      value={siteForm.instagram_url}
                      onChange={(e) =>
                        setSiteForm({ ...siteForm, instagram_url: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      TikTok URL
                    </label>
                    <input
                      type="url"
                      value={siteForm.tiktok_url || ""}
                      onChange={(e) =>
                        setSiteForm({ ...siteForm, tiktok_url: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      YouTube URL
                    </label>
                    <input
                      type="url"
                      value={siteForm.youtube_url}
                      onChange={(e) =>
                        setSiteForm({ ...siteForm, youtube_url: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Bank Name
                    </label>
                    <input
                      type="text"
                      value={siteForm.donation_bank_name || ""}
                      onChange={(e) =>
                        setSiteForm({
                          ...siteForm,
                          donation_bank_name: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Bank Branch
                    </label>
                    <input
                      type="text"
                      value={siteForm.donation_bank_branch || ""}
                      onChange={(e) =>
                        setSiteForm({
                          ...siteForm,
                          donation_bank_branch: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Account Holder Name
                    </label>
                    <input
                      type="text"
                      value={siteForm.donation_account_holder || ""}
                      onChange={(e) =>
                        setSiteForm({
                          ...siteForm,
                          donation_account_holder: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Bank Account Number
                    </label>
                    <input
                      type="text"
                      value={siteForm.donation_account_number || ""}
                      onChange={(e) =>
                        setSiteForm({
                          ...siteForm,
                          donation_account_number: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
                    <FileUploadButton
                      kind="image"
                      label="Upload Official Bank / Fonepay QR (Image)"
                      onUploaded={({ url }) =>
                        setSiteForm({ ...siteForm, donation_qr_image: url })
                      }
                    />
                    <span className="text-xs text-slate-500">
                      {siteForm.donation_qr_image &&
                      siteForm.donation_qr_image !== "/images/uycon-bank-qr.svg"
                        ? siteForm.donation_qr_image
                        : "Using auto-generated info QR — upload your official bank-issued Fonepay/NepalPay QR image for banking app Scan & Pay."}
                    </span>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Official Bank & Donation Instructions (EN)
                    </label>
                    <textarea
                      rows={2}
                      value={siteForm.donation_bank_info.en}
                      onChange={(e) =>
                        setSiteForm({
                          ...siteForm,
                          donation_bank_info: {
                            ...siteForm.donation_bank_info,
                            en: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* IMPACT STATISTICS */}
            {tab === "impact" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#1ABBCD]">
                      Impact Statistics Management
                    </h2>
                    <p className="text-xs text-slate-500">
                      Only enter verified organizational figures. Toggle Verified when figures are officially approved.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => saveSection("impact_stats", statsForm)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#159EAC] px-4 py-2 text-xs font-semibold text-white"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save Impact Figures</span>
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { key: "total_programs", label: "Total Programs Conducted" },
                    { key: "communities_reached", label: "Communities Reached" },
                    { key: "volunteers_engaged", label: "Volunteers Engaged" },
                    { key: "people_benefited", label: "People Benefited" },
                    { key: "partnerships_established", label: "Partnerships Established" },
                    { key: "total_projects", label: "Total Projects" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        {field.label}
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={
                          statsForm[
                            field.key as keyof typeof statsForm
                          ] as number
                        }
                        onChange={(e) =>
                          setStatsForm({
                            ...statsForm,
                            [field.key]: Number(e.target.value) || 0,
                          })
                        }
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  ))}
                </div>

                <label className="flex items-center gap-2 text-sm font-semibold text-[#1ABBCD]">
                  <input
                    type="checkbox"
                    checked={statsForm.is_verified}
                    onChange={(e) =>
                      setStatsForm({ ...statsForm, is_verified: e.target.checked })
                    }
                    className="accent-[#159EAC]"
                  />
                  <span>Mark statistics as Officially Verified (removes pending badge)</span>
                </label>
              </div>
            )}

            {tab === "programs" && (
              <AdminProgramsTab
                store={store}
                onCollectionAction={handleCollectionAction}
              />
            )}

            {tab === "stories" && (
              <AdminStoriesTestimonialsTab
                store={store}
                onCollectionAction={handleCollectionAction}
              />
            )}

            {tab === "map" && (
              <AdminMapTab
                store={store}
                onCollectionAction={handleCollectionAction}
              />
            )}

            {tab === "documents" && (
              <AdminDocumentsTab
                store={store}
                onCollectionAction={handleCollectionAction}
              />
            )}

            {tab === "people" && (
              <AdminPeoplePartnersMediaTab
                store={store}
                onCollectionAction={handleCollectionAction}
              />
            )}

            {tab === "applications" && (
              <AdminApplicationsTab
                store={store}
                onCollectionAction={handleCollectionAction}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
