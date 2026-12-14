import { z } from "zod";

const honeypotField = z.string().max(0, "Spam check failed.").optional().default("");

export const volunteerSchema = z.object({
  full_name: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email address is required"),
  phone: z.string().trim().min(7, "Phone number is required").max(30),
  address: z.string().trim().min(2, "Address is required").max(200),
  district: z.string().trim().min(2, "District is required").max(80),
  skills: z.string().trim().min(2, "Skills are required").max(300),
  qualifications: z.string().trim().min(2, "Qualifications are required").max(300),
  interests: z.array(z.string()).min(1, "Select at least one area of interest"),
  preferred_location: z.string().trim().min(2, "Preferred location is required").max(120),
  availability: z.string().trim().min(2, "Availability is required").max(120),
  previous_experience: z.string().trim().max(1500).optional().default(""),
  consent_privacy: z.literal(true, {
    message: "You must accept the privacy notice.",
  }),
  website_hp: honeypotField,
});

export const membershipSchema = z.object({
  full_name: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email address is required"),
  phone: z.string().trim().min(7, "Phone number is required").max(30),
  address: z.string().trim().min(2, "Address is required").max(200),
  occupation: z.string().trim().min(2, "Occupation is required").max(120),
  education: z.string().trim().min(2, "Education is required").max(120),
  membership_type: z.enum(["general", "youth", "life"]),
  motivation: z.string().trim().min(10, "Please describe your motivation").max(2000),
  website_hp: honeypotField,
});

export const internshipSchema = z.object({
  full_name: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email address is required"),
  phone: z.string().trim().min(7, "Phone number is required").max(30),
  institution: z.string().trim().min(2, "Institution name is required").max(160),
  field_of_study: z.string().trim().min(2, "Field of study is required").max(160),
  semester_or_year: z.string().trim().min(1, "Current year/semester is required").max(80),
  area_of_interest: z.enum([
    "education",
    "awareness",
    "health",
    "environment",
    "communications",
    "operations",
  ]),
  availability: z.string().trim().min(2, "Availability is required").max(120),
  statement_of_purpose: z
    .string()
    .trim()
    .min(15, "Please provide a brief statement of purpose")
    .max(2000),
  website_hp: honeypotField,
});

export const partnershipSchema = z.object({
  organization_name: z.string().trim().min(2, "Organization name is required").max(160),
  organization_type: z.string().trim().min(2, "Organization type is required").max(100),
  contact_person: z.string().trim().min(2, "Contact person is required").max(120),
  email: z.string().trim().email("Valid email address is required"),
  phone: z.string().trim().min(7, "Phone number is required").max(30),
  country: z.string().trim().min(2, "Country is required").max(80),
  area_of_interest: z.string().trim().min(2, "Area of interest is required").max(120),
  proposed_collaboration: z
    .string()
    .trim()
    .min(5, "Proposed collaboration is required")
    .max(300),
  message: z.string().trim().min(10, "Message is required").max(3000),
  website_hp: honeypotField,
});

export const contactSchema = z.object({
  full_name: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email address is required"),
  subject: z.string().trim().min(3, "Subject is required").max(200),
  message: z.string().trim().min(10, "Message is required").max(3000),
  website_hp: honeypotField,
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Valid email address is required"),
  website_hp: honeypotField,
});

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(key: string, maxRequests = 15, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) return false;
  entry.count += 1;
  return true;
}
