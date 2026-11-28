import type { Metadata } from "next";
import { JobsListing } from "@/components/jobs/JobsListing";
import { fitDescription, fitTitle, pageMeta } from "@/lib/seo";
import { cityHubs, getJobs, listText, roleHubs, totalOpenings } from "@/lib/valiro";

// The unfiltered listing is ISR (cached, refreshed every 30 min). Searches (/jobs?q=…) are rewritten
// to /jobs/search by next.config.ts and render on request there.
export const revalidate = 1800;

export async function generateMetadata(): Promise<Metadata> {
  const jobs = await getJobs();
  const n = totalOpenings(jobs);
  const cities = cityHubs(jobs).map((c) => c.label);
  const roles = roleHubs(jobs).map((r) => r.label);
  return pageMeta({
    title: n
      ? fitTitle([
          `${n} Jobs Hiring Now in ${listText(cities.slice(0, 2))} | Job Nexus HR`,
          `Jobs Hiring Now in ${cities[0]} & India | Job Nexus HR`,
          "Jobs Hiring Now | Job Nexus HR",
        ])
      : "Jobs Across India | Job Nexus HR",
    description: n
      ? fitDescription([
          `${n} current openings through Job Nexus HR: ${listText(roles.slice(0, 3))} jobs in ${listText(cities.slice(0, 3))}.`,
          "Salaries shown, and no fee for candidates.",
          "Apply in a minute.",
        ])
      : "Current job openings from Job Nexus HR across India. Register once and a recruiter calls you when a matching role opens. No fee for candidates.",
    path: "/jobs",
  });
}

export default function JobsPage() {
  return <JobsListing />;
}
