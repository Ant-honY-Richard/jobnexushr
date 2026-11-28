import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JobHub } from "@/components/jobs/JobHub";
import { NOT_FOUND_META, fitDescription, fitTitle, pageMeta } from "@/lib/seo";
import { getJobs, listText, roleCityHubs, roleHubs } from "@/lib/valiro";

// ISR: hubs that exist now are prerendered; new ones render on first request; others 404.
export const revalidate = 1800;

export async function generateStaticParams() {
  return roleHubs(await getJobs()).map((h) => ({ role: h.slug }));
}

type Params = { params: Promise<{ role: string }> };

async function load(roleSlug: string) {
  const all = await getJobs();
  const hub = roleHubs(all).find((h) => h.slug === roleSlug) ?? null;
  return { all, hub };
}

/** Cities a role is open in, including work-from-home cities, most openings first. */
const citiesOf = (hub: { jobs: { cities: string[] }[] }) => [...new Set(hub.jobs.flatMap((j) => j.cities))];

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { role: slug } = await params;
  const { hub } = await load(slug);
  if (!hub) return NOT_FOUND_META;
  const role = hub.label;
  const cities = citiesOf(hub);
  const n = hub.openings;
  const remote = hub.jobs.some((j) => j.remote);
  return pageMeta({
    title: fitTitle([
      `${role} Jobs – ${n} Openings in ${listText(cities.slice(0, 2))} | Job Nexus HR`,
      `${role} Jobs – ${n} Openings | Job Nexus HR`,
      `${role} Jobs – ${n} Openings`,
      `${role} Jobs`,
    ]),
    description: fitDescription([
      `${n} ${role.toLowerCase()} job ${n === 1 ? "opening" : "openings"}${remote ? " (work from home)" : ""} in ${listText(cities.slice(0, 4))}.`,
      "See salary, location and shift details and apply in a minute.",
      "No fee for candidates.",
      "Hiring through Job Nexus HR.",
    ]),
    path: hub.path,
  });
}

export default async function RoleJobsPage({ params }: Params) {
  const { role: slug } = await params;
  const { all, hub } = await load(slug);
  if (!hub) notFound();
  const role = hub.label;
  const combos = roleCityHubs(all).filter((h) => h.roleSlug === slug);
  return (
    <JobHub
      heading={`${role} Jobs`}
      eyebrow={`${hub.openings} openings · hiring now`}
      jobs={hub.jobs}
      allJobs={all}
      scope={{ role }}
      related={{
        title: `${role} jobs by city`,
        links: combos.map((h) => ({ href: h.path, label: `${role} jobs in ${h.city}`, n: h.openings })),
      }}
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Jobs", path: "/jobs" },
        { name: `${role} Jobs`, path: hub.path },
      ]}
    />
  );
}
