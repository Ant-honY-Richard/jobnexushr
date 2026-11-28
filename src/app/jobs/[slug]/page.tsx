import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { JobCard, ExternalIcon } from "@/components/jobs/JobCard";
import { NOT_FOUND_META, breadcrumbSchema, fitDescription, fitTitle, jobPostingSchema, pageMeta } from "@/lib/seo";
import { CONTACT, NO_FEE, whatsappLink } from "@/lib/site";
import { cityHubs, getJobBySlug, getJobs, listText, placeLabel, postedAgo, salaryText, type Job } from "@/lib/valiro";

// ISR: every current job is prerendered at build and refreshed every 30 minutes. New jobs render on
// first request (dynamicParams), old/merged slugs 308 to the current URL, expired/unknown slugs 404.
export const revalidate = 1800;

export async function generateStaticParams() {
  const jobs = await getJobs();
  return jobs.map((j) => ({ slug: j.slug }));
}

type Params = { params: Promise<{ slug: string }> };

/** "{Role} Job in {Area}, {City} – {Company}", dropping parts until it fits 60 characters. */
function jobTitle(j: Job) {
  const own = j.company === "Job Nexus HR";
  const withCompany = (p: string) => (own ? p : `${p} – ${j.company}`);
  if (j.remote) return fitTitle([`${j.title} | Job Nexus HR`, withCompany(j.title), j.title]);
  const full = j.title; // "{Role} Job in {Area}, {City}"
  const short = `${j.role} Job in ${j.city}`;
  return fitTitle([`${withCompany(full)} | Job Nexus HR`, withCompany(full), withCompany(short), full, short]);
}

function jobDescription(j: Job) {
  const salary = salaryText(j);
  const n = `${j.openings} ${j.role} ${j.openings === 1 ? "opening" : "openings"}`;
  const where = j.remote
    ? j.cities.length > 3
      ? `(work from home, open to ${j.cities.length} cities)`
      : `(work from home, ${listText(j.cities)})`
    : `in ${placeLabel(j)}`;
  return fitDescription([
    `${j.company} has ${n} ${where}${salary ? `, ${salary}` : ""}.`,
    `${j.employmentType}${j.education ? `, ${j.education}` : ""}.`,
    "Apply in a minute and our HR team calls you.",
    "No fee for candidates.",
    "Salary, shift and location details inside.",
    "Hiring through Job Nexus HR.",
  ]);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job || job.slug !== slug) return NOT_FOUND_META; // 404 / 308 responses carry no indexable metadata
  return pageMeta({ title: jobTitle(job), description: jobDescription(job), path: `/jobs/${job.slug}` });
}

export default async function JobPage({ params }: Params) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) notFound();
  if (job.slug !== slug) permanentRedirect(`/jobs/${job.slug}`); // old/merged slug → current URL

  const all = await getJobs();
  const related = all
    .filter((j) => j.id !== job.id && (j.role === job.role || j.city === job.city))
    .sort((a, b) => Number(b.role === job.role && b.city === job.city) - Number(a.role === job.role && a.city === job.city))
    .slice(0, 4);
  const salary = salaryText(job);
  const citySlug = job.citySlug;
  // Link the city hub only when it exists (remote-only cities have none).
  const cityHub = cityHubs(all).find((h) => h.slug === citySlug && !(job.remote && job.cities.length > 1));

  const facts: [string, string][] = [
    ["Company", job.company],
    ["Location", job.remote && job.cities.length > 1 ? `Work from home · ${listText(job.cities)}` : placeLabel(job)],
    ...(salary ? ([["Salary", salary]] as [string, string][]) : []),
    ["Openings", String(job.openings)],
    ["Job type", job.employmentType],
    ...(job.education ? ([["Education", job.education]] as [string, string][]) : []),
    ["Posted", postedAgo(job.datePosted).replace("Posted ", "")],
    ...(job.validThrough
      ? ([["Apply by", new Date(job.validThrough).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })]] as [string, string][])
      : []),
  ];

  return (
    <>
      <JsonLd
        data={[
          jobPostingSchema(job),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Jobs", path: "/jobs" },
            cityHub ? { name: `Jobs in ${job.city}`, path: cityHub.path } : { name: `${job.role} Jobs`, path: `/jobs/role/${job.roleSlug}` },
            { name: job.title, path: `/jobs/${job.slug}` },
          ]),
        ]}
      />

      <section className="bg-gradient-to-b from-[#F2F8F5] to-off-white pb-10 pt-28 lg:pb-14 lg:pt-36">
        <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: "1480px" }}>
          <nav aria-label="Breadcrumb" className="text-[13px] text-ink/60">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><Link href="/jobs" className="hover:text-dark-green">Jobs</Link></li>
              <li aria-hidden>›</li>
              {cityHub && (
                <>
                  <li><Link href={cityHub.path} className="hover:text-dark-green">Jobs in {job.city}</Link></li>
                  <li aria-hidden>›</li>
                </>
              )}
              <li><Link href={`/jobs/role/${job.roleSlug}`} className="hover:text-dark-green">{job.role} jobs</Link></li>
            </ol>
          </nav>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-green/25 bg-white px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-dark-green">
            <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />
            Hiring now · {job.openings} {job.openings === 1 ? "opening" : "openings"}
          </p>
          <h1 className="editorial mt-4 max-w-4xl text-[clamp(2rem,5vw,3.6rem)] leading-[1.05] tracking-[-0.035em] text-ink" style={{ fontWeight: 700 }}>
            {job.title}
          </h1>
          <p className="mt-3 text-[18px] text-ink/75">
            <span className="font-semibold text-ink">{job.company}</span>
            {salary && (
              <>
                <span className="text-ink/40"> · </span>
                <span className="font-semibold text-dark-green">{salary}</span>
              </>
            )}
          </p>
          {job.remote && job.cities.length > 1 && (
            <p className="mt-2 text-[15px] text-ink/70">
              Work from home · open to candidates in {listText(job.cities)}
            </p>
          )}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={job.applyUrl}
              target="_blank"
              rel="noopener"
              data-job-id={job.id}
              data-job-role={job.role}
              data-job-city={job.city}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-forest px-7 py-4 text-[16px] font-semibold text-white transition-colors duration-300 hover:bg-green"
            >
              Apply on Valiro <ExternalIcon />
            </a>
            <a
              href={whatsappLink(`Hi Job Nexus HR, I have a question about the ${job.title} (${job.company}) job — ID ${job.id}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#25D366] px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:bg-[#25D366] hover:text-white"
            >
              Ask on WhatsApp
            </a>
          </div>
          <p className="mt-4 text-[13px] font-medium text-dark-green">{NO_FEE}</p>
        </div>
      </section>

      <section className="bg-off-white pb-16 lg:pb-24">
        <div className="mx-auto grid grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:gap-12 lg:px-10" style={{ maxWidth: "1480px" }}>
          <article className="lg:col-span-7">
            <h2 className="editorial text-[1.7rem] tracking-[-0.03em] text-ink">About this job</h2>
            <div
              className="prose-jn mt-4 max-w-[68ch] text-[16px] text-ink/85 [&_li]:my-1 [&_p]:my-3 [&_ul]:list-disc [&_ul]:pl-5"
              dangerouslySetInnerHTML={{ __html: job.descriptionHtml }}
            />
            {job.streetAddress && (
              <p className="mt-6 max-w-[68ch] rounded-xl bg-white px-4 py-3 text-[14px] text-ink/75 ring-1 ring-ink/[0.06]">
                <strong className="text-ink">Work location:</strong> {job.streetAddress}
                {job.postalCode && !job.streetAddress.includes(job.postalCode) ? ` – ${job.postalCode}` : ""}
              </p>
            )}

            <h2 className="editorial mt-12 text-[1.5rem] tracking-[-0.03em] text-ink">How to apply</h2>
            <ol className="mt-4 max-w-[68ch] space-y-3 text-[15.5px] text-ink/80">
              {[
                ["Apply on Valiro", "Tap “Apply on Valiro” — it takes about a minute. Valiro is the hiring portal Job Nexus HR uses."],
                ["We call you", "A Job Nexus HR recruiter calls you to confirm details and set up the interview."],
                ["Interview & join", "We help you prepare, share joining details, and stay reachable after you start."],
              ].map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-green/12 font-label text-[13px] text-dark-green">{i + 1}</span>
                  <span>
                    <strong className="block text-ink">{t}</strong>
                    {b}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-[68ch] text-[14px] text-ink/70">
              Questions? Call <a href={`tel:${CONTACT.tel}`} className="text-dark-green underline underline-offset-2">{CONTACT.phone}</a>. If anyone asks you for money
              in the name of Job Nexus HR, don&apos;t pay — report it to us.
            </p>
          </article>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="rounded-[22px] border border-ink/10 bg-white p-6 lg:sticky lg:top-28">
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">Job details</h2>
              <dl className="mt-4 divide-y divide-ink/[0.07]">
                {facts.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-2.5 text-[14.5px]">
                    <dt className="text-ink/60">{k}</dt>
                    <dd className="text-right font-medium text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={job.applyUrl}
                target="_blank"
                rel="noopener"
                data-job-id={job.id}
                data-job-role={job.role}
                data-job-city={job.city}
                className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl bg-forest px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-green"
              >
                Apply on Valiro <ExternalIcon />
              </a>
              <Link href="/register" className="mt-3 block text-center text-[14px] font-medium text-dark-green underline-offset-4 hover:underline">
                Not the right fit? Register for future roles
              </Link>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="mx-auto mt-16 px-6 lg:px-10" style={{ maxWidth: "1480px" }}>
            <h2 className="editorial text-[clamp(1.5rem,2.4vw,2rem)] tracking-[-0.03em] text-ink">Similar jobs</h2>
            <ul className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {related.map((j) => (
                <li key={j.id}>
                  <JobCard job={j} headingLevel="h3" />
                </li>
              ))}
            </ul>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
              <Link href={`/jobs/role/${job.roleSlug}`} className="font-medium text-dark-green hover:underline">All {job.role} jobs →</Link>
              {cityHub && (
                <Link href={cityHub.path} className="font-medium text-dark-green hover:underline">All jobs in {job.city} →</Link>
              )}
              <Link href="/jobs" className="font-medium text-dark-green hover:underline">All open jobs →</Link>
            </p>
          </div>
        )}
      </section>
    </>
  );
}
