"use client";

import React, { useState } from "react";
import { Download, Trash2 } from "lucide-react";
import type { UyconStore } from "@/types/cms";

type AppSubTab =
  | "volunteers"
  | "partnerships"
  | "memberships"
  | "internships"
  | "contacts"
  | "newsletter";

function DeleteRecordButton({
  onDelete,
  title = "Delete record",
}: {
  onDelete: () => void;
  title?: string;
}) {
  return (
    <button
      type="button"
      onClick={onDelete}
      className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
      title={title}
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
}

export function AdminApplicationsTab({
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
  const [subTab, setSubTab] = useState<AppSubTab>("volunteers");
  const [skillFilter, setSkillFilter] = useState("");

  const filteredVolunteers = store.volunteer_applications.filter((v) =>
    !skillFilter.trim()
      ? true
      : v.skills.toLowerCase().includes(skillFilter.toLowerCase()) ||
        v.skill_category.toLowerCase().includes(skillFilter.toLowerCase()) ||
        v.district.toLowerCase().includes(skillFilter.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex flex-wrap gap-2">
          {[
            { key: "volunteers", label: `Volunteers (${store.volunteer_applications.length})` },
            { key: "partnerships", label: `Partnerships (${store.partnership_inquiries.length})` },
            { key: "memberships", label: `Memberships (${store.membership_applications.length})` },
            { key: "internships", label: `Internships (${store.internship_applications.length})` },
            { key: "contacts", label: `Contact Messages (${store.contact_submissions.length})` },
            { key: "newsletter", label: `Subscribers (${store.newsletter_subscribers.length})` },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setSubTab(t.key as AppSubTab)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold ${
                subTab === t.key
                  ? "bg-[#1ABBCD] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {subTab !== "contacts" && (
          <a
            href={`/api/admin/export?type=${
              subTab === "newsletter" ? "subscribers" : subTab
            }`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#159EAC] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0F8591]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </a>
        )}
      </div>

      {/* VOLUNTEER APPLICATIONS */}
      {subTab === "volunteers" && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
              placeholder="Filter volunteers by skill, category, or district..."
              className="w-full max-w-md rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>

          {filteredVolunteers.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
              No volunteer applications found.
            </p>
          ) : (
            <div className="space-y-4">
              {filteredVolunteers.map((v) => (
                <div
                  key={v.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-base font-bold text-[#1ABBCD]">
                        {v.full_name}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {v.email} • {v.phone} • District: {v.district} • Location:{" "}
                        {v.preferred_location}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={v.status}
                        onChange={(e) =>
                          onCollectionAction("volunteer_applications", "update", {
                            id: v.id,
                            item: { status: e.target.value },
                          })
                        }
                        className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold"
                      >
                        <option value="pending">Pending</option>
                        <option value="shortlisted">Shortlisted</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                      </select>
                      <DeleteRecordButton
                        onDelete={() =>
                          onCollectionAction("volunteer_applications", "delete", {
                            id: v.id,
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid gap-2 text-xs text-slate-600 sm:grid-cols-2">
                    <p>
                      <strong>Skills:</strong> {v.skills}
                    </p>
                    <p>
                      <strong>Qualifications:</strong> {v.qualifications}
                    </p>
                    <p>
                      <strong>Interests:</strong> {v.interests.join(", ")}
                    </p>
                    <p>
                      <strong>Availability:</strong> {v.availability}
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 pt-2 border-t border-slate-100">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        Skill Category
                      </label>
                      <input
                        type="text"
                        defaultValue={v.skill_category}
                        onBlur={(e) =>
                          onCollectionAction("volunteer_applications", "update", {
                            id: v.id,
                            item: { skill_category: e.target.value },
                          })
                        }
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        Assign to Program
                      </label>
                      <input
                        type="text"
                        defaultValue={v.assigned_program}
                        placeholder="e.g., Youth Education Mentorship"
                        onBlur={(e) =>
                          onCollectionAction("volunteer_applications", "update", {
                            id: v.id,
                            item: { assigned_program: e.target.value },
                          })
                        }
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* PARTNERSHIP INQUIRIES */}
      {subTab === "partnerships" && (
        <div className="space-y-4">
          {store.partnership_inquiries.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
              No partnership inquiries yet.
            </p>
          ) : (
            store.partnership_inquiries.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#1ABBCD]">
                      {p.organization_name} ({p.organization_type})
                    </h3>
                    <p className="text-xs text-slate-500">
                      {p.contact_person} • {p.email} • {p.phone} • {p.country}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={p.status}
                      onChange={(e) =>
                        onCollectionAction("partnership_inquiries", "update", {
                          id: p.id,
                          item: { status: e.target.value },
                        })
                      }
                      className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold"
                    >
                      <option value="pending">Pending</option>
                      <option value="reviewing">Reviewing</option>
                      <option value="partnered">Partnered</option>
                      <option value="archived">Archived</option>
                    </select>
                    <DeleteRecordButton
                      onDelete={() =>
                        onCollectionAction("partnership_inquiries", "delete", {
                          id: p.id,
                        })
                      }
                    />
                  </div>
                </div>
                <p className="text-xs text-[#159EAC] font-semibold">
                  Interest: {p.area_of_interest} • Collaboration:{" "}
                  {p.proposed_collaboration}
                </p>
                <p className="text-sm text-slate-600">{p.message}</p>
              </div>
            ))
          )}
        </div>
      )}

      {/* MEMBERSHIP APPLICATIONS */}
      {subTab === "memberships" && (
        <div className="space-y-4">
          {store.membership_applications.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
              No membership applications yet.
            </p>
          ) : (
            store.membership_applications.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#1ABBCD]">
                      {m.full_name} ({m.membership_type})
                    </h3>
                    <p className="text-xs text-slate-500">
                      {m.email} • {m.phone} • {m.address}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={m.status}
                      onChange={(e) =>
                        onCollectionAction("membership_applications", "update", {
                          id: m.id,
                          item: { status: e.target.value },
                        })
                      }
                      className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold"
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                    <DeleteRecordButton
                      onDelete={() =>
                        onCollectionAction("membership_applications", "delete", {
                          id: m.id,
                        })
                      }
                    />
                  </div>
                </div>
                <p className="text-xs text-slate-600">
                  {m.occupation} • {m.education}
                </p>
                <p className="text-sm text-slate-700">{m.motivation}</p>
              </div>
            ))
          )}
        </div>
      )}

      {/* INTERNSHIP APPLICATIONS */}
      {subTab === "internships" && (
        <div className="space-y-4">
          {store.internship_applications.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
              No internship applications yet.
            </p>
          ) : (
            store.internship_applications.map((i) => (
              <div
                key={i.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#1ABBCD]">
                      {i.full_name} — {i.institution}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {i.email} • {i.phone} • {i.field_of_study} ({i.semester_or_year})
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={i.status}
                      onChange={(e) =>
                        onCollectionAction("internship_applications", "update", {
                          id: i.id,
                          item: { status: e.target.value },
                        })
                      }
                      className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold"
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                    <DeleteRecordButton
                      onDelete={() =>
                        onCollectionAction("internship_applications", "delete", {
                          id: i.id,
                        })
                      }
                    />
                  </div>
                </div>
                <p className="text-xs font-semibold text-[#159EAC]">
                  Area: {i.area_of_interest} • Availability: {i.availability}
                </p>
                <p className="text-sm text-slate-700">{i.statement_of_purpose}</p>
              </div>
            ))
          )}
        </div>
      )}

      {/* CONTACT SUBMISSIONS */}
      {subTab === "contacts" && (
        <div className="space-y-4">
          {store.contact_submissions.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
              No contact messages yet.
            </p>
          ) : (
            store.contact_submissions.map((c) => (
              <div
                key={c.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#1ABBCD]">
                      {c.subject}
                    </h3>
                    <p className="text-xs text-slate-500">
                      From: {c.full_name} ({c.email}) • {c.created_at}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={c.status}
                      onChange={(e) =>
                        onCollectionAction("contact_submissions", "update", {
                          id: c.id,
                          item: { status: e.target.value },
                        })
                      }
                      className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold"
                    >
                      <option value="unread">Unread</option>
                      <option value="read">Read</option>
                      <option value="replied">Replied</option>
                    </select>
                    <DeleteRecordButton
                      onDelete={() =>
                        onCollectionAction("contact_submissions", "delete", {
                          id: c.id,
                        })
                      }
                    />
                  </div>
                </div>
                <p className="text-sm text-slate-700">{c.message}</p>
              </div>
            ))
          )}
        </div>
      )}

      {/* NEWSLETTER SUBSCRIBERS */}
      {subTab === "newsletter" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          {store.newsletter_subscribers.length === 0 ? (
            <p className="text-sm text-slate-500">No newsletter subscribers yet.</p>
          ) : (
            <ul className="divide-y divide-slate-100 text-sm">
              {store.newsletter_subscribers.map((s) => (
                <li key={s.id} className="flex items-center justify-between py-2.5 gap-3">
                  <span className="font-medium text-[#1ABBCD]">{s.email}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400">{s.created_at}</span>
                    <DeleteRecordButton
                      onDelete={() =>
                        onCollectionAction("newsletter_subscribers", "delete", {
                          id: s.id,
                        })
                      }
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
