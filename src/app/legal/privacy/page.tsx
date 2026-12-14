import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 space-y-6">
      <h1 className="font-display text-3xl font-bold text-[#1ABBCD]">
        Privacy Policy — United Youth Crew of Nepal (UYCON)
      </h1>
      <p className="text-sm leading-relaxed text-slate-600">
        United Youth Crew of Nepal (UYCON) respects the privacy and personal data protection of every volunteer, member, intern, beneficiary, partner, donor, and website visitor.
      </p>
      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
        <h2 className="font-display text-lg font-bold text-[#1ABBCD]">
          1. Information Collected
        </h2>
        <p>
          Personal details submitted through our Volunteer Portal, Membership Application, Internship Application, Partnership Inquiry, Contact Form, or Newsletter Subscription are collected strictly for organizational coordination, program matching, and communication.
        </p>
        <h2 className="font-display text-lg font-bold text-[#1ABBCD]">
          2. Access Control & Non-Disclosure
        </h2>
        <p>
          Private applicant records, contact submissions, and donor details are never exposed on public routes and are accessible solely to authorized UYCON administrators. Donor names, logos, beneficiary stories, and testimonials are published only with explicit documented consent.
        </p>
        <h2 className="font-display text-lg font-bold text-[#1ABBCD]">
          3. Essential Cookies
        </h2>
        <p>
          UYCON uses strictly necessary cookies to remember your English / नेपाली language selection and to maintain secure authenticated sessions for administrators.
        </p>
      </div>
    </div>
  );
}
