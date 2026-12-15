import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/brokers-club/dashboard", "/brokers-club/company", "/brokers-club/reset", "/brokers-club/members"] },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
