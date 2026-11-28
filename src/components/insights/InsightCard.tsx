import Link from "next/link";
import { formatInsightDate, insightHref, INSIGHT_CLUSTERS, type Insight } from "@/lib/insights";

/** Article card for the hub and the "Related articles" row. The whole card is one link. */
export function InsightCard({ insight, headingLevel = "h3" }: { insight: Insight; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const cluster = INSIGHT_CLUSTERS.find((c) => c.id === insight.cluster)?.label;
  return (
    <Link
      href={insightHref(insight.slug)}
      className="group flex h-full flex-col border border-rule bg-off-white p-6 transition-colors duration-300 hover:border-green lg:p-7"
    >
      <p className="font-label text-[12px] text-dark-green">{cluster}</p>
      <H className="mt-3 text-[19px] font-semibold leading-snug tracking-[-0.015em] text-ink transition-colors group-hover:text-dark-green lg:text-[21px]">
        {insight.title}
      </H>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">{insight.short}</p>
      <p className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-6 font-label text-[12px] text-muted">
        <span>{insight.readingMinutes} min read</span>
        <span aria-hidden className="h-px w-4 bg-ink/25" />
        <time dateTime={insight.datePublished}>{formatInsightDate(insight.datePublished)}</time>
        <span className="btn-arrow ml-auto text-dark-green" aria-hidden>
          →
        </span>
      </p>
    </Link>
  );
}
