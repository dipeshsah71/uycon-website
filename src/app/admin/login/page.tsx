import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth";
import { getStorageMode } from "@/lib/db";
import { AdminLoginClient } from "@/components/admin/AdminLoginClient";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const admin = await getCurrentAdmin();
  if (admin) {
    redirect("/admin");
  }
  return <AdminLoginClient storageMode={getStorageMode()} />;
}
