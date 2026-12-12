"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building,
  Check,
  CheckCircle2,
  Copy,
  Download,
  HeartHandshake,
  QrCode,
  ShieldCheck,
} from "lucide-react";
import { pickText } from "@/lib/i18n";
import { generateQrMatrix, generateQrSvg } from "@/lib/qr";
import type { SiteSettings } from "@/types/cms";
import { useLanguage } from "./LanguageProvider";
import { PageHeader } from "./PageHeader";

export function DonateClient({ settings }: { settings: SiteSettings }) {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  const bankName = settings.donation_bank_name || "Agriculture Development Bank";
  const branchName = settings.donation_bank_branch || "Laukhi Branch";
  const accountHolder =
    settings.donation_account_holder || "United Youth Crew of Nepal";
  const accountNumber = settings.donation_account_number || "0602902546365012";

  const qrPayload = useMemo(
    () =>
      [
        `Bank: ${bankName}`,
        `Branch: ${branchName}`,
        `Account Holder: ${accountHolder}`,
        `Account Number: ${accountNumber}`,
      ].join("\n"),
    [bankName, branchName, accountHolder, accountNumber]
  );

  const qrMatrix = useMemo(() => generateQrMatrix(qrPayload), [qrPayload]);
  const hasCustomQrImage =
    Boolean(settings.donation_qr_image) &&
    settings.donation_qr_image !== "/images/uycon-bank-qr.svg";

  async function handleCopyAccount() {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored if blocked by browser permissions
    }
  }

  function handleDownloadQr() {
    const svg = generateQrSvg(qrPayload);
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "uycon-bank-qr.svg";
    a.click();
    URL.revokeObjectURL(url);
  }

  const qrSize = qrMatrix.length;
  const quietZone = 4;
  const totalViewBox = qrSize + quietZone * 2;
  const qrPath = useMemo(() => {
    const segments: string[] = [];
    for (let r = 0; r < qrSize; r++) {
      for (let c = 0; c < qrSize; c++) {
        if (qrMatrix[r][c]) {
          segments.push(`M${c + quietZone},${r + quietZone}h1v1h-1z`);
        }
      }
    }
    return segments.join("");
  }, [qrMatrix, qrSize]);

  return (
    <div className="bg-white">
      <PageHeader
        badge={lang === "ne" ? "सहयोग तथा समर्थन" : "Support Our Mission"}
        title={lang === "ne" ? "UYCON लाई सहयोग गर्नुहोस्" : "Donate & Support UYCON"}
        subtitle={
          lang === "ne"
            ? "पारदर्शी, लेखापरीक्षित र समुदाय-केन्द्रित कार्यक्रमहरूका लागि आर्थिक, प्राविधिक वा सामग्री सहयोग।"
            : "Every contribution is governed by UYCON's financial accountability framework and audited annual reporting."
        }
      />

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 space-y-10">
        <div className="rounded-2xl border border-[#1ABBCD]/30 bg-gradient-to-br from-[#F0FDFF] to-white p-6 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <h2 className="font-display text-xl font-bold text-[#1ABBCD] flex items-center gap-2">
              <Building className="h-5 w-5 text-[#159EAC]" />
              <span>
                {lang === "ne"
                  ? "आधिकारिक बैंक खाता विवरण"
                  : "Official NGO Bank & Transfer Details"}
              </span>
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>
                {lang === "ne"
                  ? "प्रमाणित आधिकारिक खाता"
                  : "Verified Official Account"}
              </span>
            </span>
          </div>

          <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7 space-y-4">
              <dl className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-3.5 sm:col-span-2">
                  <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {lang === "ne" ? "खातावालाको नाम" : "Account Holder Name"}
                  </dt>
                  <dd className="mt-1 font-display text-base font-bold text-slate-900">
                    {accountHolder}
                  </dd>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {lang === "ne" ? "बैंकको नाम" : "Bank Name"}
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-slate-900">
                    {bankName}
                  </dd>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {lang === "ne" ? "शाखा" : "Branch"}
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-slate-900">
                    {branchName}
                  </dd>
                </div>

                <div className="rounded-xl border border-[#1ABBCD]/40 bg-white p-3.5 sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      {lang === "ne" ? "खाता नम्बर" : "Account Number"}
                    </dt>
                    <dd className="mt-1 font-mono text-lg font-extrabold tracking-wider text-[#159EAC]">
                      {accountNumber}
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAccount}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-[#1ABBCD] hover:text-white hover:border-[#1ABBCD] transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>{lang === "ne" ? "कपी भयो" : "Copied"}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{lang === "ne" ? "नम्बर कपी गर्नुहोस्" : "Copy Number"}</span>
                      </>
                    )}
                  </button>
                </div>
              </dl>

              {settings.donation_bank_info && (
                <p className="text-xs leading-relaxed text-slate-600">
                  {pickText(settings.donation_bank_info, lang)}
                </p>
              )}
            </div>

            <div className="md:col-span-5 flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-2xs">
              <div className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#159EAC]">
                <QrCode className="h-4 w-4" />
                <span>
                  {hasCustomQrImage
                    ? lang === "ne"
                      ? "आधिकारिक बैंक / भुक्तानी QR"
                      : "Official Bank Payment QR"
                    : lang === "ne"
                    ? "खाता विवरण QR (फोन क्यामेरा)"
                    : "Account Details QR (Camera)"}
                </span>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3">
                {hasCustomQrImage ? (
                  <img
                    src={settings.donation_qr_image}
                    alt="UYCON Bank Transfer QR Code"
                    className="h-48 w-48 object-contain"
                  />
                ) : (
                  <svg
                    viewBox={`0 0 ${totalViewBox} ${totalViewBox}`}
                    shapeRendering="crispEdges"
                    className="h-48 w-48"
                    role="img"
                    aria-label="UYCON Bank Account QR Code"
                  >
                    <rect width={totalViewBox} height={totalViewBox} fill="#ffffff" />
                    <path d={qrPath} fill="#000000" />
                  </svg>
                )}
              </div>

              <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
                {hasCustomQrImage
                  ? lang === "ne"
                    ? "मोबाइल बैंकिङ वा वालेट एपबाट स्क्यान गरी सिधै सहयोग पठाउनुहोस्।"
                    : "Scan using your mobile banking or digital wallet app to transfer directly."
                  : lang === "ne"
                  ? "फोन क्यामेराबाट खाता विवरण पढ्न स्क्यान गर्नुहोस्। मोबाइल बैंकिङ (Fonepay/NepalPay) का लागि माथिको खाता नम्बर प्रयोग गर्नुहोस् वा Admin CMS बाट बैंकको आधिकारिक QR अपलोड गर्नुहोस्।"
                  : "Scan with your phone camera to view account details. Banking apps (Fonepay / NepalPay / ADBL Smart) require transferring via the Account Number above or uploading your bank-issued merchant QR in Admin CMS."}
              </p>

              {!hasCustomQrImage && (
                <button
                  type="button"
                  onClick={handleDownloadQr}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <Download className="h-3.5 w-3.5 text-[#159EAC]" />
                  <span>{lang === "ne" ? "QR डाउनलोड गर्नुहोस्" : "Download QR"}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3">
            <ShieldCheck className="h-6 w-6 text-[#159EAC]" />
            <h3 className="font-display text-lg font-bold text-[#1ABBCD]">
              {lang === "ne" ? "वित्तीय पारदर्शिता ग्यारेन्टी" : "Accountability Guarantee"}
            </h3>
            <p className="text-sm text-slate-600">
              {pickText(settings.donation_note, lang)}
            </p>
            <Link
              href="/about/financial-reports"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#159EAC]"
            >
              <span>View Audit Reports</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#1ABBCD] p-6 text-white space-y-3">
            <HeartHandshake className="h-6 w-6 text-amber-300" />
            <h3 className="font-display text-lg font-bold">
              {lang === "ne"
                ? "संस्थागत, CSR वा सामग्री सहयोग"
                : "Institutional Grants, CSR & In-Kind Support"}
            </h3>
            <p className="text-sm text-slate-100">
              {lang === "ne"
                ? "पुस्तक, स्वास्थ्य सामग्री, बिरुवा वा परियोजना अनुदानका लागि साझेदारी फारम भर्नुहोस्।"
                : "Interested in sponsoring a school kit drive, health camp, or environmental initiative? Connect directly with our Partnerships desk."}
            </p>
            <Link
              href="/partnership"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#159EAC] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F8591]"
            >
              <span>Submit Partnership / Sponsor Inquiry</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
