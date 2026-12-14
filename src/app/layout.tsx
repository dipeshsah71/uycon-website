import type { Metadata } from "next";
import { cookies } from "next/headers";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { readPublicContent } from "@/lib/db";
import type { Language } from "@/types/cms";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "United Youth Crew of Nepal (UYCON) | Official NGO Website",
    template: "%s | United Youth Crew of Nepal (UYCON)",
  },
  description:
    "Together for Youth, Community & a Better Future. Youth-led NGO in Nepal advancing Education, Awareness, Health, Environment, Youth Empowerment, and Community Development.",
  keywords: [
    "UYCON",
    "United Youth Crew of Nepal",
    "Nepal NGO",
    "Youth-led NGO Nepal",
    "Education Nepal",
    "Environment Nepal",
    "Community Health Nepal",
    "Youth Empowerment Nepal",
  ],
  openGraph: {
    title: "United Youth Crew of Nepal (UYCON)",
    description:
      "Empowering Youth. Transforming Communities. Building a Better Future.",
    type: "website",
    locale: "en_US",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const langCookie = cookieStore.get("uycon_lang")?.value;
  const initialLang: Language = langCookie === "ne" ? "ne" : "en";
  const content = await readPublicContent();

  return (
    <html
      lang={initialLang}
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <LanguageProvider initialLang={initialLang}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer settings={content.site_settings} />
          <FloatingWhatsAppButton
            whatsappNumber={content.site_settings.whatsapp_number}
          />
          <CookieConsentBanner />
        </LanguageProvider>
      </body>
    </html>
  );
}
