import { redirect } from "next/navigation";
import { JobsListing, param, type SearchParams } from "@/components/jobs/JobsListing";
import { pageMeta } from "@/lib/seo";

/**
 * Filtered job search. Visitors never see this URL: next.config.ts rewrites /jobs?q=…, ?location=…,
 * ?role=… and ?company=… here, so /jobs itself stays cacheable. Filter results are noindex, follow
 * (the job links are still followed); the indexable list is /jobs.
 */
export const metadata = pageMeta({
  title: "Search jobs | Job Nexus HR",
  description:
    "Search current openings from Job Nexus HR by job title, location, role and company. Salaries shown where listed, and no fee for candidates.",
  path: "/jobs",
  noindex: true,
});

export default async function JobsSearchPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const filters = { q: param(sp, "q"), location: param(sp, "location"), role: param(sp, "role"), company: param(sp, "company") };
  if (!filters.q && !filters.location && !filters.role && !filters.company) redirect("/jobs");
  return <JobsListing filters={filters} />;
}
