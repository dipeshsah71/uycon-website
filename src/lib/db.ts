import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createInitialSeedData } from "./seed-data";
import {
  createSupabaseAdminClient,
  isSupabaseConfigured,
} from "./supabase/server";
import type { UyconStore } from "@/types/cms";

const PROJECT_DATA_DIR = path.join(process.cwd(), "data");
const PROJECT_STORE_PATH = path.join(PROJECT_DATA_DIR, "uycon-store.json");
const TMP_DATA_DIR = path.join(os.tmpdir(), "uycon-data");
const TMP_STORE_PATH = path.join(TMP_DATA_DIR, "uycon-store.json");

let writeQueue: Promise<void> = Promise.resolve();
let cachedSeed: { key: string; data: UyconStore } | null = null;
let memoryStore: UyconStore | null = null;

function getSeedData(): UyconStore {
  const key = `${process.env.ADMIN_BOOTSTRAP_EMAIL || ""}:${process.env.ADMIN_BOOTSTRAP_PASSWORD || ""}`;
  if (!cachedSeed || cachedSeed.key !== key) {
    cachedSeed = { key, data: createInitialSeedData() };
  }
  return structuredClone(cachedSeed.data);
}

function mergeWithSeed(parsed: Partial<UyconStore>): UyconStore {
  const seed = getSeedData();
  return {
    ...seed,
    ...parsed,
    site_settings: { ...seed.site_settings, ...(parsed.site_settings || {}) },
    impact_stats: { ...seed.impact_stats, ...(parsed.impact_stats || {}) },
  };
}

async function readJsonIfExists(filePath: string): Promise<UyconStore | null> {
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    const parsed = JSON.parse(raw) as Partial<UyconStore>;
    return mergeWithSeed(parsed);
  } catch {
    return null;
  }
}

async function tryWriteStoreFile(
  dir: string,
  filePath: string,
  store: UyconStore
): Promise<boolean> {
  try {
    await fs.mkdir(dir, { recursive: true });
    const tempPath = `${filePath}.tmp`;
    await fs.writeFile(tempPath, JSON.stringify(store, null, 2), "utf-8");
    await fs.rename(tempPath, filePath);
    return true;
  } catch {
    return false;
  }
}

async function ensureLocalStore(): Promise<UyconStore> {
  const preferTmp = Boolean(process.env.VERCEL);

  if (preferTmp) {
    const tmpStore = await readJsonIfExists(TMP_STORE_PATH);
    if (tmpStore) {
      memoryStore = tmpStore;
      return structuredClone(tmpStore);
    }
  }

  const projectStore = await readJsonIfExists(PROJECT_STORE_PATH);
  if (projectStore) {
    memoryStore = projectStore;
    return structuredClone(projectStore);
  }

  if (!preferTmp) {
    const tmpStore = await readJsonIfExists(TMP_STORE_PATH);
    if (tmpStore) {
      memoryStore = tmpStore;
      return structuredClone(tmpStore);
    }
  }

  if (memoryStore) {
    return structuredClone(memoryStore);
  }

  const initial = getSeedData();
  memoryStore = initial;

  // Persist locally if writable; on read-only serverless (Vercel), fall back to /tmp or memory
  if (!preferTmp) {
    const wroteProject = await tryWriteStoreFile(
      PROJECT_DATA_DIR,
      PROJECT_STORE_PATH,
      initial
    );
    if (wroteProject) return structuredClone(initial);
  }

  await tryWriteStoreFile(TMP_DATA_DIR, TMP_STORE_PATH, initial);
  return structuredClone(initial);
}

async function writeLocalStore(store: UyconStore): Promise<void> {
  memoryStore = structuredClone(store);

  if (!process.env.VERCEL) {
    const wroteProject = await tryWriteStoreFile(
      PROJECT_DATA_DIR,
      PROJECT_STORE_PATH,
      store
    );
    if (wroteProject) return;
  }

  await tryWriteStoreFile(TMP_DATA_DIR, TMP_STORE_PATH, store);
}

export async function readStore(): Promise<UyconStore> {
  if (isSupabaseConfigured()) {
    const admin = createSupabaseAdminClient();
    if (admin) {
      try {
        const seed = getSeedData();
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

        if (settingsRes.error && programsRes.error) {
          throw settingsRes.error;
        }

        return {
          site_settings: settingsRes.data?.data ?? seed.site_settings,
          impact_stats: statsRes.data ?? seed.impact_stats,
          focus_areas: focusRes.data?.length ? focusRes.data : seed.focus_areas,
          programs: programsRes.data ?? seed.programs,
          milestones: milestonesRes.data ?? seed.milestones,
          awards: awardsRes.data ?? seed.awards,
          team_members: teamRes.data ?? seed.team_members,
          map_locations: mapRes.data ?? seed.map_locations,
          partners_donors: partnersRes.data ?? seed.partners_donors,
          gallery_items: galleryRes.data ?? seed.gallery_items,
          articles: articlesRes.data ?? seed.articles,
          press_coverage: pressRes.data ?? seed.press_coverage,
          documents: docsRes.data ?? seed.documents,
          faqs: faqsRes.data ?? seed.faqs,
          success_stories: storiesRes.data ?? seed.success_stories,
          testimonials: testimonialsRes.data ?? seed.testimonials,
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
