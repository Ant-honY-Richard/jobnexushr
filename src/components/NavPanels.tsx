import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { JNIcon } from "./icons/JNIcon";
import { SERVICES } from "@/lib/services";
import { INDUSTRY_PAGES, OTHER_SECTORS, OTHER_SECTORS_HREF } from "@/lib/industries";

/*
 * Navigation content rendered on the SERVER and handed to the client Navbar as props (2026-11-17), so the
 * service/industry data, the 35-icon set and the logo vector stay out of the shared client JS bundle.
 * Links here have no click handlers: NavbarClient closes its panels/menu by event delegation.
 */

/** Desktop mega panel for Services: photo + intro card · six services in two columns · partner card. */
export function ServicesPanel() {
  const cols = [SERVICES.slice(0, 3), SERVICES.slice(3)];
  return (
    <div className="grid grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)_250px] gap-3 rounded-[22px] border border-rule bg-white p-3 shadow-[0_30px_70px_-30px_rgba(4,46,39,0.35)] 2xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1.1fr)_minmax(0,0.62fr)]">
      {/* Intro card with photo */}
      <div className="relative flex min-h-[300px] overflow-hidden rounded-2xl bg-green/[0.07]">
        {/* Wide screens: the supplied artwork fills the card (photo + curve on the left, mint on the right) */}
        <Image
          src="/visuals/menu-services-team.webp"
          alt="Job Nexus HR team members smiling together around a laptop"
          fill
          sizes="560px"
          className="hidden object-cover object-right 2xl:block"
        />
        <div className="relative flex flex-1 flex-col justify-center px-7 py-8 2xl:ml-auto 2xl:w-[43%] 2xl:flex-none 2xl:pl-0 2xl:pr-5">
          <p className="flex items-center gap-3 text-[13px] font-medium text-ink/75">
            <span className="h-px w-6 bg-green" aria-hidden />
            Our services
          </p>
          <p className="editorial mt-4 text-[1.5rem] leading-[1.12] tracking-[-0.025em] text-ink 2xl:text-[clamp(1.35rem,1.35vw,1.7rem)]">
            Building a
            <br />
            stronger workforce
            <br />
            together.
          </p>
          <Link
            href="/staffing"
            className="group mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-ink/70 px-5 py-2.5 text-[14px] font-medium text-ink transition-colors hover:border-green hover:bg-green hover:text-white"
          >
            Explore all services <span className="btn-arrow">→</span>
          </Link>
        </div>
      </div>

      {/* Services — two columns with a divider */}
      <div className="grid grid-cols-2 items-center py-4">
        {cols.map((col, ci) => (
          <ul key={ci} className={cn("space-y-1 px-3", ci === 1 && "border-l border-rule")}>
            {col.map((s) => (
              <li key={s.slug}>
                <Link
                  href={s.href}
                  className="group flex items-center gap-4 rounded-xl px-3 py-3.5 transition-colors hover:bg-green/[0.06]"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-green/10 text-ink transition-colors group-hover:bg-green group-hover:text-white">
                    <JNIcon name={s.icon} className="h-6 w-6 group-hover:[&_.jn-accent]:stroke-white group-hover:[&_.jn-accent-fill]:fill-white" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold leading-snug text-ink transition-colors group-hover:text-green">
                      {s.name}
                    </span>
                    <span className="mt-0.5 block text-[13px] leading-snug text-muted">{s.short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>

      {/* Partner card */}
      <div className="relative hidden flex-col justify-center overflow-hidden rounded-2xl bg-gradient-to-br xl:flex from-green/[0.12] via-green/[0.05] to-white px-7 py-8">
        {/* decorative linework + green sweep on the right edge */}
        <svg aria-hidden viewBox="0 0 200 300" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
          <path d="M120 0 L200 70" stroke="rgba(14,149,106,0.25)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d="M200 160 L130 300" stroke="rgba(14,149,106,0.25)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d="M200 40 C 175 90, 170 150, 200 210 Z" fill="#0E956A" />
        </svg>
        <span className="relative text-green">
          <svg viewBox="0 0 40 40" className="h-11 w-11" aria-hidden>
            <rect x="5" y="24" width="6" height="11" rx="1.2" fill="currentColor" />
            <rect x="15" y="18" width="6" height="17" rx="1.2" fill="currentColor" />
            <rect x="25" y="11" width="6" height="24" rx="1.2" fill="currentColor" />
            <path d="M5 17 L15 10 L22 13 L33 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M28 5 H33 V10" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="editorial relative mt-5 pr-6 text-[1.45rem] leading-[1.12] tracking-[-0.025em] text-ink 2xl:text-[1.6rem]">
          Your partner
          <br />
          in people success
        </p>
        <p className="relative mt-3 pr-6 text-[14px] leading-relaxed text-ink/70">
          Hire, pay and support your workforce — with one account manager.
        </p>
        <Link
          href="/contact"
          className="group relative mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-[14px] font-medium text-off-white transition-colors hover:bg-green"
        >
          Talk to us <span className="btn-arrow">→</span>
        </Link>
      </div>
    </div>
  );
}

/**
 * Desktop Industries panel (2026-11-18, owner artwork; card rebuilt like Services 2026-11-20): cut-out photo card on the left, the
 * three industry pages as photo cards, and the sectors without their own page as a small photo row that
 * links to the "other sectors" list on /industries.
 */
export function IndustriesPanel() {
  return (
    <div className="grid grid-cols-[240px_minmax(0,1fr)] gap-3 rounded-[22px] border border-rule bg-white p-3 shadow-[0_30px_70px_-30px_rgba(4,46,39,0.35)] xl:grid-cols-[280px_minmax(0,1fr)] 2xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.6fr)]">
      {/* Intro card, built like the Services card: on wide screens the composed artwork (curved cut-out photo on
          the left, mint on the right) fills the card and the text sits on the mint side. */}
      <div className="relative flex min-h-[300px] overflow-hidden rounded-2xl bg-green/[0.07]">
        <Image
          src="/visuals/menu-industries-cutout.webp"
          alt="A smiling account lead holding a tablet, with a colleague and a warehouse team with a forklift behind her"
          fill
          sizes="560px"
          className="hidden object-cover object-right 2xl:block"
        />
        <div className="relative flex flex-1 flex-col justify-center px-7 py-8 2xl:ml-auto 2xl:w-[43%] 2xl:flex-none 2xl:pl-0 2xl:pr-5">
          <p className="flex items-center gap-3 text-[13px] font-medium text-ink/75">
            <span className="h-px w-6 bg-green" aria-hidden />
            Industries
          </p>
          <p className="editorial mt-4 text-[1.5rem] leading-[1.12] tracking-[-0.025em] text-ink 2xl:text-[clamp(1.35rem,1.35vw,1.7rem)]">
            Staffing for the work
            <br />
            India runs on.
          </p>
          <Link
            href="/industries"
            className="group mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-ink/70 px-5 py-2.5 text-[14px] font-medium text-ink transition-colors hover:border-green hover:bg-green hover:text-white"
          >
            All industries <span className="btn-arrow">→</span>
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-3 p-2">
        {/* The three industry pages */}
        <ul className="grid grid-cols-3 gap-3">
          {INDUSTRY_PAGES.map((ind) => (
            <li key={ind.slug}>
              <Link
                href={ind.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-rule transition-colors hover:border-green/50 hover:bg-green/[0.05]"
              >
                <span className="relative block aspect-[16/10] overflow-hidden bg-green/[0.07]">
                  <Image
                    src={ind.image.src}
                    alt={ind.image.alt}
                    fill
                    sizes="(min-width: 1536px) 260px, 200px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </span>
                <span className="block p-4">
                  <span className="block text-[15px] font-semibold leading-snug text-ink transition-colors group-hover:text-green">{ind.name}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-muted">{ind.short}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Sectors without their own page */}
        <div className="flex flex-wrap items-center gap-2 border-t border-rule pt-3">
          <span className="mr-2 font-label text-[12px] text-muted">Also recruiting for</span>
          {OTHER_SECTORS.map((sec) => (
            <Link
              key={sec.name}
              href={OTHER_SECTORS_HREF}
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-rule py-1 pl-1 pr-4 text-[13px] font-medium text-ink transition-colors hover:border-green/50 hover:text-green"
            >
              <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full">
                <Image src={sec.image.src} alt="" fill sizes="36px" className="object-cover" />
              </span>
              {sec.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Mobile menu: the expanded list under "Services" or "Industries". */
export function MobileGroupLinks({ group }: { group: "services" | "industries" }) {
  const links =
    group === "services"
      ? SERVICES.map((s) => ({ key: s.slug, href: s.href, icon: s.icon, image: undefined, name: s.name, short: s.short }))
      : INDUSTRY_PAGES.map((i) => ({ key: i.slug, href: i.href, icon: i.icon, image: i.image, name: i.name, short: i.short }));
  return (
    <>
      {links.map((s) => (
        <li key={s.key}>
          <Link href={s.href} className="flex min-h-11 items-center gap-3 rounded-xl px-1 py-2.5">
            {s.image ? (
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-green/10">
                <Image src={s.image.src} alt="" fill sizes="44px" className="object-cover" />
              </span>
            ) : (
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-green/10">
                <JNIcon name={s.icon} className="h-5 w-5" />
              </span>
            )}
            <span>
              <span className="block text-[15px] font-medium text-ink">{s.name}</span>
              <span className="block text-[13px] text-muted">{s.short}</span>
            </span>
          </Link>
        </li>
      ))}
      {group === "industries" && (
        <li className="pt-2">
          <span className="block px-1 font-label text-[12px] text-muted">Also recruiting for</span>
          <span className="mt-2 flex flex-wrap gap-2">
            {OTHER_SECTORS.map((sec) => (
              <Link
                key={sec.name}
                href={OTHER_SECTORS_HREF}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-rule py-1 pl-1 pr-3.5 text-[13px] font-medium text-ink"
              >
                <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full">
                  <Image src={sec.image.src} alt="" fill sizes="32px" className="object-cover" />
                </span>
                {sec.name}
              </Link>
            ))}
          </span>
        </li>
      )}
      <li className="pb-4 pt-2">
        <Link
          href={group === "services" ? "/staffing" : "/industries"}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-green px-4 py-2.5 text-[13px] font-medium text-white"
        >
          {group === "services" ? "Explore all services" : "All industries"} →
        </Link>
      </li>
    </>
  );
}
