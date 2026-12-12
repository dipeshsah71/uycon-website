import { NextRequest, NextResponse } from "next/server";
import { buildPlaceholderPdf } from "@/lib/pdf-generator";

const DOC_META: Record<string, { title: string; lines: string[] }> = {
  "audit-report": {
    title: "UYCON Annual Financial Audit Report (Placeholder)",
    lines: [
      "This placeholder PDF confirms that the Financial Transparency download pipeline is active.",
      "UYCON never fabricates financial figures or audit statements.",
      "Authorized administrators should upload the signed CA Audit Report PDF in:",
      "Admin Dashboard -> Document Management -> Audit Reports.",
    ],
  },
  "annual-report": {
    title: "UYCON Annual Organizational Report (Placeholder)",
    lines: [
      "This placeholder PDF confirms the Annual Report download endpoint is operational.",
      "Upload the approved Annual Organizational Report PDF via Admin Dashboard.",
    ],
  },
  "registration-certificate": {
    title: "UYCON NGO Registration Certificate (Placeholder)",
    lines: [
      "Pending upload of official District Administration Office (DAO) registration",
      "and Social Welfare Council (SWC) affiliation certificates via Admin CMS.",
    ],
  },
  constitution: {
    title: "UYCON Organizational Constitution (Placeholder)",
    lines: [
      "Pending upload of UYCON's officially ratified Organizational Constitution (Bidhan).",
    ],
  },
  "child-protection-policy": {
    title: "UYCON Child Protection & Safeguarding Policy (Placeholder)",
    lines: [
      "Pending upload of the officially approved Child Protection & Safeguarding Policy PDF.",
    ],
  },
  "code-of-conduct": {
    title: "UYCON Volunteer & Staff Code of Conduct (Placeholder)",
    lines: [
      "Pending upload of the officially ratified Code of Conduct document.",
    ],
  },
  "partnership-profile": {
    title: "UYCON Organizational Profile & Partnership Portfolio (Placeholder)",
    lines: [
      "Pending upload of the official institutional capability profile for NGO/INGO/CSR partners.",
    ],
  },
};

export async function GET(request: NextRequest) {
  const key = request.nextUrl.searchParams.get("doc") || "partnership-profile";
  const info = DOC_META[key] || {
    title: "UYCON Official Document Template (Placeholder)",
    lines: [
      "Upload the official PDF document in Admin Dashboard -> Document Management.",
    ],
  };

  const buffer = buildPlaceholderPdf(info.title, info.lines);
  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="uycon-${key}-placeholder.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
