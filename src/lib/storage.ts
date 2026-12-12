import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import {
  createSupabaseAdminClient,
  isSupabaseConfigured,
} from "./supabase/server";

const ALLOWED_IMAGE_TYPES = new Map<string, string>([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

const ALLOWED_DOC_TYPES = new Map<string, string>([
  ["application/pdf", "pdf"],
]);

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export async function storeUploadedFile(
  file: File,
  kind: "image" | "document"
): Promise<{ url: string; sizeLabel: string }> {
  if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
    throw new Error("File must be between 1 byte and 10 MB.");
  }

  const allowedMap = kind === "document" ? ALLOWED_DOC_TYPES : ALLOWED_IMAGE_TYPES;
  const ext = allowedMap.get(file.type);
  if (!ext) {
    throw new Error(
      kind === "document"
        ? "Only PDF documents are accepted."
        : "Only JPG, PNG, and WebP images are accepted."
    );
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const fileName = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const sizeKb = Math.max(1, Math.round(file.size / 1024));
  const sizeLabel =
    sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;

  if (isSupabaseConfigured()) {
    const admin = createSupabaseAdminClient();
    if (admin) {
      const bucket = kind === "document" ? "uycon-documents" : "uycon-media";
      const { error } = await admin.storage
        .from(bucket)
        .upload(fileName, bytes, {
          contentType: file.type,
          upsert: false,
        });
      if (!error) {
        const { data } = admin.storage.from(bucket).getPublicUrl(fileName);
        return { url: data.publicUrl, sizeLabel };
      }
    }
  }

  const subDir = kind === "document" ? "documents" : "images";
  const targetDir = path.join(process.cwd(), "public", "uploads", subDir);
  try {
    await fs.mkdir(targetDir, { recursive: true });
    await fs.writeFile(path.join(targetDir, fileName), bytes);
  } catch {
    throw new Error(
      "Local file uploads are unavailable on read-only serverless hosting. Configure Supabase Storage environment variables."
    );
  }

  return {
    url: `/uploads/${subDir}/${fileName}`,
    sizeLabel,
  };
}
