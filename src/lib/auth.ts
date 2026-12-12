import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { readStore } from "./db";
import { createSupabaseServerClient, isSupabaseConfigured } from "./supabase/server";
import type { AdminRole } from "@/types/cms";

export const ADMIN_COOKIE_NAME = "uycon_admin_session";

export interface AdminSession {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  authMode: "supabase" | "local";
}

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    "uycon-local-dev-session-secret-change-in-production-2026"
  );
}

export function signSessionToken(payload: Omit<AdminSession, "authMode">): string {
  const data = Buffer.from(
    JSON.stringify({
      ...payload,
      exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
    })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(data)
    .digest("base64url");
  return `${data}.${sig}`;
}

export function verifySessionToken(
  token: string
): Omit<AdminSession, "authMode"> | null {
  try {
    const [data, sig] = token.split(".");
    if (!data || !sig) return null;
    const expectedSig = crypto
      .createHmac("sha256", getSessionSecret())
      .update(data)
      .digest("base64url");
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) {
      return null;
    }
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf-8"));
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return {
      id: parsed.id,
      email: parsed.email,
      name: parsed.name,
      role: parsed.role,
    };
  } catch {
    return null;
  }
}

export async function authenticateAdmin(
  email: string,
  password: string
): Promise<{ session: AdminSession; token?: string } | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (!error && data.user) {
        const { data: profile } = await supabase
          .from("admin_profiles")
          .select("*")
          .eq("id", data.user.id)
          .eq("is_active", true)
          .maybeSingle();

        if (profile) {
          return {
            session: {
              id: profile.id,
              email: profile.email,
              name: profile.full_name,
              role: profile.role as AdminRole,
              authMode: "supabase",
            },
          };
        }
      }
    }
  }

  const store = await readStore();
  const user = store.admin_users.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase()
  );
  if (!user) return null;

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return null;

  const sessionPayload = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  };
  const token = signSessionToken(sessionPayload);
  return {
    session: { ...sessionPayload, authMode: "local" },
    token,
  };
}

export async function getCurrentAdmin(): Promise<AdminSession | null> {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createSupabaseServerClient();
      if (supabase) {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user) {
          const { data: profile } = await supabase
            .from("admin_profiles")
            .select("*")
            .eq("id", user.id)
            .eq("is_active", true)
            .maybeSingle();
          if (profile) {
            return {
              id: profile.id,
              email: profile.email,
              name: profile.full_name,
              role: profile.role as AdminRole,
              authMode: "supabase",
            };
          }
        }
      }
    } catch {
      // Continue to local cookie check
    }
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;
  const verified = verifySessionToken(token);
  if (!verified) return null;
  return { ...verified, authMode: "local" };
}

export async function requireAdmin(
  allowedRoles: AdminRole[] = ["super_admin", "editor", "reviewer"]
): Promise<AdminSession> {
  const admin = await getCurrentAdmin();
  if (!admin) {
    throw new Error("UNAUTHORIZED");
  }
  if (!allowedRoles.includes(admin.role)) {
    throw new Error("FORBIDDEN");
  }
  return admin;
}
