import type { Metadata } from "next";
import { VolunteerPortalClient } from "@/components/VolunteerPortalClient";

export const metadata: Metadata = {
  title: "Volunteer Portal",
  description:
    "Register as a volunteer with United Youth Crew of Nepal (UYCON). Submit your skills, interests, district, and availability.",
};

export default function VolunteerPortalPage() {
  return <VolunteerPortalClient />;
}
