import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { INDUSTRY_PAGES } from "@/lib/industries";
import { insightHref, publishedInsights } from "@/lib/insights";
import { getJobs, hubPaths } from "@/lib/valiro";

// Rebuilt with the job feed (every 30 minutes) so new openings are discoverable quickly.
export const revalidate = 1800;

// Service pages come from lib/services.ts, industry pages from lib/industries.ts and articles from
// lib/insights.ts, so a retired service (e.g. /staffing/bgv → 308) drops out and new pages are added
// automatically. Only list 200, canonical URLs.
const ROUTES = [
  ...new Set([
    "",
    "/about",
    "/staffing",
    ...SERVICES.map((s) => s.href),
    "/industries",
    ...INDUSTRY_PAGES.map((i) => i.href),
    "/insights",
    "/workforce-management",
    "/payroll",
    "/employers",
    "/candidates",
    "/register",
    "/jobs",
    "/contact",
    "/privacy",
    "/terms",
    "/cookies",
  ]),
];

// Last real content change of the static pages (pan-India rewrite + design refresh, spec #210–212).
// Update this when page copy changes; legal pages keep no lastmod (their dates live on the pages).
const PAGES_UPDATED = "2026-11-20";
const NO_LASTMOD = new Set(["/privacy", "/terms", "/cookies", "/jobs"]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const jobs = await getJobs();
  const newest = jobs.reduce((d, j) => (j.datePosted > d ? j.datePosted : d), "");

  // lastmod only where we know the real last change (the build time is not a content change).
  const pages: MetadataRoute.Sitemap = ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    ...(path === "/jobs" && newest ? { lastModified: new Date(newest) } : {}),
    ...(!NO_LASTMOD.has(path) ? { lastModified: new Date(PAGES_UPDATED) } : {}),
    changeFrequency: path === "/jobs" ? "hourly" : "monthly",
    priority: path === "" ? 1 : path === "/jobs" ? 0.9 : path === "/contact" ? 0.8 : 0.6,
  }));

  // Same hub rules as the pages (thin role+city hubs are excluded; they 404).
  const hubs = hubPaths(jobs);

  // Articles: every published insight, dated by its last review (falls back to the publish date).
  const articles: MetadataRoute.Sitemap = publishedInsights().map((a) => ({
    url: `${SITE_URL}${insightHref(a.slug)}`,
    lastModified: new Date(a.dateReviewed || a.datePublished),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...pages,
    ...articles,
    ...jobs.map((j) => ({
      url: `${SITE_URL}/jobs/${j.slug}`,
      lastModified: new Date(j.datePosted),
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    ...hubs.map((h) => ({
      url: `${SITE_URL}${h.path}`,
      lastModified: new Date(h.latest),
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
  ];
}
