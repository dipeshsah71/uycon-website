import type { Metadata } from "next";
import { GetInvolvedClient } from "@/components/GetInvolvedClient";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Join United Youth Crew of Nepal (UYCON) through volunteering, membership, student internships, or material and technical support.",
};

export default function GetInvolvedPage() {
  return <GetInvolvedClient />;
}
