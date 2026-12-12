import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";
import { readPublicContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact United Youth Crew of Nepal (UYCON) via email, phone, office location, or online contact form.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const content = await readPublicContent();
  return <ContactClient settings={content.site_settings} />;
}
