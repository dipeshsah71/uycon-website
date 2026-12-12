import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://uycon.org.np";
  const routes = [
    "",
    "/about",
    "/about/financial-reports",
    "/what-we-do",
    "/what-we-do/education",
    "/what-we-do/awareness",
    "/what-we-do/health",
    "/what-we-do/environment",
    "/team",
    "/impact",
    "/partnership",
    "/get-involved",
    "/volunteer-portal",
    "/donors",
    "/transparency",
    "/resources",
    "/contact",
    "/donate",
    "/legal/privacy",
    "/legal/terms",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
