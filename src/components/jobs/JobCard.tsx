import Link from "next/link";
import { placeLabel, postedAgo, salaryText, type Job } from "@/lib/valiro";

const Pin = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-8.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
  </svg>
);
const Rupee = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M7 5h10M7 9h10M13 19 7 13h3a4 4 0 0 0 0-8" />
  </svg>
);
const People = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 6.5M21 20a6 6 0 0 0-3.5-5.4" />
  </svg>
);
export const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
);

/** One opening: title → our job page (details, SEO); "Apply on Valiro" → straight to the Valiro job. */
export function JobCard({ job, headingLevel = "h2" }: { job: Job; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const salary = salaryText(job);
  return (
    <article className="group relative rounded-[22px] border border-ink/10 bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-green/40 hover:shadow-[0_24px_50px_-30px_rgba(4,46,39,0.45)] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="min-w-0 flex-1">
          <H className="text-[1.2rem] font-semibold leading-snug tracking-[-0.01em] text-ink sm:text-[1.35rem]">
            <Link href={`/jobs/${job.slug}`} className="transition-colors hover:text-dark-green">
              {job.title}
            </Link>
          </H>
          <p className="mt-1 text-[15px] font-medium text-ink/75">
            {job.company}
            <span className="text-ink/40"> · </span>
            <span className="font-normal text-ink/60">{job.role}</span>
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-green/10 px-3 py-1 text-[12px] font-semibold text-dark-green">
          {job.openings} {job.openings === 1 ? "opening" : "openings"}
        </span>
      </div>

      <ul className="mt-4 flex flex-wrap gap-2 text-[13.5px] text-ink/80">
        <li className="inline-flex items-center gap-1.5 rounded-full bg-ink/[0.04] px-3 py-1.5">
          <Pin />
          {placeLabel(job)}
        </li>
        {salary && (
          <li className="inline-flex items-center gap-1.5 rounded-full bg-ink/[0.04] px-3 py-1.5 font-medium text-ink">
            <Rupee />
            {salary}
          </li>
        )}
        <li className="inline-flex items-center gap-1.5 rounded-full bg-ink/[0.04] px-3 py-1.5">
          <People />
          {job.employmentType}
          {job.education ? ` · ${job.education}` : ""}
        </li>
      </ul>

      {job.summary && <p className="mt-4 line-clamp-2 text-[14.5px] leading-relaxed text-ink/70">{job.summary}</p>}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink/[0.07] pt-4">
        <span className="text-[13px] text-ink/60">{postedAgo(job.datePosted)}</span>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
          <Link
            href={`/jobs/${job.slug}`}
            className="inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-[14px] font-semibold text-dark-green transition-colors hover:bg-green/10"
          >
            View details
          </Link>
          <a
            href={job.applyUrl}
            target="_blank"
            rel="noopener"
            data-job-id={job.id}
            data-job-role={job.role}
            data-job-city={job.city}
            aria-label={`Apply for ${job.title} at ${job.company} on Valiro (opens in a new tab)`}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-5 py-2.5 text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-green"
          >
            Apply on Valiro
            <ExternalIcon />
          </a>
        </div>
      </div>
    </article>
  );
}
