import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { DeepPage } from "@/components/sections/DeepPage";
import { Eyebrow, Lead, SectionTitle, Shell } from "@/components/sections/Shell";
import { PAYROLL as content } from "@/content/services/payroll";

export const metadata = pageMeta({ ...content.meta, path: content.path });

/**
 * Payroll's own "how it runs" layout: the four-step monthly cycle as one dark row with arrows between the
 * steps and a loop note back to the start (the cycle repeats every month).
 */
function MonthlyCycle() {
  const s = content.steps;
  return (
    <Shell tone="dark" id="how-it-runs" labelledBy="how-it-runs-title">
      <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-7">
          <Eyebrow dark>{s.eyebrow}</Eyebrow>
          <SectionTitle id="how-it-runs-title" dark>
            {s.heading}
          </SectionTitle>
        </div>
        {s.intro && (
          <Lead dark className="lg:col-span-4 lg:col-start-9 lg:self-end">
            {s.intro}
          </Lead>
        )}
      </div>
      <ol className="mt-10 grid grid-cols-1 border-t border-off-white/40 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {s.items.map((c, i) => (
          <li key={c.title} className={`relative border-b border-off-white/15 py-8 sm:pr-8 lg:border-b-0 lg:py-10 ${i > 0 ? "lg:border-l lg:pl-8" : ""}`}>
            <span className="font-label text-[13px] text-green">Step 0{i + 1}</span>
            <h3 className="editorial mt-4 text-[1.7rem] leading-tight tracking-[-0.03em] text-off-white">{c.title}</h3>
            <div className="mt-3 text-[15px] leading-relaxed text-off-white/70">{c.body}</div>
            {i < s.items.length - 1 && <span aria-hidden className="absolute right-2 top-10 hidden font-label text-green lg:block">→</span>}
          </li>
        ))}
      </ol>
      <p className="mt-8 flex max-w-2xl items-start gap-3 text-[14px] leading-relaxed text-off-white/65">
        <span aria-hidden className="font-label text-[16px] text-green">↺</span>
        <span>
          Then it starts again. For what is filed for people on our payroll and the proof you receive, see{" "}
          <Link href="/staffing/compliance" className="font-medium text-green underline underline-offset-2">
            our statutory compliance service
          </Link>
          .
        </span>
      </p>
    </Shell>
  );
}

export default function PayrollPage() {
  return <DeepPage content={content} steps={<MonthlyCycle />} />;
}
