import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JobHub } from "@/components/jobs/JobHub";
import { facet, getJobs, totalOpenings } from "@/lib/valiro";

export const revalidate = 1800;

type Params = { params: Promise<{ role: string }> };

async function load(roleSlug: string) {
  const all = await getJobs();
  const jobs = all.filter((j) => j.roleSlug === roleSlug);
  return { all, jobs, role: jobs[0]?.role ?? null };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { role: slug } = await params;
  const { jobs, role } = await load(slug);
  if (!role) return { title: "Jobs | Job Nexus HR", robots: { index: false } };
  const cities = facet(jobs, (j) => j.city).slice(0, 5).map((c) => c.label);
  const n = totalOpenings(jobs);
  return {
    title: `${role} Jobs – ${n} Openings in ${cities.slice(0, 3).join(", ")} | Job Nexus HR`,
    description: `${n} ${role.toLowerCase()} job openings in ${cities.join(", ")}. See salary, location and shift details and apply in a minute. No fee for candidates.`,
    alternates: { canonical: `/jobs/role/${slug}` },
  };
}

export default async function RoleJobsPage({ params }: Params) {
  const { role: slug } = await params;
  const { all, jobs, role } = await load(slug);
  if (!role) notFound();
  return (
    <JobHub
      heading={`${role} Jobs`}
      eyebrow={`${totalOpenings(jobs)} openings · hiring now`}
      jobs={jobs}
      allJobs={all}
      scope={{ role }}
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Jobs", path: "/jobs" },
        { name: `${role} Jobs`, path: `/jobs/role/${slug}` },
      ]}
    />
  );
}
