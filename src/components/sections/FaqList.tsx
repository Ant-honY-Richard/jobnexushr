import type { ReactNode } from "react";
import type { FaqItem } from "@/lib/page-content";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/seo";
import { Eyebrow, SectionTitle, Shell, type Tone } from "./Shell";

/**
 * Visible FAQs as native <details>/<summary>: keyboard and screen-reader accessible with no JS, and every
 * answer is in the HTML. `schema` adds FAQPage JSON-LD from the questions shown (answers need plain text:
 * a string `a`, or `text` when `a` is JSX). The first item can start open with `openFirst`.
 */
export function FaqList({
  eyebrow = "Questions",
  heading = (
    <>
      Questions employers ask us.
    </>
  ),
  items,
  schema = true,
  openFirst = true,
  tone = "light",
  id = "faq",
}: {
  eyebrow?: string;
  heading?: ReactNode;
  items: FaqItem[];
  schema?: boolean;
  openFirst?: boolean;
  tone?: Tone;
  id?: string;
}) {
  const dark = tone === "dark";
  const schemaItems = items
    .map((f) => ({ question: f.q, answer: f.text ?? (typeof f.a === "string" ? f.a : "") }))
    .filter((f) => f.answer);
  return (
    <Shell tone={tone} id={id} labelledBy={`${id}-title`} rule={tone === "light"}>
      {schema && schemaItems.length > 0 && <JsonLd data={faqSchema(schemaItems)} />}
      <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-4">
          <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
          <SectionTitle id={`${id}-title`} dark={dark}>
            {heading}
          </SectionTitle>
        </div>
        <div className={`border-t lg:col-span-7 lg:col-start-6 ${dark ? "border-off-white/40" : "border-ink"}`}>
          {items.map((f, i) => (
            <details key={f.q} open={openFirst && i === 0} className={`faq group border-b ${dark ? "border-off-white/15" : "border-rule"}`}>
              <summary
                className={`flex min-h-11 cursor-pointer list-none items-start justify-between gap-6 py-5 text-left lg:py-6 [&::-webkit-details-marker]:hidden ${
                  dark ? "text-off-white" : "text-ink"
                }`}
              >
                <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.01em] transition-colors group-hover:text-green lg:text-[19px]">{f.q}</h3>
                <span
                  aria-hidden
                  className="relative mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-green/40 text-green transition-colors group-open:border-green group-open:bg-green group-open:text-white"
                >
                  <span className="absolute h-px w-3 bg-current" />
                  <span className="absolute h-3 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <div className={`max-w-2xl pb-6 pr-10 text-[15px] leading-relaxed lg:pb-8 ${dark ? "text-off-white/75" : "text-ink/75"}`}>{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </Shell>
  );
}
