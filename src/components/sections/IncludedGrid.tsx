import type { ReactNode } from "react";
import type { TextItem } from "@/lib/page-content";
import { IconBadge, type IconName } from "@/components/icons/JNIcon";
import { Eyebrow, Lead, SectionTitle, Shell, type Tone } from "./Shell";

/**
 * "What is included" — a hairline grid of cells (1 / 2 / 3 columns). Each cell: optional chamfer icon
 * badge, a short title and a one-line explanation. A green bar draws across the top of a cell on hover.
 */
export function IncludedGrid({
  eyebrow = "What is included",
  heading,
  intro,
  items,
  tone = "tint",
  id = "included",
}: {
  eyebrow?: string;
  heading: ReactNode;
  intro?: ReactNode;
  items: (TextItem & { icon?: IconName })[];
  tone?: Tone;
  id?: string;
}) {
  const dark = tone === "dark";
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

      <ul
        className={`mt-10 grid grid-cols-1 border-l border-t sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 ${
          dark ? "border-off-white/15" : "border-rule"
        }`}
      >
        {items.map((it, i) => (
          <li
            key={it.title}
            className={`group relative flex flex-col gap-4 border-b border-r p-6 lg:p-8 ${dark ? "border-off-white/15 bg-[#0b1a16]" : "border-rule bg-off-white"}`}
          >
            <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-green transition-transform duration-500 group-hover:scale-x-100" />
            <div className="flex items-center justify-between">
              {it.icon ? (
                <IconBadge name={it.icon} size="sm" tone={dark ? "dark" : "light"} />
              ) : (
                <span aria-hidden className="h-2.5 w-2.5 bg-green" style={{ clipPath: "polygon(30% 0,100% 0,100% 70%,70% 100%,0 100%,0 30%)" }} />
              )}
              <span className={`font-label text-[13px] ${dark ? "text-off-white/50" : "text-muted"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className={`text-[18px] font-semibold leading-snug tracking-[-0.015em] ${dark ? "text-off-white" : "text-ink"}`}>{it.title}</h3>
            <div className={`text-[15px] leading-relaxed ${dark ? "text-off-white/70" : "text-ink/70"}`}>{it.body}</div>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
