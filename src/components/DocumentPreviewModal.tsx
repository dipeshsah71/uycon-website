"use client";

import { Download, X } from "lucide-react";
import { pickText } from "@/lib/i18n";
import type { Language, OfficialDocument } from "@/types/cms";

interface DocumentPreviewModalProps {
  doc: OfficialDocument | null;
  lang: Language;
  onClose: () => void;
}

/** Modal lightbox displaying a full-resolution scanned certificate or legal document with PDF download. */
export function DocumentPreviewModal({
  doc,
  lang,
  onClose,
}: DocumentPreviewModalProps) {
  if (!doc?.preview_image) return null;

  const title = pickText(doc.title, lang);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
          <div>
            <h3 className="font-display text-base font-bold text-[#159EAC]">
              {title}
            </h3>
            <p className="text-xs text-slate-500">
              {doc.fiscal_year} • {doc.publication_date}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={doc.file_url}
              download
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1ABBCD] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#149AA9]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{lang === "ne" ? "PDF डाउनलोड" : "Download PDF"}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
              aria-label="Close document preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="overflow-auto bg-slate-100 p-4">
          <img
            src={doc.preview_image}
            alt={title}
            className="mx-auto max-h-[72vh] w-auto rounded-lg object-contain shadow-sm"
          />
        </div>
      </div>
    </div>
  );
}
