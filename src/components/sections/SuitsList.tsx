import Link from "next/link";
import type { ReactNode } from "react";
import type { TextItem } from "@/lib/page-content";
import { industryBySlug } from "@/lib/industries";
import { JNIcon } from "@/components/icons/JNIcon";
import { Eyebrow, Lead, SectionTitle, Shell, type Tone } from "./Shell";

/**
 * "Who it suits" — situations an employer recognises ("You run a warehouse with weekly peaks…"), each
 * optionally linked to its industry page with descriptive anchor text.
 */
export function SuitsList({
  eyebrow = "Who it suits",
  heading,
  intro,
  items,
  tone = "light",
  id = "who-it-suits",
}: {
  eyebrow?: string;
  heading: ReactNode;
  intro?: ReactNode;
  items: (TextItem & { industry?: string })[];
  tone?: Tone;
  id?: string;
}) {
  const dark = tone === "dark";
  return (
    <Shell tone={tone} id={id} labelledBy={`${id}-title`}>
      <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-6">
          <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
          <SectionTitle id={`${id}-title`} dark={dark}>
            {heading}
          </SectionTitle>
        </div>
        {intro && (
          <Lead dark={dark} className="lg:col-span-5 lg:col-start-8 lg:self-end">
            {intro}
          </Lead>
        )}
      </div>
      <ul className={`mt-10 border-t lg:mt-14 ${dark ? "border-off-white/40" : "border-ink"}`}>
        {items.map((it) => {
          const ind = it.industry ? industryBySlug(it.industry) : undefined;
          return (
            <li
              key={it.title}
              className={`grid grid-cols-1 gap-y-3 border-b py-6 lg:grid-cols-12 lg:items-center lg:gap-x-8 lg:py-8 ${dark ? "border-off-white/15" : "border-rule"}`}
            >
              <h3 className={`editorial text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.08] tracking-[-0.025em] lg:col-span-5 ${dark ? "text-off-white" : "text-ink"}`}>
                {it.title}
              </h3>
              <div className={`text-[15px] leading-relaxed lg:col-span-4 ${dark ? "text-off-white/70" : "text-ink/70"}`}>{it.body}</div>
              <div className="lg:col-span-3 lg:justify-self-end">
                {ind && (
                  <Link
                    href={ind.href}
                    className={`group inline-flex min-h-11 items-center gap-3 rounded-full border py-2 pl-2 pr-4 text-[14px] font-medium transition-colors hover:border-green hover:text-green ${
                      dark ? "border-off-white/25 text-off-white" : "border-ink/15 text-ink"
                    }`}
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-green/10">
                      <JNIcon name={ind.icon} className="h-4 w-4" />
                    </span>
                    {ind.name} staffing
                    <span aria-hidden className="btn-arrow">→</span>
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </Shell>
  );
}
