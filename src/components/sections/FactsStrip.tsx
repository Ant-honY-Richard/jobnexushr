import { LEGAL } from "@/lib/site";

export type Fact = { label: string; value: string; note?: string };

/** Verifiable facts only — nothing here may be a number we can't prove or a licence we don't hold. */
export const DEFAULT_FACTS: Fact[] = [
  { label: "Head office", value: "Bengaluru", note: "Karnataka, India" },
  { label: "Where we hire", value: "Across India", note: "Wherever your sites are" },
  { label: "Registered", value: "Private limited company", note: LEGAL.cin ? `CIN ${LEGAL.cin}` : undefined },
  { label: "Job seekers", value: "No fee, ever", note: "We never charge candidates" },
];

/**
 * A thin ruled row of verifiable facts, usually straight under the hero.
 * 2 × 2 on phones, one row from `lg`.
 */
export function FactsStrip({ facts = DEFAULT_FACTS, className = "" }: { facts?: Fact[]; className?: string }) {
  return (
    <section aria-label="Facts about Job Nexus HR" className={`bg-off-white ${className}`}>
      <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: "1480px" }}>
        <dl className="grid grid-cols-2 border-y border-rule lg:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={`relative min-w-0 py-5 pr-3 lg:py-7 lg:pl-6 lg:pr-6 ${i % 2 === 1 ? "border-l border-rule pl-4" : ""} ${
                i >= 2 ? "border-t border-rule lg:border-t-0" : ""
              } ${i > 0 ? "lg:border-l lg:border-rule" : "lg:pl-0"}`}
            >
              <dt className="font-label text-[13px] text-muted">{f.label}</dt>
              <dd className="mt-1.5 text-[17px] font-semibold leading-snug tracking-[-0.01em] text-ink lg:text-[19px]">{f.value}</dd>
              {f.note && <dd className="mt-0.5 break-words text-[13px] leading-snug text-muted">{f.note}</dd>}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
