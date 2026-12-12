import type { Metadata } from "next";
import { TransparencyClient } from "@/components/TransparencyClient";
import { readPublicContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "Transparency & Accountability",
  description:
    "Download UYCON's annual financial audits, organizational reports, registration certificates, constitution, child protection, safeguarding, and governance policies.",
};

export const dynamic = "force-dynamic";

export default async function TransparencyPage() {
  const content = await readPublicContent();
  return <TransparencyClient documents={content.documents} />;
}
