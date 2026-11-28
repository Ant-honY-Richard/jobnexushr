import type { ReactNode } from "react";
import type { TextItem } from "@/lib/page-content";
import { Eyebrow, Lead, SectionTitle, Shell, type Tone } from "./Shell";

/**
 * "How it runs". Two layouts so neighbouring pages don't read as copies:
 * - "rail" (default): numbered nodes on one line across the page on desktop; a vertical rail on phones.
 * - "ladder": sticky heading on the left, tall numbered rows on the right.
 * Default surface is dark (use it for one of the page's ≤ 2 dark sections).
 */
export function StepsTrack({
  eyebrow = "How it runs",
  heading,
  intro,
  steps,
  layout = "rail",
  tone = "dark",
  id = "how-it-runs",
}: {
  eyebrow?: string;
  heading: ReactNode;
  intro?: ReactNode;
  steps: TextItem[];
  layout?: "rail" | "ladder";
  tone?: Tone;
  id?: string;
}) {
  const dark = tone === "dark";
  const line = dark ? "bg-off-white/20" : "bg-rule";
  const text = dark ? "text-off-white" : "text-ink";
  const body = dark ? "text-off-white/70" : "text-ink/70";

  if (layout === "ladder") {
    return (
      <Shell tone={tone} id={id} labelledBy={`${id}-title`}>
        <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
              <SectionTitle id={`${id}-title`} dark={dark}>
                {heading}
              </SectionTitle>
              {intro && <Lead dark={dark} className="mt-6">{intro}</Lead>}
            </div>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {steps.map((s, i) => (
              <li key={s.title} className={`grid grid-cols-[auto_1fr] gap-x-5 border-t py-7 sm:gap-x-8 lg:py-10 ${dark ? "border-off-white/15" : "border-rule"}`}>
                <span className="editorial w-[2.2ch] text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.85] tracking-[-0.05em] text-green">{i + 1}</span>
                <div>
                  <h3 className={`text-[19px] font-semibold leading-snug tracking-[-0.015em] lg:text-[22px] ${text}`}>{s.title}</h3>
                  <div className={`mt-2 max-w-xl text-[15px] leading-relaxed ${body}`}>{s.body}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Shell>
    );
  }

  const cols = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5", 6: "lg:grid-cols-6" }[steps.length] ?? "lg:grid-cols-5";
  return (
    <Shell tone={tone} id={id} labelledBy={`${id}-title`}>
      <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-7">
          <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
          <SectionTitle id={`${id}-title`} dark={dark}>
            {heading}
          </SectionTitle>
        </div>
        {intro && (
          <Lead dark={dark} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            {intro}
          </Lead>
        )}
      </div>
      <ol className={`relative mt-10 grid grid-cols-1 lg:mt-16 lg:gap-x-8 ${cols}`}>
        <span aria-hidden className={`absolute left-0 right-0 top-[15px] hidden h-px lg:block ${line}`} />
        <span aria-hidden className={`absolute bottom-4 left-[15px] top-4 w-px lg:hidden ${line}`} />
        {steps.map((s, i) => {
          const last = i === steps.length - 1;
          return (
            <li key={s.title} className="relative grid grid-cols-[2rem_1fr] gap-x-5 pb-9 last:pb-0 lg:block lg:pb-0">
              <span
                className={`relative z-10 grid h-8 w-8 place-items-center rounded-full border font-label text-[13px] ${
                  last ? "border-green bg-green text-ink" : dark ? "border-green bg-[#0b1a16] text-green" : "border-green bg-off-white text-dark-green"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="lg:mt-7 lg:pr-2">
                <h3 className={`text-[18px] font-semibold leading-snug tracking-[-0.015em] ${text}`}>{s.title}</h3>
                <div className={`mt-2 text-[15px] leading-relaxed ${body}`}>{s.body}</div>
              </div>
            </li>
          );
        })}
      </ol>
    </Shell>
  );
}
