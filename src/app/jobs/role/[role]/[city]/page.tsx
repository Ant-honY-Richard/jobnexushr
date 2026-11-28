import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JobHub } from "@/components/jobs/JobHub";
import { NOT_FOUND_META, fitDescription, fitTitle, pageMeta } from "@/lib/seo";
import { getJobs, listText, roleCityHubs } from "@/lib/valiro";

// ISR. Thin-hub guard: a role + city page exists only with >= MIN_ROLE_CITY_LISTINGS (2) listings;
// otherwise it 404s and is absent from the sitemap and every link list.
export const revalidate = 1800;

export async function generateStaticParams() {
  return roleCityHubs(await getJobs()).map((h) => ({ role: h.roleSlug, city: h.citySlug }));
}

type Params = { params: Promise<{ role: string; city: string }> };

async function load(roleSlug: string, citySlug: string) {
  const all = await getJobs();
  const hub = roleCityHubs(all).find((h) => h.roleSlug === roleSlug && h.citySlug === citySlug) ?? null;
  return { all, hub };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { role: r, city: c } = await params;
  const { hub } = await load(r, c);
  if (!hub) return NOT_FOUND_META;
  const { role, city, openings: n } = hub;
  const areas = [...new Set(hub.jobs.map((j) => j.area).filter(Boolean) as string[])].slice(0, 3);
  return pageMeta({
    title: fitTitle([
      `${role} Jobs in ${city} – ${n} Openings | Job Nexus HR`,
      `${role} Jobs in ${city} | Job Nexus HR`,
      `${role} Jobs in ${city} – ${n} Openings`,
      `${role} Jobs in ${city}`,
    ]),
    description: fitDescription([
      `${n} ${role.toLowerCase()} job openings in ${city}${areas.length ? ` (${listText(areas)})` : ""}.`,
      "Salary and shift details, apply in a minute on Valiro.",
      "No fee for candidates.",
      "Hiring through Job Nexus HR.",
      "A recruiter calls you back.",
    ]),
    path: hub.path,
  });
}

export default async function RoleCityJobsPage({ params }: Params) {
  const { role: r, city: c } = await params;
  const { all, hub } = await load(r, c);
  if (!hub) notFound();
  const { role, city } = hub;
  const siblings = roleCityHubs(all).filter((h) => h.roleSlug === r && h.citySlug !== c);
  return (
    <JobHub
      heading={`${role} Jobs in ${city}`}
      eyebrow={`${hub.openings} openings · hiring now`}
      jobs={hub.jobs}
      allJobs={all}
      scope={{ role, city }}
      related={{
        title: "Related searches",
        links: [
          { href: `/jobs/role/${r}`, label: `All ${role} jobs` },
          { href: `/jobs/in/${c}`, label: `All jobs in ${city}` },
          ...siblings.map((h) => ({ href: h.path, label: `${role} jobs in ${h.city}`, n: h.openings })),
        ],
      }}
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Jobs", path: "/jobs" },
        { name: `${role} Jobs`, path: `/jobs/role/${r}` },
        { name: `${role} Jobs in ${city}`, path: hub.path },
      ]}
    />
  );
}
