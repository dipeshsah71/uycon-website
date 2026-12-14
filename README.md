# United Youth Crew of Nepal (UYCON) — Official NGO Website & CMS

**Tagline:** *Together for Youth, Community & a Better Future.*

Official digital identity, organizational portfolio, transparency portal, volunteer management system, partnership gateway, and full Admin Content Management System (CMS) for **United Youth Crew of Nepal (UYCON)**.

---

## Tech Stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript
- **Styling & Icons:** Tailwind CSS v4, Lucide React
- **Interactive Mapping:** Leaflet + OpenStreetMap (district markers, category filters, verified-only visibility)
- **Backend & Storage:**
  - **Production:** Supabase (PostgreSQL + Row-Level Security + Supabase Auth + Supabase Storage)
  - **Local Zero-Config Mode:** Concurrency-safe local datastore (`./data/uycon-store.json`) and local uploads (`./public/uploads/`) when Supabase env vars are omitted
- **Validation & Security:** Zod schemas, honeypot anti-spam fields, API rate limiting, HMAC-SHA256 signed HTTP-only admin sessions / Supabase Auth RBAC

---

## Quick Start (Local Development)

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Default Local Admin CMS Login
Visit `/admin/login`:
- **Email:** `admin@uycon.org.np` (or `ADMIN_BOOTSTRAP_EMAIL` from `.env.local`)
- **Password:** `ChangeMeUYCON2026!` (or `ADMIN_BOOTSTRAP_PASSWORD` from `.env.local`)

> Change `ADMIN_SESSION_SECRET` and bootstrap credentials before deploying.

---

## Production Setup with Supabase

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** and run `supabase/schema.sql`. This provisions:
   - Public CMS tables (`site_settings`, `impact_stats`, `focus_areas`, `programs`, `milestones`, `awards`, `team_members`, `map_locations`, `partners_donors`, `gallery_items`, `articles`, `press_coverage`, `documents`, `faqs`, `success_stories`, `testimonials`)
   - Private submission tables (`volunteer_applications`, `membership_applications`, `internship_applications`, `partnership_inquiries`, `contact_submissions`, `newsletter_subscribers`) with strict RLS so public users **cannot** read private submissions
   - `admin_profiles` RBAC table (`super_admin`, `editor`, `reviewer`)
   - Public Storage buckets `uycon-media` and `uycon-documents` with admin-only upload/delete policies
3. Create an admin user in **Supabase Authentication -> Users**, then insert their `id` into `public.admin_profiles`:
   ```sql
   insert into public.admin_profiles (id, email, full_name, role)
   values ('<AUTH_USER_UUID>', 'admin@uycon.org.np', 'UYCON Admin', 'super_admin');
   ```
4. Set environment variables in `.env.local` (or your hosting provider):
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   NEXT_PUBLIC_SITE_URL=https://uycon.org.np
   ```

---

## Authenticity Policy

All initial seeded records (registration numbers, statistics, sample programs, awards, donor/partner slots, and documents) are explicitly labeled as **Placeholder Templates** until verified details and signed documents are entered through the Admin CMS (`/admin`).
