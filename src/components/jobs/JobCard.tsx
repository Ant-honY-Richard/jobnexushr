import Link from "next/link";
import { placeLabel, postedAgo, salaryText, type Job } from "@/lib/valiro";

export const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
);

/** Small line icon drawn by CSS (`.jc-i` + `.jc-pin|rupee|people|ext` in globals.css). */
const I = ({ name }: { name: "pin" | "rupee" | "people" | "ext" }) => <span aria-hidden className={`jc-i jc-${name}`} />;

/**
 * One opening: title → our job page (details, SEO); "Apply on Valiro" → straight to the Valiro job.
 * Styling lives in the `.jc-*` classes in globals.css (same utilities as before) so a page with ~40
 * cards stays small — every element is sent twice (HTML + RSC payload).
 */
export function JobCard({ job, headingLevel = "h2" }: { job: Job; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const salary = salaryText(job);
  return (
    <article className="jc group">
      <div className="jc-head">
        <div className="min-w-0 flex-1">
          <H className="jc-title">
            <Link href={`/jobs/${job.slug}`}>{job.title}</Link>
          </H>
          <p className="jc-co">
            {job.company}
            <span className="text-ink/40"> · </span>
            <span className="font-normal text-ink/60">{job.role}</span>
          </p>
        </div>
        <span className="jc-badge">{`${job.openings} ${job.openings === 1 ? "opening" : "openings"}`}</span>
      </div>

      <ul className="jc-facts">
        <li>
          <I name="pin" />
          {placeLabel(job)}
        </li>
        {salary && (
          <li className="font-medium text-ink">
            <I name="rupee" />
            {salary}
          </li>
        )}
        <li>
          <I name="people" />
          {job.education ? `${job.employmentType} · ${job.education}` : job.employmentType}
        </li>
      </ul>

      {job.summary && <p className="jc-sum">{job.summary}</p>}

      <div className="jc-foot">
        <span className="text-[13px] text-ink/60">{postedAgo(job.datePosted)}</span>
        <div className="jc-actions">
          <Link href={`/jobs/${job.slug}`} className="jc-more">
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
            className="jc-apply"
          >
            Apply on Valiro
            <I name="ext" />
          </a>
        </div>
      </div>
    </article>
  );
}
