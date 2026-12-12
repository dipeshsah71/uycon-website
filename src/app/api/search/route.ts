import { NextRequest, NextResponse } from "next/server";
import { readPublicContent } from "@/lib/db";

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") || "").trim().toLowerCase();
  if (!q) {
    return NextResponse.json({ results: [] });
  }

  const content = await readPublicContent();
  const results: Array<{
    type: string;
    title: string;
    titleNe: string;
    subtitle: string;
    href: string;
  }> = [];

  for (const fa of content.focus_areas) {
    if (
      fa.title.en.toLowerCase().includes(q) ||
      fa.title.ne.toLowerCase().includes(q) ||
      fa.short_description.en.toLowerCase().includes(q)
    ) {
      results.push({
        type: "Focus Area",
        title: fa.title.en,
        titleNe: fa.title.ne,
        subtitle: fa.short_description.en,
        href: `/what-we-do/${fa.slug}`,
      });
    }
  }

  for (const p of content.programs) {
    if (
      p.title.en.toLowerCase().includes(q) ||
      p.title.ne.toLowerCase().includes(q) ||
      p.summary.en.toLowerCase().includes(q) ||
      p.district.toLowerCase().includes(q)
    ) {
      results.push({
        type: "Program",
        title: p.title.en,
        titleNe: p.title.ne,
        subtitle: `${p.location} • ${p.category}`,
        href: `/programs/${p.slug}`,
      });
    }
  }

  for (const a of content.articles) {
    if (
      a.title.en.toLowerCase().includes(q) ||
      a.title.ne.toLowerCase().includes(q) ||
      a.excerpt.en.toLowerCase().includes(q)
    ) {
      results.push({
        type: a.kind === "news" ? "News" : "Blog",
        title: a.title.en,
        titleNe: a.title.ne,
        subtitle: a.excerpt.en,
        href: `/resources/${a.slug}`,
      });
    }
  }

  for (const d of content.documents) {
    if (
      d.title.en.toLowerCase().includes(q) ||
      d.title.ne.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q)
    ) {
      results.push({
        type: "Document",
        title: d.title.en,
        titleNe: d.title.ne,
        subtitle: `${d.fiscal_year} • ${d.file_size_label}`,
        href: "/transparency",
      });
    }
  }

  for (const f of content.faqs) {
    if (
      f.question.en.toLowerCase().includes(q) ||
      f.answer.en.toLowerCase().includes(q)
    ) {
      results.push({
        type: "FAQ",
        title: f.question.en,
        titleNe: f.question.ne,
        subtitle: f.answer.en,
        href: "/resources?tab=faqs",
      });
    }
  }

  return NextResponse.json({ results: results.slice(0, 15) });
}
