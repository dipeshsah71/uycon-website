"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Lock, ShieldCheck } from "lucide-react";
import { UyconLogo } from "@/components/UyconLogo";

export function AdminLoginClient({
  storageMode,
}: {
  storageMode: "supabase" | "local";
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[80vh] bg-slate-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#1ABBCD]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Website</span>
          </Link>
          <span className="rounded-full bg-[#1ABBCD]/8 px-2.5 py-0.5 text-[11px] font-semibold text-[#1ABBCD]">
            {storageMode === "supabase" ? "Supabase Auth" : "Local CMS Mode"}
          </span>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <UyconLogo className="h-11 w-11" />
          <div>
            <h1 className="font-display text-xl font-bold text-[#1ABBCD]">
              UYCON Admin CMS
            </h1>
            <p className="text-xs text-slate-500">
              Authorized Organizational Management Portal
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Administrator Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@uycon.org.np"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1ABBCD] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1ABBCD] focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1ABBCD] px-5 py-3 text-sm font-semibold text-white hover:bg-[#149AA9] disabled:opacity-60"
          >
            <Lock className="h-4 w-4" />
            <span>{loading ? "Signing in..." : "Sign In to Admin CMS"}</span>
          </button>
        </form>

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 space-y-1.5">
          <div className="flex items-center gap-1.5 font-semibold text-[#1ABBCD]">
            <ShieldCheck className="h-4 w-4 text-[#159EAC]" />
            <span>Security & Setup Notice</span>
          </div>
          {storageMode === "local" ? (
            <p>
              Running in local datastore mode (no Supabase env vars detected). Default bootstrap login: <code className="font-mono text-[#1ABBCD]">admin@uycon.org.np</code> / <code className="font-mono text-[#1ABBCD]">ChangeMeUYCON2026!</code> (override via <code className="font-mono">.env.local</code>).
            </p>
          ) : (
            <p>
              Connected to Supabase Auth. Only users listed in <code className="font-mono">public.admin_profiles</code> may access this dashboard.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
