import fs from "node:fs/promises";
import path from "node:path";
import { createInitialSeedData } from "./seed-data";
import {
  createSupabaseAdminClient,
  isSupabaseConfigured,
} from "./supabase/server";
import type { UyconStore } from "@/types/cms";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "uycon-store.json");

let writeQueue: Promise<void> = Promise.resolve();

async function ensureLocalStore(): Promise<UyconStore> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<UyconStore>;
    const seed = createInitialSeedData();
    return {
      ...seed,
      ...parsed,
      site_settings: { ...seed.site_settings, ...(parsed.site_settings || {}) },
      impact_stats: { ...seed.impact_stats, ...(parsed.impact_stats || {}) },
    };
  } catch {
    const initial = createInitialSeedData();
    await fs.writeFile(STORE_PATH, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }
}

async function writeLocalStore(store: UyconStore): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tempPath = `${STORE_PATH}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(store, null, 2), "utf-8");
  await fs.rename(tempPath, STORE_PATH);
}

export async function readStore(): Promise<UyconStore> {
  if (isSupabaseConfigured()) {
    const admin = createSupabaseAdminClient();
    if (admin) {
      try {
        const seed = createInitialSeedData();
        const [
          settingsRes,
          statsRes,
          focusRes,
          programsRes,
          milestonesRes,
          awardsRes,
          teamRes,
          mapRes,
          partnersRes,
          galleryRes,
          articlesRes,
          pressRes,
          docsRes,
          faqsRes,
          storiesRes,
          testimonialsRes,
          volunteersRes,
          membershipsRes,
          internshipsRes,
          partnershipsRes,
          contactsRes,
          newsletterRes,
        ] = await Promise.all([
          admin.from("site_settings").select("*").eq("id", "default").maybeSingle(),
          admin.from("impact_stats").select("*").eq("id", "default").maybeSingle(),
          admin.from("focus_areas").select("*"),
          admin.from("programs").select("*").order("start_date", { ascending: false }),
          admin.from("milestones").select("*").order("sort_order", { ascending: true }),
          admin.from("awards").select("*"),
          admin.from("team_members").select("*").order("sort_order", { ascending: true }),
          admin.from("map_locations").select("*"),
          admin.from("partners_donors").select("*"),
          admin.from("gallery_items").select("*"),
          admin.from("articles").select("*").order("published_at", { ascending: false }),
          admin.from("press_coverage").select("*"),
          admin.from("documents").select("*"),
          admin.from("faqs").select("*").order("sort_order", { ascending: true }),
          admin.from("success_stories").select("*"),
          admin.from("testimonials").select("*"),
          admin.from("volunteer_applications").select("*").order("created_at", { ascending: false }),
          admin.from("membership_applications").select("*").order("created_at", { ascending: false }),
          admin.from("internship_applications").select("*").order("created_at", { ascending: false }),
          admin.from("partnership_inquiries").select("*").order("created_at", { ascending: false }),
          admin.from("contact_submissions").select("*").order("created_at", { ascending: false }),
          admin.from("newsletter_subscribers").select("*").order("created_at", { ascending: false }),
        ]);

        const pickRows = <T>(rows: T[] | null | undefined, fallback: T[]): T[] =>
          rows && rows.length > 0 ? rows : fallback;

        return {
          site_settings: settingsRes.data?.data ?? seed.site_settings,
          impact_stats: statsRes.data ?? seed.impact_stats,
          focus_areas: pickRows(focusRes.data, seed.focus_areas),
          programs: pickRows(programsRes.data, seed.programs),
          milestones: pickRows(milestonesRes.data, seed.milestones),
          awards: pickRows(awardsRes.data, seed.awards),
          team_members: pickRows(teamRes.data, seed.team_members),
          map_locations: pickRows(mapRes.data, seed.map_locations),
          partners_donors: pickRows(partnersRes.data, seed.partners_donors),
          gallery_items: pickRows(galleryRes.data, seed.gallery_items),
          articles: pickRows(articlesRes.data, seed.articles),
          press_coverage: pickRows(pressRes.data, seed.press_coverage),
          documents: pickRows(docsRes.data, seed.documents),
          faqs: pickRows(faqsRes.data, seed.faqs),
          success_stories: pickRows(storiesRes.data, seed.success_stories),
          testimonials: pickRows(testimonialsRes.data, seed.testimonials),
          volunteer_applications: volunteersRes.data ?? [],
          membership_applications: membershipsRes.data ?? [],
          internship_applications: internshipsRes.data ?? [],
          partnership_inquiries: partnershipsRes.data ?? [],
          contact_submissions: contactsRes.data ?? [],
          newsletter_subscribers: newsletterRes.data ?? [],
          admin_users: seed.admin_users,
        };
      } catch {
        // Fallback cleanly to local store if Supabase schema is not yet initialized
      }
    }
  }
  return ensureLocalStore();
}

export async function mutateStore<T>(
  mutator: (store: UyconStore) => T | Promise<T>
): Promise<T> {
  let result!: T;
  writeQueue = writeQueue.then(async () => {
    const store = await ensureLocalStore();
    result = await mutator(store);
    await writeLocalStore(store);
  });
  await writeQueue;
  return result;
}

export async function readPublicContent() {
  const store = await readStore();
  return {
    site_settings: store.site_settings,
    impact_stats: store.impact_stats,
    focus_areas: store.focus_areas,
    programs: store.programs,
    milestones: [...store.milestones].sort((a, b) => a.sort_order - b.sort_order),
    awards: store.awards,
    team_members: store.team_members
      .filter((m) => m.is_active)
      .sort((a, b) => a.sort_order - b.sort_order),
    map_locations: store.map_locations.filter((loc) => loc.is_verified),
    partners_donors: store.partners_donors.filter((pd) => pd.is_authorized),
    gallery_items: store.gallery_items,
    articles: store.articles
      .filter((a) => a.is_published)
      .sort((a, b) => b.published_at.localeCompare(a.published_at)),
    press_coverage: store.press_coverage,
    documents: store.documents.filter((d) => d.is_published),
    faqs: [...store.faqs].sort((a, b) => a.sort_order - b.sort_order),
    success_stories: store.success_stories.filter(
      (s) => s.is_published && s.consent_obtained && !s.is_placeholder
    ),
    testimonials: store.testimonials.filter(
      (t) =>
        t.is_published &&
        t.consent_obtained &&
        t.verification_status === "verified" &&
        !t.is_placeholder
    ),
  };
}

export type PublicContent = Awaited<ReturnType<typeof readPublicContent>>;

export function getStorageMode(): "supabase" | "local" {
  return isSupabaseConfigured() && Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY)
    ? "supabase"
    : "local";
}
