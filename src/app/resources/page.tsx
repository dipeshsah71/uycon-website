import { Suspense } from "react";
import type { Metadata } from "next";
import { ResourcesClient } from "@/components/ResourcesClient";
import { readPublicContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Blog articles, event glimpses, press coverage, official news, annual reports, FAQs, and download center of UYCON.",
};

export const dynamic = "force-dynamic";

export default async function ResourcesPage() {
  const content = await readPublicContent();
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm">Loading resources...</div>}>
      <ResourcesClient content={content} />
    </Suspense>
  );
}
