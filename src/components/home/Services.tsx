import Link from "next/link";
import { SERVICES } from "@/lib/services";
import { Lead, SectionTitle, Shell } from "@/components/sections";

/**
 * The six services (lib/services.ts) as a ruled index (design refresh 2026-11-20): one row per service,
 * name and one-line summary on the left, what it covers on the right. The whole row is the link, so the
 * anchor text describes the destination. No cards, no icons: the list reads like a contents page.
 */
export function Services() {
  return (
    <Shell id="services" labelledBy="services-title">
      <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
        <SectionTitle id="services-title" className="lg:col-span-6">
          Six services, one account manager.
        </SectionTitle>
        <Lead className="lg:col-span-5 lg:col-start-8 lg:self-end">
          Use one or combine several. Whichever you choose, the same person looks after your account from the brief
          onwards, in every city you hire in.
        </Lead>
      </div>

      <ul className="mt-10 border-t border-ink/80 lg:mt-14">
        {SERVICES.map((s) => (
          <li key={s.slug} className="border-b border-rule">
            <Link
              href={s.href}
              className="group grid grid-cols-1 gap-y-2 py-6 outline-offset-[-2px] transition-colors hover:bg-[#EEF5F1]/60 focus-visible:bg-[#EEF5F1]/60 md:grid-cols-12 md:gap-x-8 md:px-3 md:py-8"
            >
              <span className="md:col-span-5">
                <span className="block text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink transition-colors group-hover:text-dark-green lg:text-[26px]">
                  {s.name}
                </span>
                <span className="mt-1.5 block font-label text-[14px] text-dark-green">{s.short}</span>
              </span>
              <span className="max-w-[62ch] text-[15px] leading-relaxed text-ink/70 md:col-span-7 lg:text-[16px]">{s.body}</span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-8 flex flex-col gap-1 text-[15px] text-muted sm:flex-row sm:items-center sm:gap-3">
        <span>Not sure which one fits your situation?</span>
        <Link href="/staffing" className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-green/50 underline-offset-4 hover:text-dark-green">
          Compare our staffing services
        </Link>
      </p>
    </Shell>
  );
}
