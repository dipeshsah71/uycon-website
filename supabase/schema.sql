-- ==============================================================================
-- United Youth Crew of Nepal (UYCON) - Official PostgreSQL & Supabase Schema
-- ==============================================================================
-- Run this SQL in your Supabase SQL Editor to provision all tables, indexes,
-- Row-Level Security (RLS) policies, and Storage buckets.

create extension if not exists "pgcrypto";

-- ------------------------------------------------------------------------------
-- 1. Admin Role-Based Access Control (RBAC)
-- ------------------------------------------------------------------------------
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role text not null check (role in ('super_admin', 'editor', 'reviewer')) default 'editor',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.admin_profiles enable row level security;

create or replace function public.is_uycon_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = auth.uid()
      and is_active = true
  );
$$;

create or replace function public.is_uycon_super_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = auth.uid()
      and is_active = true
      and role = 'super_admin'
  );
$$;

create policy "Admins can view own profile"
  on public.admin_profiles for select
  using (auth.uid() = id or public.is_uycon_super_admin());

create policy "Super admins can manage admin profiles"
  on public.admin_profiles for all
  using (public.is_uycon_super_admin())
  with check (public.is_uycon_super_admin());

-- ------------------------------------------------------------------------------
-- 2. Singleton CMS Configuration & Impact Statistics
-- ------------------------------------------------------------------------------
create table if not exists public.site_settings (
  id text primary key default 'default',
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

create policy "Public can read site settings"
  on public.site_settings for select using (true);

create policy "Admins can update site settings"
  on public.site_settings for all
  using (public.is_uycon_admin())
  with check (public.is_uycon_admin());

create table if not exists public.impact_stats (
  id text primary key default 'default',
  total_programs integer not null default 0,
  communities_reached integer not null default 0,
  volunteers_engaged integer not null default 0,
  people_benefited integer not null default 0,
  people_benefited_suffix text default '',
  partnerships_established integer not null default 0,
  total_projects integer not null default 0,
  is_verified boolean not null default false,
  verification_note jsonb not null default '{"en":"","ne":""}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.impact_stats enable row level security;

create policy "Public can read impact stats"
  on public.impact_stats for select using (true);

create policy "Admins can update impact stats"
  on public.impact_stats for all
  using (public.is_uycon_admin())
  with check (public.is_uycon_admin());

-- ------------------------------------------------------------------------------
-- 3. Focus Areas & Programs
-- ------------------------------------------------------------------------------
create table if not exists public.focus_areas (
  slug text primary key check (slug in ('education', 'awareness', 'health', 'environment')),
  title jsonb not null,
  short_description jsonb not null,
  introduction jsonb not null,
  objectives jsonb not null default '[]'::jsonb,
  activities jsonb not null default '[]'::jsonb,
  impact_summary jsonb not null,
  banner_image text not null default ''
);

alter table public.focus_areas enable row level security;

create policy "Public can read focus areas"
  on public.focus_areas for select using (true);

create policy "Admins can manage focus areas"
  on public.focus_areas for all
  using (public.is_uycon_admin())
  with check (public.is_uycon_admin());

create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title jsonb not null,
  category text not null check (category in ('education', 'awareness', 'health', 'environment')),
  badge_label jsonb,
  summary jsonb not null,
  description jsonb not null,
  outcomes jsonb not null default '{"en":"","ne":""}'::jsonb,
  location text not null,
  district text not null,
  start_date text,
  end_date text,
  status text not null check (status in ('ongoing', 'completed', 'upcoming')) default 'ongoing',
  beneficiaries_count integer not null default 0,
  is_verified boolean not null default false,
  is_featured boolean not null default false,
  is_placeholder boolean not null default false,
  image_url text not null default '',
  image_position text,
  created_at timestamptz not null default now()
);

alter table public.programs enable row level security;

create policy "Public can read programs"
  on public.programs for select using (true);

create policy "Admins can manage programs"
  on public.programs for all
  using (public.is_uycon_admin())
  with check (public.is_uycon_admin());

-- ------------------------------------------------------------------------------
-- 4. Progress Milestones, Awards & Team
-- ------------------------------------------------------------------------------
create table if not exists public.milestones (
  id uuid primary key default gen_random_uuid(),
  year text not null,
  title jsonb not null,
  description jsonb not null,
  category text not null default 'milestone',
  date_label text,
  status text,
  is_placeholder boolean not null default false,
  sort_order integer not null default 0
);

alter table public.milestones enable row level security;
create policy "Public can read milestones" on public.milestones for select using (true);
create policy "Admins can manage milestones" on public.milestones for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

create table if not exists public.awards (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  issuer text not null,
  year text not null,
  description jsonb not null,
  image_url text not null default '',
  is_placeholder boolean not null default false
);

alter table public.awards enable row level security;
create policy "Public can read awards" on public.awards for select using (true);
create policy "Admins can manage awards" on public.awards for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  position jsonb not null,
  category text not null check (category in ('founder', 'executive', 'advisory', 'coordinator', 'volunteer')),
  categories jsonb,
  bio jsonb not null,
  photo_url text not null default '',
  linkedin_url text,
  email text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  is_placeholder boolean not null default false
);

alter table public.team_members enable row level security;
create policy "Public can read active team" on public.team_members for select using (is_active = true);
create policy "Admins can manage team" on public.team_members for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

-- ------------------------------------------------------------------------------
-- 5. Interactive Nepal Map Locations (Verified Only on Public Read)
-- ------------------------------------------------------------------------------
create table if not exists public.map_locations (
  id uuid primary key default gen_random_uuid(),
  district text not null,
  municipality text not null default '',
  province text not null default '',
  latitude double precision not null,
  longitude double precision not null,
  category text not null check (category in ('education', 'awareness', 'health', 'environment')),
  categories jsonb,
  title jsonb not null,
  description jsonb not null,
  programs_count integer not null default 0,
  beneficiaries_count integer,
  beneficiaries_suffix text,
  is_verified boolean not null default false,
  photo_url text not null default '',
  project_names text not null default ''
);

alter table public.map_locations enable row level security;
create policy "Public can read verified map locations only"
  on public.map_locations for select using (is_verified = true);
create policy "Admins can manage map locations"
  on public.map_locations for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

-- ------------------------------------------------------------------------------
-- 6. Authorized Partners & Donors
-- ------------------------------------------------------------------------------
create table if not exists public.partners_donors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  kind text not null check (kind in ('partner', 'donor')),
  category text not null check (category in ('ingo', 'ngo', 'corporate', 'government', 'institutional', 'individual', 'sponsor', 'in_kind')),
  logo_url text not null default '',
  website_url text,
  associated_projects text not null default '',
  thank_you_message jsonb not null default '{"en":"","ne":""}'::jsonb,
  is_authorized boolean not null default false,
  is_placeholder boolean not null default false
);

alter table public.partners_donors enable row level security;
create policy "Public can read authorized partners and donors only"
  on public.partners_donors for select using (is_authorized = true);
create policy "Admins can manage partners and donors"
  on public.partners_donors for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

-- ------------------------------------------------------------------------------
-- 7. Media Gallery, News/Blog, Press Coverage, Documents, FAQs, Stories
-- ------------------------------------------------------------------------------
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  media_type text not null check (media_type in ('image', 'video')) default 'image',
  media_url text not null,
  thumbnail_url text,
  category text not null default 'general',
  event_date text not null default '',
  location text not null default '',
  description jsonb not null default '{"en":"","ne":""}'::jsonb,
  is_featured boolean not null default false
);

alter table public.gallery_items enable row level security;
create policy "Public can read gallery" on public.gallery_items for select using (true);
create policy "Admins can manage gallery" on public.gallery_items for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  kind text not null check (kind in ('news', 'blog')),
  title jsonb not null,
  excerpt jsonb not null,
  content jsonb not null,
  cover_image text not null default '',
  author_name text not null default 'UYCON Editorial Team',
  category text not null default 'General',
  published_at text not null default '',
  is_published boolean not null default true,
  is_placeholder boolean not null default false
);

alter table public.articles enable row level security;
create policy "Public can read published articles" on public.articles for select using (is_published = true);
create policy "Admins can manage articles" on public.articles for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

create table if not exists public.press_coverage (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  outlet_name text not null,
  published_date text not null,
  source_url text not null,
  summary jsonb not null,
  is_placeholder boolean not null default false
);

alter table public.press_coverage enable row level security;
create policy "Public can read press coverage" on public.press_coverage for select using (true);
create policy "Admins can manage press coverage" on public.press_coverage for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  category text not null,
  fiscal_year text not null default '',
  publication_date text not null default '',
  description jsonb not null default '{"en":"","ne":""}'::jsonb,
  file_url text not null,
  file_size_label text not null default 'PDF',
  preview_image text,
  is_published boolean not null default true,
  is_placeholder boolean not null default false
);

alter table public.documents enable row level security;
create policy "Public can read published documents" on public.documents for select using (is_published = true);
create policy "Admins can manage documents" on public.documents for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  category text not null default 'General',
  question jsonb not null,
  answer jsonb not null,
  sort_order integer not null default 0
);

alter table public.faqs enable row level security;
create policy "Public can read faqs" on public.faqs for select using (true);
create policy "Admins can manage faqs" on public.faqs for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

create table if not exists public.success_stories (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  person_name text not null,
  role_label jsonb not null,
  category text not null check (category in ('education', 'community_care', 'health', 'environment', 'youth_leadership', 'awareness')),
  summary jsonb,
  story jsonb not null,
  program_date text,
  location text,
  activities jsonb not null default '[]'::jsonb,
  beneficiaries_count integer default 0,
  impact_metric jsonb,
  is_verified boolean not null default false,
  photo_url text not null default '',
  consent_obtained boolean not null default false,
  is_placeholder boolean not null default false,
  is_published boolean not null default true
);

alter table public.success_stories enable row level security;
create policy "Public can read consented published stories"
  on public.success_stories for select using (is_published = true and consent_obtained = true and is_placeholder = false);
create policy "Admins can manage stories"
  on public.success_stories for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  designation text,
  affiliation text not null,
  category text not null default 'Community Member',
  quote jsonb not null,
  photo_url text not null default '',
  photo_consent boolean not null default false,
  consent_obtained boolean not null default false,
  verification_status text not null default 'pending' check (verification_status in ('pending', 'verified', 'rejected')),
  is_placeholder boolean not null default false,
  is_published boolean not null default false
);

alter table public.testimonials enable row level security;
create policy "Public can read consented published testimonials"
  on public.testimonials for select using (is_published = true and consent_obtained = true and verification_status = 'verified' and is_placeholder = false);
create policy "Admins can manage testimonials"
  on public.testimonials for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

-- ------------------------------------------------------------------------------
-- 8. Private Submission Portals (STRICTLY PROTECTED: Admin Read Only)
-- ------------------------------------------------------------------------------
create table if not exists public.volunteer_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  address text not null,
  district text not null,
  skills text not null,
  qualifications text not null,
  interests jsonb not null default '[]'::jsonb,
  preferred_location text not null,
  availability text not null,
  previous_experience text not null default '',
  skill_category text not null default 'General',
  assigned_program text not null default '',
  status text not null check (status in ('pending', 'approved', 'rejected', 'shortlisted')) default 'pending',
  admin_notes text not null default '',
  consent_privacy boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.volunteer_applications enable row level security;
create policy "Public can submit volunteer applications"
  on public.volunteer_applications for insert with check (consent_privacy = true);
create policy "Admins can read and manage volunteer applications"
  on public.volunteer_applications for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

create table if not exists public.membership_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  address text not null,
  occupation text not null,
  education text not null,
  membership_type text not null check (membership_type in ('general', 'youth', 'life')) default 'youth',
  motivation text not null,
  status text not null check (status in ('pending', 'approved', 'rejected')) default 'pending',
  admin_notes text not null default '',
  created_at timestamptz not null default now()
);

alter table public.membership_applications enable row level security;
create policy "Public can submit membership applications"
  on public.membership_applications for insert with check (true);
create policy "Admins can manage membership applications"
  on public.membership_applications for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

create table if not exists public.internship_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  institution text not null,
  field_of_study text not null,
  semester_or_year text not null,
  area_of_interest text not null,
  availability text not null,
  statement_of_purpose text not null,
  status text not null check (status in ('pending', 'approved', 'rejected')) default 'pending',
  admin_notes text not null default '',
  created_at timestamptz not null default now()
);

alter table public.internship_applications enable row level security;
create policy "Public can submit internship applications"
  on public.internship_applications for insert with check (true);
create policy "Admins can manage internship applications"
  on public.internship_applications for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

create table if not exists public.partnership_inquiries (
  id uuid primary key default gen_random_uuid(),
  organization_name text not null,
  organization_type text not null,
  contact_person text not null,
  email text not null,
  phone text not null,
  country text not null,
  area_of_interest text not null,
  proposed_collaboration text not null,
  message text not null,
  status text not null check (status in ('pending', 'reviewing', 'partnered', 'archived')) default 'pending',
  admin_notes text not null default '',
  created_at timestamptz not null default now()
);

alter table public.partnership_inquiries enable row level security;
create policy "Public can submit partnership inquiries"
  on public.partnership_inquiries for insert with check (true);
create policy "Admins can manage partnership inquiries"
  on public.partnership_inquiries for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null check (status in ('unread', 'read', 'replied')) default 'unread',
  created_at timestamptz not null default now()
);

alter table public.contact_submissions enable row level security;
create policy "Public can submit contact messages"
  on public.contact_submissions for insert with check (true);
create policy "Admins can manage contact messages"
  on public.contact_submissions for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.newsletter_subscribers enable row level security;
create policy "Public can subscribe to newsletter"
  on public.newsletter_subscribers for insert with check (true);
create policy "Admins can manage newsletter subscribers"
  on public.newsletter_subscribers for all
  using (public.is_uycon_admin()) with check (public.is_uycon_admin());

-- ------------------------------------------------------------------------------
-- 9. Supabase Storage Buckets
-- ------------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('uycon-media', 'uycon-media', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('uycon-documents', 'uycon-documents', true)
on conflict (id) do nothing;

create policy "Public read access for uycon-media"
  on storage.objects for select
  using (bucket_id in ('uycon-media', 'uycon-documents'));

create policy "Admin write access for uycon-media and uycon-documents"
  on storage.objects for insert
  with check (bucket_id in ('uycon-media', 'uycon-documents') and public.is_uycon_admin());

create policy "Admin delete access for uycon-media and uycon-documents"
  on storage.objects for delete
  using (bucket_id in ('uycon-media', 'uycon-documents') and public.is_uycon_admin());
