"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageProvider";
import { WhatsappIcon } from "./SocialIcons";

export function FloatingWhatsAppButton({
  whatsappNumber,
}: {
  whatsappNumber: string;
}) {
  const pathname = usePathname();
  const { lang } = useLanguage();

  if (pathname.startsWith("/admin")) return null;

  const digits = (whatsappNumber || "+9779762949392").replace(/[^\d]/g, "");
  if (!digits) return null;

  const message = encodeURIComponent(
    lang === "ne"
      ? "नमस्ते UYCON, म संस्थासँग सम्पर्क गर्न चाहन्छु।"
      : "Hello UYCON, I would like to connect with United Youth Crew of Nepal."
  );

  return (
    <a
      href={`https://wa.me/${digits}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label={
        lang === "ne" ? "WhatsApp मा तुरुन्त सम्पर्क गर्नुहोस्" : "Chat instantly on WhatsApp"
      }
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-xl transition-all hover:scale-105 hover:bg-[#1EB956] focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
    >
      <WhatsappIcon className="h-6 w-6 shrink-0" />
      <span className="hidden text-xs font-bold tracking-wide sm:inline">
        {lang === "ne" ? "WhatsApp सम्पर्क" : "WhatsApp Us"}
      </span>
    </a>
  );
}
