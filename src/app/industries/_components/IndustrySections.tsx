import Link from "next/link";
import type { ReactNode } from "react";
import type { IndustryContent } from "@/content/industries/types";
import { serviceBySlug } from "@/lib/services";
import { getJobs, placeLabel, postedAgo, salaryText, type Job } from "@/lib/valiro";
import { industryOpenings } from "@/lib/industries";
import { IconBadge } from "@/components/icons/JNIcon";
import { Eyebrow, Lead, SectionTitle, Shell, StepsTrack } from "@/components/sections";

/* Sections used only by the industry deep pages. They follow the kit's Shell / Eyebrow / SectionTitle
 * conventions (src/components/sections) so the pages keep the site's rhythm. */

const Tick = () => (
  <span aria-hidden className="mt-[0.45em] h-2 w-2 shrink-0 bg-green" style={{ clipPath: "polygon(30% 0,100% 0,100% 70%,70% 100%,0 100%,0 30%)" }} />
);

/** Roles we staff: the role names in the live feed, then adjacent roles we recruit for. */
export function RolesBlock({ roles }: { roles: IndustryContent["roles"] }) {
  const lists = [roles.hiringNow, roles.alsoRecruit];
  return (
    <Shell tone="tint" id="roles" labelledBy="roles-title">
      <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5">
          <Eyebrow>{roles.eyebrow ?? "/ Roles we staff"}</Eyebrow>
          <SectionTitle id="roles-title">{roles.heading}</SectionTitle>
          {roles.intro && <Lead className="mt-6">{roles.intro}</Lead>}
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
          {lists.map((l) => (
            <div key={l.label}>
              <h3 className="border-b border-ink pb-3 font-label text-[13px] text-dark-green">{l.label}</h3>
              <ul>
                {l.roles.map((r) => (
                  <li key={r} className="flex gap-3 border-b border-rule py-3.5 text-[16px] leading-snug text-ink">
                    <Tick />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

function OpeningCard({ job }: { job: Job }) {
  const salary = salaryText(job);
  return (
    <li>
      <Link
        href={`/jobs/${job.slug}`}
        className="group flex h-full flex-col justify-between gap-5 border border-rule bg-white p-5 transition-colors hover:border-green sm:p-6"
      >
        <span>
          <span className="flex items-start justify-between gap-4">
            <span className="text-[17px] font-semibold leading-snug tracking-[-0.01em] text-ink transition-colors group-hover:text-dark-green">
              {job.title}
            </span>
            <span className="shrink-0 rounded-full bg-green/10 px-2.5 py-1 text-[12px] font-semibold text-dark-green">
              {job.openings} {job.openings === 1 ? "opening" : "openings"}
            </span>
          </span>
          <span className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[14px] text-ink/70">
            <span>{placeLabel(job)}</span>
            <span aria-hidden className="text-ink/30">·</span>
            <span>{job.employmentType}</span>
            {salary && (
              <>
                <span aria-hidden className="text-ink/30">·</span>
                <span className="font-medium text-ink">{salary}</span>
              </>
            )}
          </span>
        </span>
        <span className="flex items-center justify-between font-label text-[13px]">
          <span className="text-muted">{postedAgo(job.datePosted)}</span>
          <span className="text-dark-green">
            View role <span className="btn-arrow inline-block">→</span>
          </span>
        </span>
      </Link>
    </li>
  );
}

/**
 * Up to four current openings from the live feed that match this industry (mapping in lib/industries.ts).
 * Renders nothing when there are none — no empty state. No JobPosting markup here (that lives on /jobs/*).
 */
export async function LiveOpenings({ slug, heading, intro }: { slug: string; heading: ReactNode; intro: ReactNode }) {
  const jobs = industryOpenings(await getJobs(), slug);
  if (!jobs.length) return null;
  return (
    <Shell id="open-now" labelledBy="open-now-title" rule>
      <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-7">
          <Eyebrow>Hiring now</Eyebrow>
          <SectionTitle id="open-now-title">{heading}</SectionTitle>
        </div>
        <Lead className="lg:col-span-4 lg:col-start-9 lg:self-end">{intro}</Lead>
      </div>
      <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-14">
        {jobs.map((j) => (
          <OpeningCard key={j.id} job={j} />
        ))}
      </ul>
      <Link
        href="/jobs"
        className="group mt-8 inline-flex min-h-11 items-center gap-2 border border-ink bg-ink px-6 py-4 text-[15px] font-medium text-off-white transition-colors hover:border-green hover:bg-green hover:text-ink"
      >
        See all open roles <span className="btn-arrow">→</span>
      </Link>
    </Shell>
  );
}

/** "How we staff a site" — ladder (kit), phase board or two tracks, so the three pages don't read as copies. */
export function StaffingBlock({ staffing: s }: { staffing: IndustryContent["staffing"] }) {
  const eyebrow = s.eyebrow ?? "/ How we staff a site";
  if (s.layout === "ladder") return <StepsTrack eyebrow={eyebrow} heading={s.heading} intro={s.intro} steps={s.items} layout="ladder" />;

  const header = (
    <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
      <div className="lg:col-span-7">
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <SectionTitle id="how-we-staff-title" dark>
          {s.heading}
        </SectionTitle>
      </div>
      {s.intro && (
        <Lead dark className="lg:col-span-4 lg:col-start-9 lg:self-end">
          {s.intro}
        </Lead>
      )}
    </div>
  );

  if (s.layout === "phases")
    return (
      <Shell tone="dark" id="how-we-staff" labelledBy="how-we-staff-title">
        {header}
        <ol className="mt-10 grid grid-cols-1 gap-px bg-off-white/15 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {s.items.map((p, i) => (
            <li key={p.tag} className="flex flex-col gap-4 bg-[#0b1a16] p-6 lg:p-8">
              <span className="flex items-center justify-between font-label text-[13px]">
                {p.tag}
                <span className="text-off-white/40">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <h3 className="text-[20px] font-semibold leading-snug tracking-[-0.015em] text-off-white">{p.title}</h3>
              <ul className="space-y-2.5 text-[15px] leading-relaxed text-off-white/70">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-green" />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Shell>
    );

  return (
    <Shell tone="dark" id="how-we-staff" labelledBy="how-we-staff-title">
      {header}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-8">
        {s.tracks.map((t, ti) => (
          <div key={t.title} className="border-t-2 border-green pt-6">
            <p className="font-label text-[13px] text-off-white/50">Track {ti === 0 ? "A" : "B"}</p>
            <h3 className="editorial mt-3 text-[clamp(1.5rem,2.6vw,2.2rem)] leading-[1.05] tracking-[-0.025em] text-off-white">{t.title}</h3>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-off-white/70">{t.body}</p>
            <ol className="mt-6">
              {t.items.map((it, i) => (
                <li key={it} className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-t border-off-white/15 py-4 text-[15px] leading-relaxed text-off-white/85">
                  <span className="font-label text-[13px] text-green">{String(i + 1).padStart(2, "0")}</span>
                  {it}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Shell>
  );
}

/** Which services apply, with descriptive links to the service pages. */
export function ServicesApply({ services }: { services: IndustryContent["services"] }) {
  const items = services.items.map((it) => ({ ...it, svc: serviceBySlug(it.slug) })).filter((it) => it.svc);
  return (
    <Shell id="services" labelledBy="services-title">
      <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-7">
          <Eyebrow>Services that apply</Eyebrow>
          <SectionTitle id="services-title">{services.heading}</SectionTitle>
        </div>
        {services.intro && <Lead className="lg:col-span-4 lg:col-start-9 lg:self-end">{services.intro}</Lead>}
      </div>
      <ul className="mt-10 grid grid-cols-1 border-l border-t border-rule md:grid-cols-2 lg:mt-14">
        {items.map(({ svc, anchor, body }) => (
          <li key={svc!.slug} className="border-b border-r border-rule bg-off-white">
            <Link href={svc!.href} className="group flex h-full gap-5 p-6 lg:p-8">
              <IconBadge name={svc!.icon} size="sm" />
              <span className="min-w-0">
                <span className="flex items-baseline gap-2 text-[18px] font-semibold leading-snug tracking-[-0.015em] text-ink transition-colors group-hover:text-green">
                  {anchor}
                  <span aria-hidden className="btn-arrow font-label text-[14px] text-green">→</span>
                </span>
                <span className="mt-2 block text-[15px] leading-relaxed text-ink/70">{body}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/** Across India: how location shapes hiring — general geography only (never "where we placed people"). */
export function ReachBlock({ reach: b }: { reach: IndustryContent["reach"] }) {
  return (
    <Shell id="across-india" labelledBy="across-india-title" rule>
      <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5">
          <Eyebrow>Across India</Eyebrow>
          <SectionTitle id="across-india-title">{b.heading}</SectionTitle>
        </div>
        <div className="space-y-5 text-[16px] leading-relaxed text-ink/80 lg:col-span-6 lg:col-start-7 lg:pt-4">
          {b.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {b.places && (
            <div className="pt-4">
              {b.placesLabel && <p className="font-label text-[13px] text-muted">{b.placesLabel}</p>}
              <dl className="mt-3 border-t border-ink">
                {b.places.map((p) => (
                  <div key={p.area} className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-rule py-3.5 sm:grid-cols-[11rem_1fr]">
                    <dt className="text-[15px] font-semibold text-ink">{p.area}</dt>
                    <dd className="text-[15px] text-ink/70">{p.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
