import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { storeUploadedFile } from "@/lib/storage";

export async function POST(request: NextRequest) {
  try {
    await requireAdmin(["super_admin", "editor"]);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "UNAUTHORIZED";
    return NextResponse.json(
      { error: msg },
      { status: msg === "FORBIDDEN" ? 403 : 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const kind = formData.get("kind") === "document" ? "document" : "image";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const uploaded = await storeUploadedFile(file, kind);
    return NextResponse.json({ ok: true, ...uploaded });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed" },
      { status: 400 }
    );
  }
}
