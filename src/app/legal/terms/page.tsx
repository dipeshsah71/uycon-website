import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 space-y-6">
      <h1 className="font-display text-3xl font-bold text-[#1ABBCD]">
        Terms & Conditions — United Youth Crew of Nepal (UYCON)
      </h1>
      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
        <p>
          By accessing the official website of United Youth Crew of Nepal (UYCON), you agree to use organizational resources, downloadable reports, and submission portals lawfully and ethically.
        </p>
        <h2 className="font-display text-lg font-bold text-[#1ABBCD]">
          1. Organizational Transparency & Authenticity
        </h2>
        <p>
          Placeholder entries clearly labeled on this platform indicate sections awaiting verified records uploaded by authorized UYCON administrators. Official reports, certificates, and financial audits are authoritative only upon formal publication by UYCON.
        </p>
        <h2 className="font-display text-lg font-bold text-[#1ABBCD]">
          2. Volunteer & Partner Conduct
        </h2>
        <p>
          All applicants, volunteers, interns, and institutional partners agree to abide by UYCON&apos;s Child Protection Policy, Safeguarding Standards, and Code of Conduct.
        </p>
      </div>
    </div>
  );
}
