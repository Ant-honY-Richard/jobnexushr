import Link from "next/link";
import { cityHubs, getJobs, totalOpenings, type Hub } from "@/lib/valiro";

/**
 * "Where we're hiring now" (design refresh 2026-11-20): the home page's one dark section and its proof of
 * pan-India reach. Every figure comes from the live job feed (lib/valiro.ts, ISR every 30 min), so
 * nothing here is a claim we can't show. Each row links to that city's job hub. Renders nothing if the
 * feed is empty, rather than an empty board.
 */

/** The roles with the most openings in a city, biggest first. */
function topRoles(hub: Hub, n: number) {
  const byRole = new Map<string, number>();
  for (const j of hub.jobs) {
    const open = j.cities.length > 1 ? j.openingsByCity[hub.label] ?? 0 : j.openings;
    byRole.set(j.role, (byRole.get(j.role) ?? 0) + open);
  }
  const roles = [...byRole.entries()].sort((a, b) => b[1] - a[1]).map(([r]) => r);
  return { shown: roles.slice(0, n), more: Math.max(0, roles.length - n) };
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export async function HiringBoard() {
  const jobs = await getJobs();
  const hubs = cityHubs(jobs);
  if (hubs.length === 0) return null;
  const openings = totalOpenings(jobs);

  return (
    <section aria-labelledby="board-title" className="on-dark relative bg-[#0b1a16] py-16 text-off-white lg:py-24">
      <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: "1480px" }}>
        <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
          <h2 id="board-title" className="editorial text-[clamp(2rem,4.2vw,3.75rem)] text-off-white lg:col-span-6">
            Where we&apos;re hiring right now.
          </h2>
          <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="flex items-center gap-2.5 font-label text-[15px] text-off-white">
              <span aria-hidden className="h-2 w-2 shrink-0 bg-[#e9a23b]" />
              {plural(openings, "opening", "openings")} in {plural(hubs.length, "city", "cities")}, live from our job listings
            </p>
            <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-off-white/70">
              We place people with employers across India, and these are the roles open today. The list updates through
              the day as positions are filled and new ones come in.
            </p>
          </div>
        </div>

        <div className="mt-10 lg:mt-14">
          {/* column heads, wide screens only */}
          <div aria-hidden className="hidden grid-cols-[minmax(0,3fr)_minmax(0,6fr)_minmax(0,1.4fr)_minmax(0,2fr)] gap-x-8 border-b border-off-white/20 pb-3 font-label text-[13px] text-off-white/50 md:grid">
            <span>City</span>
            <span>Roles with the most openings</span>
            <span className="text-right">Openings</span>
            <span />
          </div>
          <ul>
            {hubs.map((h) => {
              const { shown, more } = topRoles(h, 3);
              return (
                <li key={h.slug} className="border-b border-off-white/15">
                  <Link
                    href={h.path}
                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1.5 py-5 outline-offset-[-2px] transition-colors hover:bg-white/[0.04] focus-visible:bg-white/[0.04] md:grid-cols-[minmax(0,3fr)_minmax(0,6fr)_minmax(0,1.4fr)_minmax(0,2fr)] md:gap-x-8 md:py-6"
                  >
                    <span className="font-label text-[24px] font-semibold leading-tight tracking-[-0.01em] text-off-white md:text-[28px]">
                      {h.label}
                    </span>
                    <span className="order-3 col-span-2 text-[15px] leading-snug text-off-white/70 md:order-none md:col-span-1">
                      {shown.join(", ")}
                      {more > 0 && <span className="text-off-white/50"> and {plural(more, "other role", "other roles")}</span>}
                    </span>
                    <span className="text-right font-label text-[24px] font-semibold tabular-nums text-off-white md:text-[28px]">
                      {h.openings}
                      <span className="sr-only"> openings</span>
                    </span>
                    <span className="order-4 col-span-2 text-[14px] font-medium text-green underline decoration-green/0 underline-offset-4 transition-colors group-hover:decoration-green md:order-none md:col-span-1 md:text-right">
                      See jobs in {h.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-4 text-[15px] text-off-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>Hiring in a city that isn&apos;t listed? We recruit wherever your sites are.</p>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center font-semibold text-off-white underline decoration-green underline-offset-4 hover:text-green"
          >
            Tell us where you&apos;re hiring
          </Link>
        </div>
      </div>
    </section>
  );
}
