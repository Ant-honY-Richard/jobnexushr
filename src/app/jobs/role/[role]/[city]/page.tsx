import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JobHub } from "@/components/jobs/JobHub";
import { getJobs, totalOpenings } from "@/lib/valiro";

export const revalidate = 1800;

type Params = { params: Promise<{ role: string; city: string }> };

async function load(roleSlug: string, citySlug: string) {
  const all = await getJobs();
  const jobs = all.filter((j) => j.roleSlug === roleSlug && j.citySlug === citySlug);
  return { all, jobs, role: jobs[0]?.role ?? null, city: jobs[0]?.city ?? null };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { role: r, city: c } = await params;
  const { jobs, role, city } = await load(r, c);
  if (!role || !city) return { title: "Jobs | Job Nexus HR", robots: { index: false } };
  const n = totalOpenings(jobs);
  const areas = [...new Set(jobs.map((j) => j.area).filter(Boolean))].slice(0, 4).join(", ");
  return {
    title: `${role} Jobs in ${city} – ${n} Openings | Job Nexus HR`,
    description: `${n} ${role.toLowerCase()} job openings in ${city}${areas ? ` – ${areas}` : ""}. Salary and shift details, apply in a minute on Valiro. No fee for candidates.`,
    alternates: { canonical: `/jobs/role/${r}/${c}` },
  };
}

export default async function RoleCityJobsPage({ params }: Params) {
  const { role: r, city: c } = await params;
  const { all, jobs, role, city } = await load(r, c);
  if (!role || !city) notFound();
  return (
    <JobHub
      heading={`${role} Jobs in ${city}`}
      eyebrow={`${totalOpenings(jobs)} openings · hiring now`}
      jobs={jobs}
      allJobs={all}
      scope={{ role, city }}
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Jobs", path: "/jobs" },
        { name: `${role} Jobs`, path: `/jobs/role/${r}` },
        { name: `${role} Jobs in ${city}`, path: `/jobs/role/${r}/${c}` },
      ]}
    />
  );
}
