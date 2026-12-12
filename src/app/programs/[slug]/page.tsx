import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgramDetailClient } from "@/components/ProgramDetailClient";
import { readPublicContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const content = await readPublicContent();
  const program = content.programs.find((p) => p.slug === slug);
  if (!program) return { title: "Program" };
  return { title: program.title.en, description: program.summary.en };
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = await readPublicContent();
  const program = content.programs.find((p) => p.slug === slug);
  if (!program) notFound();
  return <ProgramDetailClient program={program} />;
}
