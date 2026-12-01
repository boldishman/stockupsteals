import type { MetadataRoute } from "next";
import { getDeals } from "@/lib/deals";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-01T00:00:00Z");
  const staticPages = ["", "/about", "/disclosure", "/privacy"].map((path) => ({
    url: `${siteUrl}${path || "/"}`,
    lastModified,
  }));
  const deals = getDeals().map((deal) => ({
    url: `${siteUrl}/deal/${deal.slug}`,
    lastModified,
  }));
  return [...staticPages, ...deals];
}
