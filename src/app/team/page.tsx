import type { Metadata } from "next";
import { TeamClient } from "@/components/TeamClient";
import { readPublicContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the founders, executive committee, advisory board, coordinators, and volunteers of United Youth Crew of Nepal (UYCON).",
};

export const dynamic = "force-dynamic";

export default async function TeamPage() {
  const content = await readPublicContent();
  return <TeamClient members={content.team_members} />;
}
