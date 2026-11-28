import Link from "next/link";
import { INSIGHT_CLUSTERS, formatInsightDate, insightHref, publishedInsights } from "@/lib/insights";
import { SectionTitle, Shell } from "@/components/sections";

/** The three most recent published articles (newest first; ties keep the order in lib/insights.ts). */
function latest(n: number) {
  return publishedInsights()
    .map((a, i) => ({ a, i }))
    .sort((x, y) => y.a.datePublished.localeCompare(x.a.datePublished) || x.i - y.i)
    .slice(0, n)
    .map(({ a }) => a);
}

export function LatestInsights() {
  const articles = latest(3);
  if (articles.length === 0) return null;
  const clusterLabel = (id: string) => INSIGHT_CLUSTERS.find((c) => c.id === id)?.label ?? "";

  return (
    <Shell tone="tint" id="insights" labelledBy="insights-title">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <SectionTitle id="insights-title">
            Plain answers for employers.
          </SectionTitle>
        </div>
        <Link href="/insights" className="group inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-ink underline decoration-green/50 underline-offset-4 hover:text-dark-green">
          All insights for employers
        </Link>
      </div>

      <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-14 lg:gap-6">
        {articles.map((a) => (
          <li key={a.slug}>
            <Link
              href={insightHref(a.slug)}
              className="group relative flex h-full flex-col border border-rule bg-white p-6 transition-[border-color,box-shadow] duration-300 rounded-[14px] hover:border-green/60 focus-visible:border-green lg:p-7"
            >
                            <span className="font-label text-[12px] text-dark-green">{clusterLabel(a.cluster)}</span>
              <h3 className="mt-3 text-[18px] font-semibold leading-snug tracking-[-0.015em] text-ink transition-colors group-hover:text-dark-green lg:text-[19px]">
                {a.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{a.short}</p>
              <span className="mt-auto flex items-center justify-between gap-4 pt-6 font-label text-[12px] text-muted">
                <time dateTime={a.datePublished}>{formatInsightDate(a.datePublished)}</time>
                <span>{a.readingMinutes} min read</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
