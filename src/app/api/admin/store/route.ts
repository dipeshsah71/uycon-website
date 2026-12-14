import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getStorageMode, mutateStore, readStore } from "@/lib/db";
import { createSupabaseAdminClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { UyconStore } from "@/types/cms";

type CollectionKey =
  | "programs"
  | "milestones"
  | "awards"
  | "team_members"
  | "map_locations"
  | "partners_donors"
  | "gallery_items"
  | "articles"
  | "press_coverage"
  | "documents"
  | "faqs"
  | "success_stories"
  | "testimonials"
  | "volunteer_applications"
  | "membership_applications"
  | "internship_applications"
  | "partnership_inquiries"
  | "contact_submissions"
  | "newsletter_subscribers";

const ALLOWED_COLLECTIONS = new Set<CollectionKey>([
  "programs",
  "milestones",
  "awards",
  "team_members",
  "map_locations",
  "partners_donors",
  "gallery_items",
  "articles",
  "press_coverage",
  "documents",
  "faqs",
  "success_stories",
  "testimonials",
  "volunteer_applications",
  "membership_applications",
  "internship_applications",
  "partnership_inquiries",
  "contact_submissions",
  "newsletter_subscribers",
]);

function sanitizeAdminStore(store: UyconStore) {
  return {
    ...store,
    admin_users: store.admin_users.map(({ password_hash: _ph, ...rest }) => {
      void _ph;
      return rest;
    }),
  };
}

export async function GET() {
  try {
    const admin = await requireAdmin();
    const store = await readStore();
    return NextResponse.json({
      admin,
      storageMode: getStorageMode(),
      store: sanitizeAdminStore(store),
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "UNAUTHORIZED";
    return NextResponse.json(
      { error: msg },
      { status: msg === "FORBIDDEN" ? 403 : 401 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    await requireAdmin(["super_admin", "editor"]);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "UNAUTHORIZED";
    return NextResponse.json(
      { error: msg },
      { status: msg === "FORBIDDEN" ? 403 : 401 }
    );
  }

  let body: {
    section?: "site_settings" | "impact_stats" | "focus_areas";
    data?: unknown;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const supabase = isSupabaseConfigured() ? createSupabaseAdminClient() : null;

  if (body.section === "site_settings" && body.data) {
    const incoming = body.data as UyconStore["site_settings"];
    if (supabase) {
      await supabase
        .from("site_settings")
        .upsert({ id: "default", data: incoming, updated_at: new Date().toISOString() });
    } else {
      await mutateStore((store) => {
        store.site_settings = incoming;
      });
    }
    return NextResponse.json({ ok: true });
  }

  if (body.section === "impact_stats" && body.data) {
    const incoming = {
      ...(body.data as UyconStore["impact_stats"]),
      updated_at: new Date().toISOString(),
    };
    if (supabase) {
      await supabase
        .from("impact_stats")
        .upsert({ id: "default", ...incoming });
    } else {
      await mutateStore((store) => {
        store.impact_stats = incoming;
      });
    }
    return NextResponse.json({ ok: true });
  }

  if (body.section === "focus_areas" && Array.isArray(body.data)) {
    const incoming = body.data as UyconStore["focus_areas"];
    if (supabase) {
      await supabase.from("focus_areas").upsert(incoming);
    } else {
      await mutateStore((store) => {
        store.focus_areas = incoming;
      });
    }
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unsupported section" }, { status: 400 });
}

export async function POST(request: NextRequest) {
  try {
    await requireAdmin(["super_admin", "editor", "reviewer"]);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "UNAUTHORIZED";
    return NextResponse.json(
      { error: msg },
      { status: msg === "FORBIDDEN" ? 403 : 401 }
    );
  }

  let body: {
    collection?: CollectionKey;
    action?: "create" | "update" | "delete";
    item?: Record<string, unknown>;
    id?: string;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { collection, action, item, id } = body;
  if (!collection || !ALLOWED_COLLECTIONS.has(collection) || !action) {
    return NextResponse.json({ error: "Invalid collection or action" }, { status: 400 });
  }

  const supabase = isSupabaseConfigured() ? createSupabaseAdminClient() : null;

  if (action === "create" && item) {
    const sanitized =
      collection === "testimonials"
        ? {
            ...item,
            // Enforce consent & verification gate: pending or unconsented testimonials stay unpublished
            is_published:
              Boolean(item.is_published) &&
              Boolean(item.consent_obtained) &&
              item.verification_status === "verified",
          }
        : item;
    const newItem = {
      id: typeof sanitized.id === "string" && sanitized.id ? sanitized.id : crypto.randomUUID(),
      ...sanitized,
    };
    if (supabase) {
      const { error } = await supabase.from(collection).insert(newItem);
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    } else {
      await mutateStore((store) => {
        const arr = store[collection] as unknown as Array<Record<string, unknown>>;
        arr.unshift(newItem);
      });
    }
    return NextResponse.json({ ok: true, item: newItem });
  }

  if (action === "update" && item) {
    const targetId = (id || item.id) as string;
    if (!targetId) {
      return NextResponse.json({ error: "Item id required" }, { status: 400 });
    }
    if (supabase) {
      const { error } = await supabase
        .from(collection)
        .update(item)
        .eq("id", targetId);
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    } else {
      await mutateStore((store) => {
        const arr = store[collection] as unknown as Array<Record<string, unknown>>;
        const idx = arr.findIndex((entry) => entry.id === targetId);
        if (idx >= 0) {
          const merged: Record<string, unknown> = { ...arr[idx], ...item, id: targetId };
          if (collection === "testimonials") {
            const canPublish =
              Boolean(merged.consent_obtained) &&
              merged.verification_status === "verified";
            merged.is_published = canPublish ? Boolean(merged.is_published) : false;
          }
          arr[idx] = merged;
        }
      });
    }
    return NextResponse.json({ ok: true });
  }

  if (action === "delete" && id) {
    if (supabase) {
      const { error } = await supabase.from(collection).delete().eq("id", id);
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    } else {
      await mutateStore((store) => {
        const arr = store[collection] as unknown as Array<Record<string, unknown>>;
        store[collection] = arr.filter((entry) => entry.id !== id) as never;
      });
    }
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unsupported operation" }, { status: 400 });
}
