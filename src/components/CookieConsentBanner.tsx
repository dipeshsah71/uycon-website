"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { ShieldAlert, X } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

function subscribeCookieNotice(callback: () => void) {
  window.addEventListener("uycon-cookie-ack", callback);
  return () => window.removeEventListener("uycon-cookie-ack", callback);
}

function getCookieNoticeSnapshot(): boolean {
  try {
    return !localStorage.getItem("uycon_cookie_notice_ack");
  } catch {
    return false;
  }
}

export function CookieConsentBanner() {
  const { lang } = useLanguage();
  const visible = useSyncExternalStore(
    subscribeCookieNotice,
    getCookieNoticeSnapshot,
    () => false
  );

  if (!visible) return null;

  function acknowledge() {
    try {
      localStorage.setItem("uycon_cookie_notice_ack", "1");
      window.dispatchEvent(new Event("uycon-cookie-ack"));
    } catch {
      // ignore
    }
  }

  return (
    <div className="fixed bottom-5 left-5 z-40 max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
      <div className="flex items-start gap-3">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#1ABBCD]" />
        <div className="text-xs text-slate-600 leading-relaxed">
          <p className="font-semibold text-[#1ABBCD]">
            {lang === "ne" ? "गोपनीयता र कुकी सूचना" : "Privacy & Essential Cookies"}
          </p>
          <p className="mt-1">
            {lang === "ne"
              ? "यो वेबसाइटले भाषा प्राथमिकता र सुरक्षित सत्रका लागि मात्र आवश्यक कुकीहरू प्रयोग गर्दछ।"
              : "UYCON uses strictly necessary cookies for language preference and secure admin authentication."}{" "}
            <Link href="/legal/privacy" className="font-semibold text-[#159EAC] underline">
              {lang === "ne" ? "गोपनीयता नीति" : "Privacy Policy"}
            </Link>
          </p>
          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="button"
              onClick={acknowledge}
              className="rounded-lg bg-[#1ABBCD] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#149AA9]"
            >
              {lang === "ne" ? "स्वीकार गर्नुहोस्" : "Acknowledge"}
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={acknowledge}
          aria-label="Close notice"
          className="text-slate-400 hover:text-slate-600"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
