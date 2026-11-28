import Link from "next/link";
import { Lead, SectionTitle, Shell } from "@/components/sections";

/**
 * The differentiator — retention over volume — shown as process, not statistics. A ledger read along the
 * life of a placement: when it happens → what we do → why it matters. Server-rendered, no interaction.
 */
const CHECKPOINTS = [
  {
    when: "Before the offer",
    title: "Screened against the actual work",
    body: "We match each person to the real job: the tasks, the shift pattern, the site and the journey to get there. Not just keywords on a CV.",
  },
  {
    when: "Before day one",
    title: "Verified before they arrive",
    body: "Identity and documents are checked as a step in hiring, before anyone is placed at your site.",
  },
  {
    when: "First weeks",
    title: "Check-ins while it matters most",
    body: "We stay in touch with new starters and their supervisors through the first weeks, when early exits usually happen, so problems surface while they can still be fixed.",
  },
  {
    when: "Throughout",
    title: "One account manager",
    body: "One person you call about staffing, attendance or pay. You never have to explain your site to someone new.",
  },
  {
    when: "If someone leaves",
    title: "A replacement term in your contract",
    body: "How a replacement works is agreed in the contract before work starts, so nobody has to negotiate it on a bad day.",
  },
];

export function WhyPeopleStay() {
  return (
    <Shell tone="tint" id="why-people-stay" labelledBy="why-title" className="overflow-hidden">
      <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-4">
          <div>
            <SectionTitle id="why-title">
              Retention over volume. Here&apos;s how.
            </SectionTitle>
            <Lead className="mt-6">
              Filling a seat is the easy part. Keeping it filled depends on what happens before the offer and in the first
              weeks after it.
            </Lead>
            <p className="mt-8 max-w-sm border-l-2 border-green pl-4 text-[15px] leading-relaxed text-ink/75">
              You won&apos;t find retention percentages here. We would rather show you the process than print a number we
              can&apos;t yet prove.
            </p>
          </div>
        </div>

        <ol className="relative lg:col-span-7 lg:col-start-6">
          {/* the life of a placement, as one line from the offer onwards */}
          <span aria-hidden className="absolute bottom-10 left-[7px] top-3 w-px bg-green/30" />
          {CHECKPOINTS.map((c) => (
            <li key={c.title} className="group relative grid grid-cols-[15px_1fr] gap-x-5 pb-9 last:pb-6 sm:gap-x-8 lg:pb-11">
              <span
                aria-hidden
                className="relative z-10 mt-[3px] h-[15px] w-[15px] bg-green ring-4 ring-[#EEF5F1]"
                style={{ clipPath: "polygon(30% 0,100% 0,100% 70%,70% 100%,0 100%,0 30%)" }}
              />
              <div className="sm:grid sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-x-8">
                <div>
                  <p className="font-label text-[14px] text-dark-green">{c.when}</p>
                  <h3 className="mt-2 text-[19px] font-semibold leading-snug tracking-[-0.015em] text-ink lg:text-[22px]">{c.title}</h3>
                </div>
                <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink/70 sm:mt-7">{c.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="-mt-4 border-t border-rule pt-6 lg:col-span-7 lg:col-start-6">
          <Link
            href="/insights/reduce-early-attrition-warehouse-hires"
            className="group inline-flex min-h-11 items-center gap-3 text-[15px] font-semibold text-ink underline decoration-green/50 underline-offset-4 transition-colors hover:text-dark-green"
          >
            Read: why warehouse hires leave in the first 30 days
          </Link>
        </div>
      </div>
    </Shell>
  );
}
