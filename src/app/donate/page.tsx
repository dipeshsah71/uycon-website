import type { Metadata } from "next";
import { DonateClient } from "@/components/DonateClient";
import { readPublicContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "Donate & Support Us",
  description:
    "Support United Youth Crew of Nepal (UYCON) through transparent financial, institutional CSR, educational, or in-kind contributions.",
};

export const dynamic = "force-dynamic";

export default async function DonatePage() {
  const content = await readPublicContent();
  return <DonateClient settings={content.site_settings} />;
}
