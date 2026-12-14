import type { MetadataRoute } from "next";
import { webinars } from "@/data/webinars";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-14";
  const pages = ["", "/membership", "/for-companies", "/join", "/companies/join", "/consulting", "/privacy", "/about", "/services", "/how-it-works", "/webinars", "/faq", "/careers", "/contact"];
  return [
    ...pages.map((p) => ({
      url: `${site.url}${p}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.8,
    })),
    ...webinars.flatMap((w) => [
      { url: `${site.url}/webinars/${w.slug}`, lastModified, changeFrequency: "weekly" as const, priority: 0.7 },
      { url: `${site.url}/webinars/${w.slug}/register`, lastModified, changeFrequency: "weekly" as const, priority: 0.5 },
    ]),
  ];
}
