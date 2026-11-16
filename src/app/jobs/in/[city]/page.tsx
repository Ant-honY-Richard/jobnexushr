import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JobHub } from "@/components/jobs/JobHub";
import { facet, getJobs, totalOpenings } from "@/lib/valiro";

export const revalidate = 1800;

type Params = { params: Promise<{ city: string }> };

async function load(citySlug: string) {
  const all = await getJobs();
  const jobs = all.filter((j) => j.citySlug === citySlug);
  return { all, jobs, city: jobs[0]?.city ?? null };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { city: slug } = await params;
  const { jobs, city } = await load(slug);
  if (!city) return { title: "Jobs | Job Nexus HR", robots: { index: false } };
  const roles = facet(jobs, (j) => j.role).slice(0, 4).map((r) => r.label);
  const n = totalOpenings(jobs);
  return {
    title: `Jobs in ${city} – ${n} Openings (${roles.slice(0, 2).join(", ")}) | Job Nexus HR`,
    description: `${n} current job openings in ${city}: ${roles.join(", ")}. Salaries shown where listed, apply in a minute, and no fee for candidates. Hiring through Job Nexus HR.`,
    alternates: { canonical: `/jobs/in/${slug}` },
  };
}

export default async function CityJobsPage({ params }: Params) {
  const { city: slug } = await params;
  const { all, jobs, city } = await load(slug);
  if (!city) notFound();
  return (
    <JobHub
      heading={`Jobs in ${city}`}
      eyebrow={`${totalOpenings(jobs)} openings · hiring now`}
      jobs={jobs}
      allJobs={all}
      scope={{ city }}
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Jobs", path: "/jobs" },
        { name: `Jobs in ${city}`, path: `/jobs/in/${slug}` },
      ]}
    />
  );
}
