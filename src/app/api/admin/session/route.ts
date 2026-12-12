import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getStorageMode } from "@/lib/db";

export async function GET() {
  const admin = await getCurrentAdmin();
  return NextResponse.json({
    authenticated: Boolean(admin),
    admin,
    storageMode: getStorageMode(),
  });
}
