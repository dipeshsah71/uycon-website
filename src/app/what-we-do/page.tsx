import type { Metadata } from "next";
import { WhatWeDoIndexClient } from "@/components/WhatWeDoIndexClient";
import { readPublicContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "What We Do",
  description:
    "Explore UYCON's four core focus areas: Education, Awareness, Health, and Environment initiatives across Nepal.",
};

export const dynamic = "force-dynamic";

export default async function WhatWeDoPage() {
  const content = await readPublicContent();
  return <WhatWeDoIndexClient content={content} />;
}
