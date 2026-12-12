import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FocusAreaClient } from "@/components/FocusAreaClient";
import { readPublicContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const content = await readPublicContent();
  const area = content.focus_areas.find((a) => a.slug === slug);
  if (!area) return { title: "Focus Area" };
  return {
    title: area.title.en,
    description: area.short_description.en,
  };
}

export default async function FocusAreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = await readPublicContent();
  const area = content.focus_areas.find((a) => a.slug === slug);
  if (!area) notFound();

  const programs = content.programs.filter((p) => p.category === area.slug);
  const gallery = content.gallery_items.filter((g) => g.category === area.slug);
  const documents = content.documents.filter((d) =>
    ["project_report", "annual_report", "concept_note"].includes(d.category)
  );

  return (
    <FocusAreaClient
      area={area}
      programs={programs}
      gallery={gallery}
      documents={documents}
    />
  );
}
