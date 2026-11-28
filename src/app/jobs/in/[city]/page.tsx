import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JobHub } from "@/components/jobs/JobHub";
import { NOT_FOUND_META, fitDescription, fitTitle, pageMeta } from "@/lib/seo";
import { cityHubs, getJobs, listText, roleCityHubs, roleHubs } from "@/lib/valiro";

// ISR: hubs that exist now are prerendered; new ones render on first request; others 404.
export const revalidate = 1800;

export async function generateStaticParams() {
  return cityHubs(await getJobs()).map((h) => ({ city: h.slug }));
}

type Params = { params: Promise<{ city: string }> };

async function load(citySlug: string) {
  const all = await getJobs();
  const hub = cityHubs(all).find((h) => h.slug === citySlug) ?? null;
  return { all, hub };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { city: slug } = await params;
  const { hub } = await load(slug);
  if (!hub) return NOT_FOUND_META;
  const city = hub.label;
  const roles = roleHubs(hub.jobs).map((r) => r.label);
  const n = hub.openings;
  return pageMeta({
    title: fitTitle([
      `Jobs in ${city} – ${n} Openings | Job Nexus HR`,
      `Jobs in ${city} – ${n} Openings`,
      `Jobs in ${city} | Job Nexus HR`,
    ]),
    description: fitDescription([
      `${n} current job ${n === 1 ? "opening" : "openings"} in ${city}: ${listText(roles.slice(0, 3))}.`,
      "Salaries shown where listed and apply in a minute.",
      "No fee for candidates.",
      "Hiring through Job Nexus HR.",
      "A recruiter calls you back.",
    ]),
    path: hub.path,
  });
}

export default async function CityJobsPage({ params }: Params) {
  const { city: slug } = await params;
  const { all, hub } = await load(slug);
  if (!hub) notFound();
  const city = hub.label;
  const combos = roleCityHubs(all).filter((h) => h.citySlug === slug);
  return (
    <JobHub
      heading={`Jobs in ${city}`}
      eyebrow={`${hub.openings} openings · hiring now`}
      jobs={hub.jobs}
      allJobs={all}
      scope={{ city }}
      related={{
        title: `Jobs in ${city} by role`,
        links: combos.map((h) => ({ href: h.path, label: `${h.role} jobs in ${city}`, n: h.openings })),
      }}
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Jobs", path: "/jobs" },
        { name: `Jobs in ${city}`, path: hub.path },
      ]}
    />
  );
}
