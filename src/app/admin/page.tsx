import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { getCurrentAdmin } from "@/lib/auth";
import { getStorageMode, readStore } from "@/lib/db";

export const metadata: Metadata = {
  title: "Admin CMS Dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const fullStore = await readStore();
  const { admin_users: _ignored, ...safeStore } = fullStore;
  void _ignored;

  return (
    <AdminDashboardClient
      admin={admin}
      storageMode={getStorageMode()}
      initialStore={safeStore}
    />
  );
}
