import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { readStore } from "@/lib/db";

function csvEscape(val: unknown): string {
  const str = Array.isArray(val) ? val.join("; ") : String(val ?? "");
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function toCsv(rows: Array<Record<string, unknown>>): string {
  if (!rows.length) return "No records\n";
  const headers = Object.keys(rows[0]);
  const lines = [
    headers.map(csvEscape).join(","),
    ...rows.map((row) => headers.map((h) => csvEscape(row[h])).join(",")),
  ];
  return lines.join("\n");
}

export async function GET(request: NextRequest) {
  try {
    await requireAdmin();
  } catch (err) {
    const msg = err instanceof Error ? err.message : "UNAUTHORIZED";
    return NextResponse.json(
      { error: msg },
      { status: msg === "FORBIDDEN" ? 403 : 401 }
    );
  }

  const type = request.nextUrl.searchParams.get("type") || "volunteers";
  const store = await readStore();

  let csv = "";
  let filename = "uycon-export.csv";

  switch (type) {
    case "volunteers":
      csv = toCsv(store.volunteer_applications as unknown as Array<Record<string, unknown>>);
      filename = "uycon-volunteers.csv";
      break;
    case "partnerships":
      csv = toCsv(store.partnership_inquiries as unknown as Array<Record<string, unknown>>);
      filename = "uycon-partnerships.csv";
      break;
    case "memberships":
      csv = toCsv(store.membership_applications as unknown as Array<Record<string, unknown>>);
      filename = "uycon-memberships.csv";
      break;
    case "internships":
      csv = toCsv(store.internship_applications as unknown as Array<Record<string, unknown>>);
      filename = "uycon-internships.csv";
      break;
    case "subscribers":
      csv = toCsv(store.newsletter_subscribers as unknown as Array<Record<string, unknown>>);
      filename = "uycon-subscribers.csv";
      break;
    default:
      return NextResponse.json({ error: "Unsupported export type" }, { status: 400 });
  }

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
