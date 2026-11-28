import { pageMeta } from "@/lib/seo";
import { DeepPage } from "@/components/sections/DeepPage";
import { Eyebrow, Lead, SectionTitle, Shell } from "@/components/sections/Shell";
import { JNIcon } from "@/components/icons/JNIcon";
import { COMPLIANCE as content } from "@/content/services/compliance";

export const metadata = pageMeta({ ...content.meta, path: content.path });

/**
 * Statutory compliance's own "how it runs" layout: a dark ledger. Each row is one obligation, what we do
 * about it and what the client receives to check it. The step body is "what we do. what you receive."
 */
function Ledger() {
  const s = content.steps;
  return (
    <Shell tone="dark" id="how-it-runs" labelledBy="how-it-runs-title">
      <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Eyebrow dark>{s.eyebrow}</Eyebrow>
            <SectionTitle id="how-it-runs-title" dark>
              {s.heading}
            </SectionTitle>
            {s.intro && (
              <Lead dark className="mt-6">
                {s.intro}
              </Lead>
            )}
          </div>
        </div>
        <div className="lg:col-span-8">
          <div className="hidden grid-cols-12 gap-4 border-b border-off-white/40 pb-3 font-label text-[12px] text-off-white/60 md:grid">
            <span className="col-span-1">#</span>
            <span className="col-span-3">Obligation</span>
            <span className="col-span-6">What we do · what you receive</span>
            <span className="col-span-2 text-right">How often</span>
          </div>
          <ol>
            {s.items.map((it, i) => (
              <li key={it.title} className="grid grid-cols-12 gap-x-4 gap-y-2 border-b border-off-white/15 py-5 md:items-baseline md:py-6">
                <span className="col-span-2 font-label text-[13px] text-green md:col-span-1">0{i + 1}</span>
                <h3 className="col-span-10 text-[18px] font-semibold leading-snug tracking-[-0.01em] text-off-white md:col-span-3">{it.title}</h3>
                <div className="col-span-10 col-start-3 text-[15px] leading-relaxed text-off-white/75 md:col-span-6 md:col-start-auto">{it.body}</div>
                <span className="col-span-10 col-start-3 flex items-center gap-2 font-label text-[12px] text-green md:col-span-2 md:col-start-auto md:justify-end">
                  <JNIcon name="compliance" className="h-4 w-4" /> Monthly
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[13px] leading-relaxed text-off-white/60">
            General information, not legal advice. What applies to a given worker depends on their wages, the establishment and the location.
          </p>
        </div>
      </div>
    </Shell>
  );
}

export default function CompliancePage() {
  return <DeepPage content={content} steps={<Ledger />} />;
}
