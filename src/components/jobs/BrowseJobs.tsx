import Link from "next/link";
import { cityHubs, roleCityHubs, roleHubs, type Job } from "@/lib/valiro";

/** Pluralised role for headings: "Picker" → "Picker", used as "Picker Jobs". */
export const rolePlural = (role: string) => `${role} Jobs`;

/**
 * "Browse by city / role" links — the landing pages Google and AI search can rank for
 * "{role} jobs in {city}" queries. Built from the same hub rules as the pages themselves
 * (lib/valiro.ts cityHubs/roleHubs/roleCityHubs), so every link is a live page and every live
 * hub is linked from /jobs (click depth 2 from the home page).
 */
export function BrowseJobs({ jobs, title = "Browse jobs" }: { jobs: Job[]; title?: string }) {
  const cities = cityHubs(jobs);
  const roles = roleHubs(jobs);
  const combos = roleCityHubs(jobs);

  const Chip = ({ href, label, n }: { href: string; label: string; n: number }) => (
    <li>
      {/* .jb-chip in globals.css (repeated dozens of times on /jobs) */}
      <Link href={href} className="jb-chip">
        {label}
        <span>{n}</span>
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
              <Chip key={c.path} href={c.path} label={`Jobs in ${c.label}`} n={c.openings} />
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">By role</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {roles.map((r) => (
              <Chip key={r.path} href={r.path} label={rolePlural(r.label)} n={r.openings} />
            ))}
          </ul>
        </div>
        {combos.length > 0 && (
          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">Popular searches</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {combos.map((c) => (
                <Chip key={c.path} href={c.path} label={`${c.role} jobs in ${c.city}`} n={c.openings} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
