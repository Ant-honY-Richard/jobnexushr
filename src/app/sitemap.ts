import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getJobs } from "@/lib/valiro";

// Rebuilt with the job feed (every 30 minutes) so new openings are discoverable quickly.
export const revalidate = 1800;

const ROUTES = [
  "",
  "/about",
  "/staffing",
  "/staffing/permanent-recruitment",
  "/staffing/volume-staffing",
  "/staffing/compliance",
  "/staffing/bgv",
  "/industries",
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
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "/jobs" ? "hourly" : "monthly",
    priority: path === "" ? 1 : path === "/jobs" ? 0.9 : path === "/contact" ? 0.8 : 0.6,
  }));

  const jobs = await getJobs();
  const latest = (list: typeof jobs) => new Date(list.reduce((d, j) => (j.datePosted > d ? j.datePosted : d), "2026-01-01"));
  const hubs = new Map<string, typeof jobs>();
  const add = (path: string, j: (typeof jobs)[number]) => hubs.set(path, [...(hubs.get(path) ?? []), j]);
  for (const j of jobs) {
    add(`/jobs/in/${j.citySlug}`, j);
    add(`/jobs/role/${j.roleSlug}`, j);
    add(`/jobs/role/${j.roleSlug}/${j.citySlug}`, j);
  }

  return [
    ...pages,
    ...jobs.map((j) => ({
      url: `${SITE_URL}/jobs/${j.slug}`,
      lastModified: new Date(j.datePosted),
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    ...[...hubs.entries()].map(([path, list]) => ({
      url: `${SITE_URL}${path}`,
      lastModified: latest(list),
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
  ];
}
