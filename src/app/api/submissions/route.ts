import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { mutateStore } from "@/lib/db";
import { createSupabaseAdminClient, isSupabaseConfigured } from "@/lib/supabase/server";
import {
  checkRateLimit,
  contactSchema,
  internshipSchema,
  membershipSchema,
  newsletterSchema,
  partnershipSchema,
  volunteerSchema,
} from "@/lib/validation";

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkRateLimit(`submit:${ip}`, 20, 60_000)) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  let body: { type?: string; data?: Record<string, unknown> };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const type = body.type;
  const payload = body.data || {};
  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  const supabase = isSupabaseConfigured() ? createSupabaseAdminClient() : null;

  try {
    switch (type) {
      case "volunteer": {
        const parsed = volunteerSchema.parse(payload);
        const record = {
          id,
          full_name: parsed.full_name,
          email: parsed.email,
          phone: parsed.phone,
          address: parsed.address,
          district: parsed.district,
          skills: parsed.skills,
          qualifications: parsed.qualifications,
          interests: parsed.interests,
          preferred_location: parsed.preferred_location,
          availability: parsed.availability,
          previous_experience: parsed.previous_experience,
          skill_category: parsed.interests[0] || "General",
          assigned_program: "",
          status: "pending" as const,
          admin_notes: "",
          consent_privacy: parsed.consent_privacy,
          created_at: now,
        };
        if (supabase) {
          const { error } = await supabase
            .from("volunteer_applications")
            .insert(record);
          if (error) throw new Error(error.message);
        } else {
          await mutateStore((store) => {
            store.volunteer_applications.unshift(record);
          });
        }
        return NextResponse.json({ ok: true, id, message: "Volunteer application received." });
      }

      case "membership": {
        const parsed = membershipSchema.parse(payload);
        const record = {
          id,
          full_name: parsed.full_name,
          email: parsed.email,
          phone: parsed.phone,
          address: parsed.address,
          occupation: parsed.occupation,
          education: parsed.education,
          membership_type: parsed.membership_type,
          motivation: parsed.motivation,
          status: "pending" as const,
          admin_notes: "",
          created_at: now,
        };
        if (supabase) {
          const { error } = await supabase
            .from("membership_applications")
            .insert(record);
          if (error) throw new Error(error.message);
        } else {
          await mutateStore((store) => {
            store.membership_applications.unshift(record);
          });
        }
        return NextResponse.json({ ok: true, id, message: "Membership application submitted." });
      }

      case "internship": {
        const parsed = internshipSchema.parse(payload);
        const record = {
          id,
          full_name: parsed.full_name,
          email: parsed.email,
          phone: parsed.phone,
          institution: parsed.institution,
          field_of_study: parsed.field_of_study,
          semester_or_year: parsed.semester_or_year,
          area_of_interest: parsed.area_of_interest,
          availability: parsed.availability,
          statement_of_purpose: parsed.statement_of_purpose,
          status: "pending" as const,
          admin_notes: "",
          created_at: now,
        };
        if (supabase) {
          const { error } = await supabase
            .from("internship_applications")
            .insert(record);
          if (error) throw new Error(error.message);
        } else {
          await mutateStore((store) => {
            store.internship_applications.unshift(record);
          });
        }
        return NextResponse.json({ ok: true, id, message: "Internship application submitted." });
      }

      case "partnership": {
        const parsed = partnershipSchema.parse(payload);
        const record = {
          id,
          organization_name: parsed.organization_name,
          organization_type: parsed.organization_type,
          contact_person: parsed.contact_person,
          email: parsed.email,
          phone: parsed.phone,
          country: parsed.country,
          area_of_interest: parsed.area_of_interest,
          proposed_collaboration: parsed.proposed_collaboration,
          message: parsed.message,
          status: "pending" as const,
          admin_notes: "",
          created_at: now,
        };
        if (supabase) {
          const { error } = await supabase
            .from("partnership_inquiries")
            .insert(record);
          if (error) throw new Error(error.message);
        } else {
          await mutateStore((store) => {
            store.partnership_inquiries.unshift(record);
          });
        }
        return NextResponse.json({ ok: true, id, message: "Partnership inquiry submitted." });
      }

      case "contact": {
        const parsed = contactSchema.parse(payload);
        const record = {
          id,
          full_name: parsed.full_name,
          email: parsed.email,
          subject: parsed.subject,
          message: parsed.message,
          status: "unread" as const,
          created_at: now,
        };
        if (supabase) {
          const { error } = await supabase
            .from("contact_submissions")
            .insert(record);
          if (error) throw new Error(error.message);
        } else {
          await mutateStore((store) => {
            store.contact_submissions.unshift(record);
          });
        }
        return NextResponse.json({ ok: true, id, message: "Contact message sent." });
      }

      case "newsletter": {
        const parsed = newsletterSchema.parse(payload);
        const normalizedEmail = parsed.email.toLowerCase();
        if (supabase) {
          const { error } = await supabase
            .from("newsletter_subscribers")
            .upsert({ id, email: normalizedEmail, is_active: true, created_at: now }, { onConflict: "email" });
          if (error) throw new Error(error.message);
        } else {
          await mutateStore((store) => {
            const existing = store.newsletter_subscribers.find(
              (s) => s.email.toLowerCase() === normalizedEmail
            );
            if (!existing) {
              store.newsletter_subscribers.unshift({
                id,
                email: normalizedEmail,
                is_active: true,
                created_at: now,
              });
            }
          });
        }
        return NextResponse.json({ ok: true, message: "Subscribed to UYCON updates." });
      }

      default:
        return NextResponse.json({ error: "Unsupported submission type" }, { status: 400 });
    }
  } catch (err) {
    if (err && typeof err === "object" && "issues" in err) {
      const zodErr = err as { issues: Array<{ message: string; path: string[] }> };
      return NextResponse.json(
        {
          error: zodErr.issues[0]?.message || "Validation failed",
          issues: zodErr.issues,
        },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save submission" },
      { status: 500 }
    );
  }
}
