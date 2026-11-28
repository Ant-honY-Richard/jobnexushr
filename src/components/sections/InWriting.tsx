import type { ReactNode } from "react";
import type { TextItem } from "@/lib/page-content";
import { Eyebrow, Lead, SectionTitle, Shell, type Tone } from "./Shell";

/**
 * "What you get in writing" — heading on the left, a paper "agreement sheet" on the right: chamfered
 * corner, ruled checklist and a signature line. Optional `clientKeeps` panel lists what stays with the
 * client (general terms only, never legal advice). No numbers, no licence claims.
 */
export function InWriting({
  eyebrow = "In writing",
  heading,
  intro,
  items,
  note,
  clientKeeps,
  tone = "tint",
  id = "in-writing",
}: {
  eyebrow?: string;
  heading: ReactNode;
  intro?: ReactNode;
  items: TextItem[];
  note?: ReactNode;
  clientKeeps?: { heading: string; items: string[]; note?: ReactNode };
  tone?: Tone;
  id?: string;
}) {
  const dark = tone === "dark";
  return (
    <Shell tone={tone} id={id} labelledBy={`${id}-title`}>
      <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5">
          <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
          <SectionTitle id={`${id}-title`} dark={dark}>
            {heading}
          </SectionTitle>
          {intro && <Lead dark={dark} className="mt-6">{intro}</Lead>}

          {clientKeeps && (
            <div className={`mt-10 border-l-2 border-green pl-5 ${dark ? "text-off-white" : "text-ink"}`}>
              <h3 className="text-[17px] font-semibold tracking-[-0.01em]">{clientKeeps.heading}</h3>
              <ul className={`mt-3 space-y-2 text-[15px] leading-relaxed ${dark ? "text-off-white/75" : "text-ink/75"}`}>
                {clientKeeps.items.map((c) => (
                  <li key={c} className="flex gap-3">
                    <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-current opacity-50" />
                    {c}
                  </li>
                ))}
              </ul>
              {clientKeeps.note && <p className={`mt-4 text-[13px] leading-relaxed ${dark ? "text-off-white/55" : "text-muted"}`}>{clientKeeps.note}</p>}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div
            className="relative bg-white px-6 pb-8 pt-7 text-ink shadow-[0_40px_80px_-50px_rgba(4,46,39,0.55)] sm:px-10 sm:pb-10 sm:pt-9"
            style={{ clipPath: "polygon(0 0, calc(100% - 44px) 0, 100% 44px, 100% 100%, 0 100%)" }}
          >
            <span aria-hidden className="absolute right-0 top-0 h-11 w-11 bg-green" style={{ clipPath: "polygon(0 0, 100% 100%, 0 100%)" }} />
            <div className="flex items-center justify-between border-b border-ink pb-4 pr-10">
              <span className="font-label text-[12px] text-muted">Agreement · before work starts</span>
              <span className="font-label text-[12px] text-dark-green">Job Nexus HR</span>
            </div>
            <ol>
              {items.map((it, i) => (
                <li key={it.title} className="grid grid-cols-[1.75rem_1fr] gap-x-4 border-b border-rule py-5">
                  <span aria-hidden className="mt-0.5 grid h-6 w-6 place-items-center border border-green text-green">
                    <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M2.5 6.5 5 9l4.5-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold leading-snug tracking-[-0.01em] lg:text-[17px]">
                      <span className="sr-only">{i + 1}. </span>
                      {it.title}
                    </h3>
                    <div className="mt-1 text-[14px] leading-relaxed text-ink/70 lg:text-[15px]">{it.body}</div>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex items-end justify-between gap-6">
              <div className="flex-1">
                <span aria-hidden className="block h-px w-full max-w-[14rem] bg-ink/40" />
                <span className="mt-2 block font-label text-[12px] text-muted">Signed by both sides</span>
              </div>
              <span aria-hidden className="font-script text-[1.6rem] leading-none text-green">agreed</span>
            </div>
          </div>
          {note && <p className={`mt-5 text-[13px] leading-relaxed ${dark ? "text-off-white/60" : "text-muted"}`}>{note}</p>}
        </div>
      </div>
    </Shell>
  );
}
