import type { ReactNode } from "react";
import type { TextItem } from "@/lib/page-content";
import { Eyebrow, Lead, SectionTitle, Shell, type Tone } from "./Shell";

/**
 * "The problem" — heading and lead on the left (sticky on desktop), 3–4 numbered pain points on the
 * right, each on its own rule with a green tick-mark gutter.
 */
export function ProblemBlock({
  eyebrow = "The problem",
  heading,
  lead,
  points,
  tone = "light",
  id = "problem",
}: {
  eyebrow?: string;
  heading: ReactNode;
  lead?: ReactNode;
  points: TextItem[];
  tone?: Tone;
  id?: string;
}) {
  const dark = tone === "dark";
  return (
    <Shell tone={tone} id={id} labelledBy={`${id}-title`}>
      <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
            <SectionTitle id={`${id}-title`} dark={dark}>
              {heading}
            </SectionTitle>
            {lead && <Lead dark={dark} className="mt-6">{lead}</Lead>}
          </div>
        </div>
        <ol className="lg:col-span-6 lg:col-start-7">
          {points.map((p) => (
            <li
              key={p.title}
              className={`grid grid-cols-[1.5rem_1fr] gap-x-4 border-t py-7 last:border-b sm:grid-cols-[2.5rem_1fr] lg:py-9 ${
                dark ? "border-off-white/15" : "border-rule"
              }`}
            >
              {/* Not a sequence, so no numbers: a short green rule marks each point. */}
              <span aria-hidden className="mt-[0.8rem] h-[2px] w-6 bg-green" />
              <div>
                <h3 className={`text-[19px] font-semibold leading-snug tracking-[-0.015em] lg:text-[21px] ${dark ? "text-off-white" : "text-ink"}`}>
                  {p.title}
                </h3>
                <div className={`mt-2 text-[15px] leading-relaxed ${dark ? "text-off-white/70" : "text-ink/70"}`}>{p.body}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Shell>
  );
}
