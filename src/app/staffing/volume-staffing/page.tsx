import { pageMeta } from "@/lib/seo";
import { DeepPage } from "@/components/sections/DeepPage";
import { Eyebrow, Lead, SectionTitle, Shell } from "@/components/sections/Shell";
import { VOLUME_PHASES, VOLUME_STAFFING as content } from "@/content/services/volume-staffing";

export const metadata = pageMeta({ ...content.meta, path: content.path });

/**
 * Volume staffing's own "how it runs" layout: three phases side by side (Intake / Scale / Sustain), each
 * with a small bar that grows phase by phase. Dark surface (the page's one dark section).
 */
function Phases() {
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
      <ol className="mt-10 grid grid-cols-1 border-t border-off-white/40 md:grid-cols-3 lg:mt-14">
        {VOLUME_PHASES.map((p, i) => (
          <li
            key={p.name}
            className={`border-b border-off-white/15 py-8 md:border-b-0 md:py-10 ${i > 0 ? "md:border-l md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}
          >
            <div className="flex items-baseline justify-between">
              <span className="font-label text-[13px] text-green">Phase 0{i + 1}</span>
              <span aria-hidden className="flex items-end gap-1">
                {Array.from({ length: 6 }).map((_, b) => (
                  <span key={b} className={`w-1.5 ${b < (i + 1) * 2 ? "bg-green" : "bg-off-white/20"}`} style={{ height: `${8 + b * 3}px` }} />
                ))}
              </span>
            </div>
            <h3 className="editorial mt-5 text-[clamp(1.8rem,3vw,2.6rem)] leading-none tracking-[-0.035em] text-off-white">{p.name}</h3>
            <p className="mt-2 text-[14px] text-off-white/60">{p.note}</p>
            <ul className="mt-6 space-y-3">
              {p.items.map((it) => (
                <li key={it} className="flex gap-3 text-[15px] leading-snug text-off-white/85">
                  <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-green" />
                  {it}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Shell>
  );
}

export default function VolumeStaffingPage() {
  return <DeepPage content={content} steps={<Phases />} />;
}
