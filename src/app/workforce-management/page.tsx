import { pageMeta } from "@/lib/seo";
import { DeepPage } from "@/components/sections/DeepPage";
import { Eyebrow, Lead, SectionTitle, Shell } from "@/components/sections/Shell";
import { WORKFORCE_MANAGEMENT as content, WORKFORCE_RHYTHM } from "@/content/services/workforce-management";

export const metadata = pageMeta({ ...content.meta, path: content.path });

/**
 * Workforce management's own "how it runs" layout: a rhythm board — four panels by cadence (every shift,
 * first weeks, every month, when something goes wrong), on the dark surface.
 */
function RhythmBoard() {
  const s = content.steps;
  return (
    <Shell tone="dark" id="how-it-runs" labelledBy="how-it-runs-title">
      <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-6">
          <Eyebrow dark>{s.eyebrow}</Eyebrow>
          <SectionTitle id="how-it-runs-title" dark>
            {s.heading}
          </SectionTitle>
        </div>
        {s.intro && (
          <Lead dark className="lg:col-span-5 lg:col-start-8 lg:self-end">
            {s.intro}
          </Lead>
        )}
      </div>
      <ul className="mt-10 grid grid-cols-1 gap-px border border-off-white/15 bg-off-white/15 md:grid-cols-2 lg:mt-14">
        {s.items.map((it, i) => (
          <li key={it.title} className="bg-[#0b1a16] p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-3">
              <span aria-hidden className={`h-2.5 w-2.5 rounded-full ${i === 3 ? "border border-green" : "bg-green"}`} />
              <span className="font-label text-[13px] text-green">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="editorial mt-4 text-[clamp(1.6rem,2.6vw,2.3rem)] leading-[1.02] tracking-[-0.03em] text-off-white">{it.title}</h3>
            <div className="mt-3 text-[15px] leading-relaxed text-off-white/70">{it.body}</div>
            <ul className="mt-5 border-t border-off-white/15">
              {WORKFORCE_RHYTHM[i]?.map((d) => (
                <li key={d} className="flex gap-3 border-b border-off-white/10 py-3 text-[14px] leading-snug text-off-white/85">
                  <span aria-hidden className="mt-2 h-px w-4 shrink-0 bg-green" />
                  {d}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

export default function WorkforceManagementPage() {
  return <DeepPage content={content} steps={<RhythmBoard />} />;
}
