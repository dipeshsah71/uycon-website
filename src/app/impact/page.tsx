import type { Metadata } from "next";
import { ImpactDashboardClient } from "@/components/ImpactDashboardClient";
import { readPublicContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "Explore UYCON's verified impact overview, project outcomes, interactive Nepal geographic reach, success stories, and impact reports.",
};

export const dynamic = "force-dynamic";

export default async function ImpactPage() {
  const content = await readPublicContent();
  return <ImpactDashboardClient content={content} />;
}
