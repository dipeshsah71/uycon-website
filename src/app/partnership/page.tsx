import type { Metadata } from "next";
import { PartnershipClient } from "@/components/PartnershipClient";
import { readPublicContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "Partnership",
  description:
    "Partner with United Youth Crew of Nepal (UYCON): NGOs, INGOs, CSR partners, government institutions, schools, and donors.",
};

export const dynamic = "force-dynamic";

export default async function PartnershipPage() {
  const content = await readPublicContent();
  return <PartnershipClient content={content} />;
}
