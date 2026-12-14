import type { Metadata } from "next";
import { DonorsClient } from "@/components/DonorsClient";
import { readPublicContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "Our Donors",
  description:
    "Authorized individual, institutional, corporate, and in-kind donors supporting United Youth Crew of Nepal (UYCON).",
};

export const dynamic = "force-dynamic";

export default async function DonorsPage() {
  const content = await readPublicContent();
  return <DonorsClient items={content.partners_donors} />;
}
