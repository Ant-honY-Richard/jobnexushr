import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { JobCard } from "@/components/jobs/JobCard";
import { BrowseJobs } from "@/components/jobs/BrowseJobs";
import { breadcrumbSchema, jobListSchema } from "@/lib/seo";
import { NO_FEE } from "@/lib/site";
import { facet, totalOpenings, type Job } from "@/lib/valiro";

const list = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Factual intro built from the live openings (no invented numbers). */
export function hubIntro(jobs: Job[], scope: { role?: string; city?: string }) {
  const n = totalOpenings(jobs);
  const companies = facet(jobs, (j) => j.company).map((c) => c.label);
  const roles = facet(jobs, (j) => j.role).map((r) => r.label);
  const cities = facet(jobs, (j) => j.city).map((c) => c.label);
  const areas = [...new Set(jobs.map((j) => j.area).filter(Boolean) as string[])].slice(0, 8);
  const pays = jobs.filter((j) => j.salaryMin && (j.salaryUnit ?? "MONTH") === "MONTH");
  const lo = pays.length ? Math.min(...pays.map((j) => j.salaryMin!)) : 0;
  const hi = pays.length ? Math.max(...pays.map((j) => j.salaryMax ?? j.salaryMin!)) : 0;
  const remote = jobs.some((j) => j.remote);

  const parts = [
    `${n} ${n === 1 ? "opening" : "openings"}${scope.role ? "" : ` across ${roles.length} ${roles.length === 1 ? "role" : "roles"} (${list(roles.slice(0, 5))})`}${scope.city ? "" : ` in ${list(cities.slice(0, 6))}`}, hiring through Job Nexus HR for ${list(companies)}.`,
    areas.length ? `Work locations include ${list(areas)}.` : "",
    remote ? "Some roles are work-from-home." : "",
    pays.length ? `Where pay is listed, it ranges from ${inr(lo)} to ${inr(hi)} a month.` : "",
    "Apply in a minute on Valiro — a Job Nexus HR recruiter calls you for the interview.",
  ];
  return parts.filter(Boolean).join(" ");
}

export function JobHub({
  heading,
  eyebrow,
  jobs,
  allJobs,
  crumbs,
  scope,
}: {
  heading: string;
  eyebrow: string;
  jobs: Job[];
  allJobs: Job[];
  crumbs: { name: string; path: string }[];
  scope: { role?: string; city?: string };
}) {
  const intro = hubIntro(jobs, scope);
  const faqs: [string, string][] = [
    [`How do I apply for ${heading.toLowerCase()}?`, "Open a job and tap “Apply on Valiro” — Valiro is the hiring portal Job Nexus HR uses. A recruiter then calls you to arrange the interview."],
    ["Is there any fee?", `No. ${NO_FEE} If anyone asks you for money in our name, don’t pay and report it to us.`],
    ["What if none of these jobs fit?", "Register once on our website and a recruiter will call you when a matching role opens."],
  ];

  return (
    <>
      <JsonLd
        data={[
          jobListSchema(heading, jobs),
          breadcrumbSchema(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
          },
        ]}
      />
      <section className="bg-gradient-to-b from-[#F2F8F5] to-off-white pb-10 pt-28 lg:pb-12 lg:pt-36">
        <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: "1480px" }}>
          <nav aria-label="Breadcrumb" className="text-[13px] text-ink/60">
            <ol className="flex flex-wrap items-center gap-1.5">
              {crumbs.slice(0, -1).map((c, i) => (
                <li key={c.path} className="flex items-center gap-1.5">
                  {i > 0 && <span aria-hidden>›</span>}
                  <Link href={c.path} className="hover:text-dark-green">{c.name}</Link>
                </li>
              ))}
            </ol>
          </nav>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-green/25 bg-white px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-dark-green">
            <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />
            {eyebrow}
          </p>
          <h1 className="editorial mt-4 text-[clamp(2.2rem,5.4vw,4rem)] leading-[1.03] tracking-[-0.035em] text-ink" style={{ fontWeight: 700 }}>
            {heading}
          </h1>
          <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-ink/75">{intro}</p>
        </div>
      </section>

      <section className="bg-off-white pb-16 lg:pb-24">
        <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: "1480px" }}>
          <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {jobs.map((job) => (
              <li key={job.id}>
                <JobCard job={job} />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[14px]">
            <Link href="/jobs" className="font-medium text-dark-green hover:underline">See all open jobs →</Link>
            <span className="text-ink/40"> · </span>
            <Link href="/register" className="font-medium text-dark-green hover:underline">Register for future roles →</Link>
          </p>

          <div className="mt-14 max-w-3xl">
            <h2 className="editorial text-[clamp(1.5rem,2.4vw,2rem)] tracking-[-0.03em] text-ink">Common questions</h2>
            <dl className="mt-5 divide-y divide-ink/[0.08] border-y border-ink/[0.08]">
              {faqs.map(([q, a]) => (
                <div key={q} className="py-4">
                  <dt className="text-[16px] font-semibold text-ink">{q}</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-ink/75">{a}</dd>
                </div>
              ))}
            </dl>
          </div>

          <BrowseJobs jobs={allJobs} title="More jobs" />
        </div>
      </section>
    </>
  );
}
