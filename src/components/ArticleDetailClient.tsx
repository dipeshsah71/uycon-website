"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { pickText } from "@/lib/i18n";
import type { ArticleItem } from "@/types/cms";
import { useLanguage } from "./LanguageProvider";
import { PageHeader } from "./PageHeader";
import { PlaceholderBadge } from "./PlaceholderBadge";

export function ArticleDetailClient({ article }: { article: ArticleItem }) {
  const { lang } = useLanguage();

  return (
    <div className="bg-white">
      <PageHeader
        badge={article.kind === "news" ? "Newsroom" : "Editorial Blog"}
        title={pickText(article.title, lang)}
        subtitle={pickText(article.excerpt, lang)}
        breadcrumbLabel={article.category}
      />

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-6">
        <Link
          href={`/resources?tab=${article.kind}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1ABBCD] hover:text-[#159EAC]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === "ne" ? "स्रोतहरूमा फर्कनुहोस्" : "Back to Resources"}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5" />
            {article.author_name}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {article.published_at}
          </span>
          {article.is_placeholder && <PlaceholderBadge />}
        </div>

        <img
          src={article.cover_image || "/images/about-uycon.jpg"}
          alt={pickText(article.title, lang)}
          className="h-80 w-full rounded-2xl object-cover border border-slate-200"
        />

        <div className="prose max-w-none text-base leading-relaxed text-slate-700 whitespace-pre-line">
          {pickText(article.content, lang)}
        </div>
      </article>
    </div>
  );
}
