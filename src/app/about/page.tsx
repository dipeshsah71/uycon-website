import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";
import { readPublicContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about United Youth Crew of Nepal (UYCON): history, vision, mission, core values, timeline, certificates, awards, and financial accountability.",
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const content = await readPublicContent();
  return <AboutClient content={content} />;
}
