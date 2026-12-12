import { HomeClient } from "@/components/HomeClient";
import { readPublicContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const content = await readPublicContent();
  return <HomeClient content={content} />;
}
