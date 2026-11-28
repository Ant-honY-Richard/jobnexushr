import type { ReactNode } from "react";
import { CHAMFER } from "@/components/icons/JNIcon";
import { Eyebrow, Lead, SectionTitle, Shell, type Tone } from "./Shell";

export type Variant = { id: string; tag: string; title: string; body: ReactNode; points: string[] };

/**
 * Sub-models of one service shown side by side (e.g. temporary and seasonal staffing). Each card has its
 * own `id` anchor so the menu, FAQs or other pages can link to it. Cards: white sheet, chamfer corner tab.
 */
export function VariantCards({
  eyebrow = "Variations",
  heading,
  intro,
  items,
  tone = "light",
  id = "variants",
}: {
  eyebrow?: string;
  heading: ReactNode;
  intro?: ReactNode;
  items: Variant[];
  tone?: Tone;
  id?: string;
}) {
  const dark = tone === "dark";
  return (
    <Shell tone={tone} id={id} labelledBy={`${id}-title`} rule={tone === "light"}>
      <div className="max-w-3xl">
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <SectionTitle id={`${id}-title`} dark={dark}>
          {heading}
        </SectionTitle>
        {intro && <Lead dark={dark} className="mt-6">{intro}</Lead>}
      </div>
      <div className={`mt-10 grid grid-cols-1 gap-5 lg:mt-14 lg:gap-8 ${items.length > 1 ? "md:grid-cols-2" : ""}`}>
        {items.map((v) => (
          <article
            key={v.id}
            id={v.id}
            aria-labelledby={`${v.id}-title`}
            className="relative scroll-mt-28 border border-rule bg-white p-6 shadow-[0_30px_60px_-45px_rgba(4,46,39,0.45)] sm:p-8 lg:p-10"
          >
            <span aria-hidden className="absolute right-0 top-0 h-12 w-12 bg-green/90" style={{ clipPath: "polygon(0 0,100% 0,100% 100%)" }} />
            <span className="inline-flex items-center gap-2 rounded-full bg-green/10 px-3 py-1.5 text-[15px] font-medium text-dark-green">
              <span aria-hidden className="h-1.5 w-1.5 bg-green" style={{ clipPath: CHAMFER }} />
              {v.tag}
            </span>
            <h3 id={`${v.id}-title`} className="editorial mt-5 text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.02] tracking-[-0.03em] text-ink">
              {v.title}
            </h3>
            <div className="mt-4 text-[15px] leading-relaxed text-ink/75">{v.body}</div>
            <ul className="mt-6 border-t border-rule">
              {v.points.map((p) => (
                <li key={p} className="flex gap-3 border-b border-rule py-3 text-[15px] leading-snug text-ink/85">
                  <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-green" />
                  {p}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Shell>
  );
}
