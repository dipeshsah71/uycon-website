import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetailClient } from "@/components/ArticleDetailClient";
import { readPublicContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const content = await readPublicContent();
  const article = content.articles.find((a) => a.slug === slug);
  if (!article) return { title: "Article" };
  return { title: article.title.en, description: article.excerpt.en };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = await readPublicContent();
  const article = content.articles.find((a) => a.slug === slug);
  if (!article) notFound();
  return <ArticleDetailClient article={article} />;
}
