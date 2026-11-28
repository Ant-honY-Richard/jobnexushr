import type { ReactNode } from "react";
import { CONTACT } from "@/lib/site";
import { QuickEnquiryForm } from "./QuickEnquiryForm";
import { Eyebrow, Lead, SectionTitle, Shell, type Tone } from "./Shell";

const NEXT = [
  "A person reads it — no auto-replies.",
  "We reply within one business day to understand the roles.",
  "You get a clear proposal, with the terms written down before anyone starts.",
];

/**
 * Closing enquiry block for service and industry pages: copy + "what happens next" on the left, the short
 * form on the right (white card with the brand chamfer). `service` (slug from lib/services.ts)
 * pre-selects "What do you need" and tags the analytics events.
 */
export function QuickEnquiry({
  service,
  page,
  eyebrow = "Quick enquiry",
  heading = (
    <>
      Tell us what
      <br />
      you need.
    </>
  ),
  intro = "Your name, company and phone are all we need to start. Add the roles and rough numbers if you have them — we'll take it from there.",
  tone = "tint",
  id = "enquiry",
}: {
  service?: string;
  /** Page path or name, sent with the enquiry so we know where it came from. */
  page: string;
  eyebrow?: string;
  heading?: ReactNode;
  intro?: ReactNode;
  tone?: Tone;
  id?: string;
}) {
  return (
    <Shell tone={tone} id={id} labelledBy={`${id}-title`}>
      <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionTitle id={`${id}-title`} className="text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.96]">
            {heading}
          </SectionTitle>
          <Lead className="mt-6">{intro}</Lead>
          <ol className="mt-10 space-y-4">
            {NEXT.map((n, i) => (
              <li key={n} className="flex gap-4 text-[15px] leading-relaxed text-ink/80">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-green/50 bg-white font-label text-[13px] text-dark-green">
                  {i + 1}
                </span>
                <span className="pt-0.5">{n}</span>
              </li>
            ))}
          </ol>
          <a
            href={`tel:${CONTACT.tel}`}
            className="group mt-10 inline-flex min-h-11 items-center gap-3 text-[16px] font-semibold text-ink transition-colors hover:text-green"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-green/15 text-dark-green transition-colors group-hover:bg-green group-hover:text-white">
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M6.6 3.5h2.6l1.3 3.6-1.8 1.2a11 11 0 0 0 5 5l1.2-1.8 3.6 1.3v2.6a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
              </svg>
            </span>
            <span>
              <span className="block font-label text-[12px] font-normal text-muted">Or call</span>
              {CONTACT.phone}
            </span>
          </a>
        </div>

        <div className="relative lg:col-span-7">
          <span aria-hidden className="absolute -right-2 -top-2 hidden h-24 w-24 bg-green sm:block" style={{ clipPath: "polygon(0 0,100% 0,100% 100%)" }} />
          <div className="relative border border-rule shadow-[0_40px_90px_-50px_rgba(4,46,39,0.5)]">
            <QuickEnquiryForm service={service} page={page} />
          </div>
        </div>
      </div>
    </Shell>
  );
}
