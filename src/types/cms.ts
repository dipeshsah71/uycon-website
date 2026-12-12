export type Language = "en" | "ne";

export type FocusCategory = "education" | "awareness" | "health" | "environment";

export type AdminRole = "super_admin" | "editor" | "reviewer";

export interface BilingualText {
  en: string;
  ne: string;
}

export interface SiteSettings {
  org_name: BilingualText;
  tagline: BilingualText;
  hero_heading: BilingualText;
  hero_description: BilingualText;
  hero_image: string;
  hero_images?: string[];
  about_preview_title: BilingualText;
  about_preview_text: BilingualText;
  about_preview_image: string;
  overview_intro: BilingualText;
  overview_history: BilingualText;
  overview_background: BilingualText;
  overview_establishment: BilingualText;
  overview_purpose: BilingualText;
  vision: BilingualText;
  mission: BilingualText;
  registration_number: string;
  swc_affiliation: string;
  pan_number: string;
  registration_status_note: BilingualText;
  email: string;
  phone: string;
  office_address: BilingualText;
  whatsapp_number: string;
  google_maps_embed_url: string;
  google_maps_link: string;
  facebook_url: string;
  instagram_url: string;
  tiktok_url: string;
  youtube_url: string;
  donation_bank_name?: string;
  donation_bank_branch?: string;
  donation_account_number?: string;
  donation_account_holder?: string;
  donation_qr_image?: string;
  donation_bank_info: BilingualText;
  donation_note: BilingualText;
}

export interface ImpactStats {
  total_programs: number;
  communities_reached: number;
  volunteers_engaged: number;
  people_benefited: number;
  people_benefited_suffix?: string;
  partnerships_established: number;
  total_projects: number;
  is_verified: boolean;
  verification_note: BilingualText;
  updated_at: string;
}

export interface FocusAreaContent {
  slug: FocusCategory;
  title: BilingualText;
  short_description: BilingualText;
  introduction: BilingualText;
  objectives: BilingualText[];
  activities: BilingualText[];
  impact_summary: BilingualText;
  banner_image: string;
}

export interface ProgramItem {
  id: string;
  slug: string;
  title: BilingualText;
  category: FocusCategory;
  badge_label?: BilingualText;
  summary: BilingualText;
  description: BilingualText;
  outcomes: BilingualText;
  location: string;
  district: string;
  start_date: string;
  end_date: string;
  status: "ongoing" | "completed" | "upcoming";
  beneficiaries_count: number;
  is_verified: boolean;
  is_featured: boolean;
  is_placeholder: boolean;
  image_url: string;
  image_position?: string;
}

export interface MilestoneItem {
  id: string;
  year: string;
  title: BilingualText;
  description: BilingualText;
  category: string;
  date_label?: string;
  status?: string;
  is_placeholder: boolean;
  sort_order: number;
}

export interface AwardItem {
  id: string;
  title: BilingualText;
  issuer: string;
  year: string;
  description: BilingualText;
  image_url: string;
  is_placeholder: boolean;
}

export type TeamCategory = "founder" | "executive" | "advisory" | "coordinator" | "volunteer";

export interface TeamMember {
  id: string;
  name: string;
  position: BilingualText;
  category: TeamCategory;
  categories?: TeamCategory[];
  bio: BilingualText;
  photo_url: string;
  linkedin_url?: string;
  email?: string;
  sort_order: number;
  is_active: boolean;
  is_placeholder: boolean;
}

export interface MapLocation {
  id: string;
  district: string;
  municipality: string;
  province: string;
  latitude: number;
  longitude: number;
  category: FocusCategory;
  categories?: FocusCategory[];
  title: BilingualText;
  description: BilingualText;
  programs_count: number;
  beneficiaries_count: number | null;
  beneficiaries_suffix?: string;
  is_verified: boolean;
  photo_url: string;
  project_names: string;
}

export interface PartnerDonor {
  id: string;
  name: string;
  kind: "partner" | "donor";
  category:
    | "ingo"
    | "ngo"
    | "corporate"
    | "government"
    | "institutional"
    | "individual"
    | "sponsor"
    | "in_kind";
  logo_url: string;
  website_url?: string;
  associated_projects: string;
  thank_you_message: BilingualText;
  is_authorized: boolean;
  is_placeholder: boolean;
}

export interface GalleryItem {
  id: string;
  title: BilingualText;
  media_type: "image" | "video";
  media_url: string;
  thumbnail_url?: string;
  category: FocusCategory | "general";
  event_date: string;
  location: string;
  description: BilingualText;
  is_featured: boolean;
}

export interface ArticleItem {
  id: string;
  slug: string;
  kind: "news" | "blog";
  title: BilingualText;
  excerpt: BilingualText;
  content: BilingualText;
  cover_image: string;
  author_name: string;
  category: string;
  published_at: string;
  is_published: boolean;
  is_placeholder: boolean;
}

export interface PressCoverageItem {
  id: string;
  title: BilingualText;
  outlet_name: string;
  published_date: string;
  source_url: string;
  summary: BilingualText;
  is_placeholder: boolean;
}

export type DocumentCategory =
  | "audit_report"
  | "annual_report"
  | "project_report"
  | "financial_statement"
  | "certificate"
  | "constitution"
  | "child_protection"
  | "safeguarding"
  | "privacy_policy"
  | "code_of_conduct"
  | "other_policy"
  | "partnership_profile"
  | "proposal"
  | "concept_note"
  | "brochure";

export interface OfficialDocument {
  id: string;
  title: BilingualText;
  category: DocumentCategory;
  fiscal_year: string;
  publication_date: string;
  description: BilingualText;
  file_url: string;
  file_size_label: string;
  preview_image?: string;
  is_published: boolean;
  is_placeholder: boolean;
}

export interface FaqItem {
  id: string;
  category: string;
  question: BilingualText;
  answer: BilingualText;
  sort_order: number;
}

export type StoryCategory =
  | "education"
  | "community_care"
  | "health"
  | "environment"
  | "youth_leadership"
  | "awareness";

export interface SuccessStory {
  id: string;
  title: BilingualText;
  person_name: string;
  role_label: BilingualText;
  category: StoryCategory;
  summary?: BilingualText;
  story: BilingualText;
  program_date?: string;
  location?: string;
  activities?: string[];
  beneficiaries_count?: number;
  impact_metric?: BilingualText;
  is_verified?: boolean;
  photo_url: string;
  consent_obtained: boolean;
  is_placeholder: boolean;
  is_published: boolean;
}

export type TestimonialVerificationStatus = "pending" | "verified" | "rejected";

export interface TestimonialItem {
  id: string;
  author_name: string;
  designation?: string;
  affiliation: string;
  category: string;
  quote: BilingualText;
  photo_url: string;
  photo_consent?: boolean;
  consent_obtained: boolean;
  verification_status?: TestimonialVerificationStatus;
  is_placeholder: boolean;
  is_published: boolean;
}

export interface VolunteerApplication {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  address: string;
  district: string;
  skills: string;
  qualifications: string;
  interests: string[];
  preferred_location: string;
  availability: string;
  previous_experience: string;
  skill_category: string;
  assigned_program: string;
  status: "pending" | "approved" | "rejected" | "shortlisted";
  admin_notes: string;
  consent_privacy: boolean;
  created_at: string;
}

export interface MembershipApplication {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  address: string;
  occupation: string;
  education: string;
  membership_type: "general" | "youth" | "life";
  motivation: string;
  status: "pending" | "approved" | "rejected";
  admin_notes: string;
  created_at: string;
}

export interface InternshipApplication {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  institution: string;
  field_of_study: string;
  semester_or_year: string;
  area_of_interest: FocusCategory | "communications" | "operations";
  availability: string;
  statement_of_purpose: string;
  status: "pending" | "approved" | "rejected";
  admin_notes: string;
  created_at: string;
}

export interface PartnershipInquiry {
  id: string;
  organization_name: string;
  organization_type: string;
  contact_person: string;
  email: string;
  phone: string;
  country: string;
  area_of_interest: string;
  proposed_collaboration: string;
  message: string;
  status: "pending" | "reviewing" | "partnered" | "archived";
  admin_notes: string;
  created_at: string;
}

export interface ContactSubmission {
  id: string;
  full_name: string;
  email: string;
  subject: string;
  message: string;
  status: "unread" | "read" | "replied";
  created_at: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  created_at: string;
  is_active: boolean;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  password_hash: string;
  created_at: string;
}

export interface UyconStore {
  site_settings: SiteSettings;
  impact_stats: ImpactStats;
  focus_areas: FocusAreaContent[];
  programs: ProgramItem[];
  milestones: MilestoneItem[];
  awards: AwardItem[];
  team_members: TeamMember[];
  map_locations: MapLocation[];
  partners_donors: PartnerDonor[];
  gallery_items: GalleryItem[];
  articles: ArticleItem[];
  press_coverage: PressCoverageItem[];
  documents: OfficialDocument[];
  faqs: FaqItem[];
  success_stories: SuccessStory[];
  testimonials: TestimonialItem[];
  volunteer_applications: VolunteerApplication[];
  membership_applications: MembershipApplication[];
  internship_applications: InternshipApplication[];
  partnership_inquiries: PartnershipInquiry[];
  contact_submissions: ContactSubmission[];
  newsletter_subscribers: NewsletterSubscriber[];
  admin_users: AdminUser[];
}
