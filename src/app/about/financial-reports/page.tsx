import type { Metadata } from "next";
import { FinancialReportsClient } from "@/components/FinancialReportsClient";
import { readPublicContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "Financial Audit Reports",
  description:
    "Download official annual financial audit reports, approved financial summaries, and transparency statements of United Youth Crew of Nepal (UYCON).",
};

export const dynamic = "force-dynamic";

export default async function FinancialReportsPage() {
  const content = await readPublicContent();
  return <FinancialReportsClient documents={content.documents} />;
}
