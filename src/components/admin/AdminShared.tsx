"use client";

import React, { useState } from "react";
import { Upload } from "lucide-react";

export function FileUploadButton({
  kind,
  label,
  onUploaded,
}: {
  kind: "image" | "document";
  label?: string;
  onUploaded: (result: { url: string; sizeLabel: string }) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("kind", kind);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      onUploaded({ url: data.url, sizeLabel: data.sizeLabel });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload error");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="inline-flex flex-col gap-1">
      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#1ABBCD] hover:bg-slate-50">
        <Upload className="h-3.5 w-3.5 text-[#159EAC]" />
        <span>
          {uploading
            ? "Uploading..."
            : label || (kind === "document" ? "Upload PDF" : "Upload Image")}
        </span>
        <input
          type="file"
          accept={
            kind === "document"
              ? "application/pdf"
              : "image/jpeg,image/png,image/webp"
          }
          onChange={handleFileChange}
          className="hidden"
        />
      </label>
      {error && <span className="text-[11px] text-red-600">{error}</span>}
    </div>
  );
}
