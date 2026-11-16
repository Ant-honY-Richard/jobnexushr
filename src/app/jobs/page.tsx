import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { JNIcon } from "@/components/icons/JNIcon";
import { FilterSelect } from "@/components/FilterSelect";
import { SuggestInput } from "@/components/SuggestInput";
import { JsonLd } from "@/components/JsonLd";
import { JobCard } from "@/components/jobs/JobCard";
import { BrowseJobs } from "@/components/jobs/BrowseJobs";
import { POPULAR_LOCATIONS, POPULAR_TITLES } from "@/lib/job-filters";
import { NO_FEE, whatsappLink } from "@/lib/site";
import { facet, filterJobs, getJobs, placeLabel, totalOpenings } from "@/lib/valiro";
import { breadcrumbSchema, jobListSchema } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const jobs = await getJobs();
  const n = totalOpenings(jobs);
  const cities = facet(jobs, (j) => j.city).slice(0, 4).map((c) => c.label).join(", ");
  const roles = facet(jobs, (j) => j.role).slice(0, 4).map((r) => r.label).join(", ");
  return {
    title: n
      ? `Jobs Hiring Now – ${n} Openings in ${facet(jobs, (j) => j.city).slice(0, 3).map((c) => c.label).join(", ")} | Job Nexus HR`
      : "Jobs in Bangalore & India – Warehouse, Delivery, Housekeeping | Job Nexus HR",
    description: n
      ? `Apply for ${n} current openings (${jobs.length} roles) through Job Nexus HR: ${roles} jobs in ${cities}. Salaries shown, freshers welcome where listed, and no fee for candidates — ever.`
      : "Current job openings from Job Nexus HR in Bangalore and across India. Register once and a recruiter calls you when a matching role opens. No fee for candidates.",
    alternates: { canonical: "/jobs" },
  };
}

// Jobs refresh from Valiro every 30 minutes (cached fetch); searches render on request.
export const revalidate = 1800;

/** Typing "Bengaluru" also suggests "… Bangalore" entries (and similar old/new names). */
const PLACE_SUGGEST_ALIASES = { bangalore: ["bengaluru", "blr"], mysuru: ["mysore"], mangaluru: ["mangalore"], hubballi: ["hubli"] };

type SearchParams = Record<string, string | string[] | undefined>;

function param(sp: SearchParams, key: string): string {
  const v = sp[key];
  return (Array.isArray(v) ? v[0] : v)?.trim().slice(0, 100) ?? "";
}

export default async function JobsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const q = param(sp, "q");
  const location = param(sp, "location");
  const role = param(sp, "role");
  const company = param(sp, "company");
  const hasFilters = Boolean(q || location || role || company);

  const all = await getJobs();
  const shown = filterJobs(all, { q, location, role, company });

  // Type-ahead + dropdown options come from the live openings.
  const liveTitles = [...new Set(all.flatMap((j) => [j.role, j.title]))];
  const liveLocations = [...new Set(all.flatMap((j) => (j.remote ? ["Work from home", j.city] : [placeLabel(j), j.city])))];
  const titleSuggestions = [...new Set([...liveTitles, ...POPULAR_TITLES])];
  const locationSuggestions = [...new Set([...liveLocations, ...POPULAR_LOCATIONS])];
  const roleOptions = facet(all, (j) => j.role).map((r) => r.label);
  const companyOptions = facet(all, (j) => j.company).map((c) => c.label);

  return (
    <>
      <JsonLd
        data={[
          jobListSchema("Current openings at Job Nexus HR", all),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Jobs", path: "/jobs" },
          ]),
        ]}
      />
      <PageHero
        index="/ Jobs"
        label="Open roles"
        title={
          <>
            Open roles,
            <br />
            <span className="text-green">real recruiters.</span>
          </>
        }
        description={
          all.length
            ? `${totalOpenings(all)} openings across ${facet(all, (j) => j.city).length} cities right now. Apply in a minute on Valiro — our HR team calls you for the interview. We never charge candidates any fee.`
            : "See current openings — or register once and a recruiter calls you when a matching role opens. We never charge candidates any fee."
        }
        visual={{ asset: "page-jobs", icon: "talent", label: "Open Roles" }}
        swoosh
      />

      <section className="bg-off-white py-12 lg:py-16">
        <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: "1480px" }}>
          {(all.length > 0 || hasFilters) && (
            <>
              {/* Search card — same rounded, icon-led fields as the contact form */}
              <form
                action="/jobs"
                method="get"
                role="search"
                aria-label="Filter jobs"
                className="grid grid-cols-1 gap-4 rounded-[24px] border border-white bg-white p-5 shadow-[0_30px_70px_-40px_rgba(4,46,39,0.45)] sm:grid-cols-2 sm:p-6 lg:grid-cols-[1.4fr_1fr_1fr_0.9fr_auto] lg:items-end lg:p-7"
              >
                <div>
                  <label htmlFor="jobs-q" className="mb-2 block text-[13px] font-medium text-ink">Job title</label>
                  <SuggestInput id="jobs-q" label="Job title" live={liveTitles} name="q" placeholder="e.g. Picker, Housekeeping" defaultValue={q} suggestions={titleSuggestions} icon="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4" emptyHeading="Popular roles" />
                </div>
                <div>
                  <label htmlFor="jobs-location" className="mb-2 block text-[13px] font-medium text-ink">Location</label>
                  <SuggestInput id="jobs-location" label="Location" live={liveLocations} name="location" placeholder="City or area" defaultValue={location} suggestions={locationSuggestions} icon="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-8.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" emptyHeading="Popular locations" aliases={PLACE_SUGGEST_ALIASES} />
                </div>
                <div>
                  <label htmlFor="jobs-role" className="mb-2 block text-[13px] font-medium text-ink">Role</label>
                  <FilterSelect id="jobs-role" name="role" allLabel="All roles" options={roleOptions} defaultValue={role} icon="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 6.5M21 20a6 6 0 0 0-3.5-5.4" />
                </div>
                <div>
                  <label htmlFor="jobs-company" className="mb-2 block text-[13px] font-medium text-ink">Company</label>
                  <FilterSelect id="jobs-company" name="company" allLabel="All companies" options={companyOptions} defaultValue={company} icon="M5 20V4h9v16M14 9h5v11M8 8h3M8 12h3M8 16h3M3 20h18" />
                </div>
                <button
                  type="submit"
                  data-cursor="cta"
                  className="group inline-flex h-[54px] items-center justify-center gap-3 rounded-xl bg-forest px-7 text-[15px] font-semibold text-white transition-colors duration-500 hover:bg-green sm:col-span-2 lg:col-span-1"
                >
                  Search <span className="btn-arrow">→</span>
                </button>
              </form>

              {/* Result summary */}
              <div className="mb-6 mt-6 flex flex-wrap items-center justify-between gap-3" aria-live="polite">
                <p className="text-[14px] font-medium text-ink/75">
                  {shown.length} {shown.length === 1 ? "role" : "roles"} · {totalOpenings(shown)} openings
                  {hasFilters && " matching your search"}
                  <span className="font-normal text-ink/60">
                    {" "}· Apply on Valiro in a minute, or{" "}
                    <Link href="/register" className="text-dark-green underline underline-offset-2">register once</Link> for future roles.
                  </span>
                </p>
                {hasFilters && (
                  <Link href="/jobs" className="py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-dark-green link-underline">
                    Clear filters ×
                  </Link>
                )}
              </div>
            </>
          )}

          {shown.length === 0 ? (
            <div className="relative overflow-hidden rounded-[24px] border border-ink/10 bg-gradient-to-br from-green/[0.07] via-white to-white px-6 py-12 text-center lg:p-16">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green/12 text-[#0E956A]">
                <JNIcon name="candidate" className="h-8 w-8" />
              </span>
              <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-dark-green">
                {hasFilters ? "No matching roles" : "No published listings"}
              </p>
              <h2 className="editorial mt-2 text-[clamp(1.8rem,3vw,2.4rem)] leading-tight tracking-[-0.03em] text-ink">
                {hasFilters ? "Nothing matches that search." : "No roles are listed right now."}
              </h2>
              <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-muted">
                {hasFilters
                  ? "Try fewer filters — or register once and we’ll call you when something matches."
                  : "New roles open as our clients hire. Register once (about 30 seconds) and a recruiter will call you when a role matches."}
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/register"
                  data-cursor="cta"
                  className="group inline-flex items-center justify-center gap-3 rounded-xl bg-forest px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-500 hover:bg-green"
                >
                  Register for jobs <span className="btn-arrow">→</span>
                </Link>
                <a
                  href={whatsappLink("Hi Job Nexus HR, I'm looking for a job. My name is ")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-[15px] font-semibold text-white transition-transform hover:scale-[1.02]"
                >
                  WhatsApp us
                </a>
              </div>
              <p className="mt-6 text-[13px] font-medium text-dark-green">{NO_FEE}</p>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {shown.map((job) => (
                <li key={job.id}>
                  <JobCard job={job} />
                </li>
              ))}
            </ul>
          )}

          {all.length > 0 && <BrowseJobs jobs={all} />}
        </div>
      </section>

      <CTASection
        title="Don't see what fits?"
        subtitle="Register once — we'll call you when a matching role opens. No fee, ever."
        primaryLabel="Register for jobs"
        primaryHref="/register"
      />
    </>
  );
}
