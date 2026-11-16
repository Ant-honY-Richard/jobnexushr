import Link from "next/link";
import { facet, type Job } from "@/lib/valiro";

/** Pluralised role for headings: "Picker" → "Picker", used as "Picker Jobs". */
export const rolePlural = (role: string) => `${role} Jobs`;

/**
 * "Browse by city / role" links — the landing pages Google and AI search can rank for
 * "{role} jobs in {city}" queries. Built from live openings, so there are no empty pages.
 */
export function BrowseJobs({ jobs, title = "Browse jobs" }: { jobs: Job[]; title?: string }) {
  const cities = facet(jobs, (j) => j.city);
  const roles = facet(jobs, (j) => j.role);
  const combos = facet(jobs, (j) => `${j.role}|${j.city}`)
    .filter((c) => c.jobs >= 2)
    .slice(0, 12)
    .map((c) => {
      const [role, city] = c.label.split("|");
      return { ...c, role, city };
    });
  const slug = (s: string) => s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  const Chip = ({ href, label, n }: { href: string; label: string; n: number }) => (
    <li>
      <Link
        href={href}
        className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-[14px] text-ink transition-colors hover:border-green hover:text-dark-green"
      >
        {label}
        <span className="rounded-full bg-green/10 px-2 py-0.5 text-[12px] font-semibold text-dark-green">{n}</span>
      </Link>
    </li>
  );

  return (
    <nav aria-label="Browse jobs by city and role" className="mt-14 rounded-[24px] border border-ink/[0.08] bg-white/70 p-6 lg:p-8">
      <h2 className="editorial text-[clamp(1.5rem,2.4vw,2rem)] leading-tight tracking-[-0.03em] text-ink">{title}</h2>
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div>
          <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">By city</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {cities.map((c) => (
              <Chip key={c.label} href={`/jobs/in/${slug(c.label)}`} label={`Jobs in ${c.label}`} n={c.openings} />
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">By role</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {roles.map((r) => (
              <Chip key={r.label} href={`/jobs/role/${slug(r.label)}`} label={rolePlural(r.label)} n={r.openings} />
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">Popular searches</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {combos.map((c) => (
              <Chip key={c.label} href={`/jobs/role/${slug(c.role)}/${slug(c.city)}`} label={`${c.role} jobs in ${c.city}`} n={c.openings} />
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
