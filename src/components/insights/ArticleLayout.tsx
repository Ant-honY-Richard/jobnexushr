import Link from "next/link";
import { formatInsightDate, insightBySlug, INSIGHT_CLUSTERS, type Insight } from "@/lib/insights";
import type { ArticleContent } from "./types";
import { InsightCard } from "./InsightCard";

/**
 * Long-form article page body: header (breadcrumb, H1, standfirst, dates, author), "In brief" answer box,
 * legal note where relevant, contents list (sticky on desktop, collapsible on phones), H2 sections,
 * sources and related articles. Server-rendered with no entrance animation, so the text is the LCP.
 * Typography: `.article-jn` in globals.css (~68ch measure, 16px phones / 17.5px desktop).
 */
export function ArticleLayout({ insight, content }: { insight: Insight; content: ArticleContent }) {
  const cluster = INSIGHT_CLUSTERS.find((c) => c.id === insight.cluster);
  const related = insight.related.map(insightBySlug).filter((r): r is Insight => Boolean(r?.published));
  const showContents = content.sections.length >= 4;

  const legalNote = insight.legalChecked ? (
    <div className="article-legal-note" role="note">
      <p>
        <strong>General information, not legal advice.</strong> We read the official sources listed at the end of
        this article on {formatInsightDate(insight.legalChecked)}. Labour law is changing as the Labour Codes and
        their rules take effect: confirm your own position with the relevant department or your adviser before you
        act.
      </p>
    </div>
  ) : null;

  return (
    <>
      {/* Header */}
      <header className="border-b border-rule bg-off-white pb-10 pt-28 lg:pb-14 lg:pt-36">
        <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: "1480px" }}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-label text-[13px] text-muted">
              <li className="flex items-center gap-2">
                <Link href="/" className="-my-[9.75px] inline-flex min-h-11 items-center transition-colors hover:text-green">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden className="text-ink/30">
                  ›
                </span>
                <Link href="/insights" className="-my-[9.75px] inline-flex min-h-11 items-center transition-colors hover:text-green">
                  Insights
                </Link>
              </li>
              <li className="flex min-w-0 items-center gap-2">
                <span aria-hidden className="text-ink/30">
                  ›
                </span>
                <span aria-current="page" className="text-dark-green normal-case tracking-[0.04em]">
                  {insight.title}
                </span>
              </li>
            </ol>
          </nav>

          <div className="mt-8 max-w-4xl lg:mt-12">
            {cluster && (
              <p className="font-label text-[13px] text-dark-green">/ {cluster.label}</p>
            )}
            <h1 className="editorial mt-4 text-[clamp(2rem,7.4vw,2.6rem)] leading-[1.04] tracking-[-0.035em] text-ink lg:text-[clamp(2.8rem,4vw,3.9rem)]">
              {insight.title}
            </h1>
            <p className="mt-5 max-w-[62ch] text-[17px] leading-relaxed text-muted lg:mt-7 lg:text-[19px]">
              {insight.standfirst}
            </p>
            <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-3 border-t border-rule pt-5 font-label text-[13px] text-muted">
              <div className="flex gap-2">
                <dt>Published</dt>
                <dd className="text-ink">
                  <time dateTime={insight.datePublished}>{formatInsightDate(insight.datePublished)}</time>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt>Last reviewed</dt>
                <dd className="text-ink">
                  <time dateTime={insight.dateReviewed}>{formatInsightDate(insight.dateReviewed)}</time>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt>By</dt>
                <dd>
                  <Link href="/about" className="text-dark-green underline decoration-green/40 underline-offset-4 hover:decoration-green">
                    Job Nexus HR team
                  </Link>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="sr-only">Reading time</dt>
                <dd>{insight.readingMinutes} min read</dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="bg-off-white py-12 lg:py-20">
        <div className="mx-auto grid grid-cols-1 gap-y-10 px-6 lg:grid-cols-12 lg:gap-x-8 lg:px-10" style={{ maxWidth: "1480px" }}>
          {showContents && (
            <aside className="lg:col-span-3">
              {/* Phones/tablets: collapsible; desktop: always open and sticky */}
              <details className="article-toc group border-y border-rule lg:hidden">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between py-3 font-label text-[13px] text-ink [&::-webkit-details-marker]:hidden">
                  On this page
                  <span aria-hidden className="text-dark-green transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <TocList content={content} />
              </details>
              <nav aria-label="On this page" className="hidden lg:sticky lg:top-28 lg:block">
                <p className="font-label text-[12px] text-muted">On this page</p>
                <div className="mt-4 border-t border-rule">
                  <TocList content={content} />
                </div>
              </nav>
            </aside>
          )}

          <article className={`article-jn min-w-0 ${showContents ? "lg:col-span-8 lg:col-start-5" : "lg:col-span-8 lg:col-start-3"}`}>
            <section className="article-brief" aria-labelledby="in-brief">
              <h2 id="in-brief">In brief</h2>
              {content.inBrief}
            </section>

            {legalNote}

            {content.lead && <div className="article-lead">{content.lead}</div>}

            {content.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="article-section">
                <h2 id={`${s.id}-h`}>{s.title}</h2>
                {s.body}
              </section>
            ))}

            <section id="sources" aria-labelledby="sources-h" className="article-sources">
              <h2 id="sources-h">Sources</h2>
              <ol>
                {content.sources.map((src) => (
                  <li key={src.url + (src.note ?? "")}>
                    <a href={src.url} target="_blank" rel="noopener noreferrer">
                      {src.title}
                    </a>
                    <span className="article-source-meta">
                      {" "}
                      — {src.publisher}. Checked {formatInsightDate(src.checked)}.
                    </span>
                    {src.note && <span className="article-source-note">{src.note}</span>}
                  </li>
                ))}
              </ol>
              {insight.legalChecked && (
                <p className="article-source-footnote">
                  General information, not legal advice. Sources last checked {formatInsightDate(insight.legalChecked)}.
                </p>
              )}
            </section>
          </article>
        </div>
      </div>

      {/* Related articles */}
      {related.length > 0 && (
        <section aria-labelledby="related-h" className="border-t border-rule bg-[#EEF5F1] py-14 lg:py-20">
          <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: "1480px" }}>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 id="related-h" className="font-label text-[13px] text-muted">
                Related articles
              </h2>
              <Link href="/insights" className="group inline-flex min-h-11 items-center gap-2 font-label text-[13px] text-dark-green link-underline">
                All insights <span className="btn-arrow">→</span>
              </Link>
            </div>
            <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {related.map((r) => (
                <li key={r.slug}>
                  <InsightCard insight={r} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

function TocList({ content }: { content: ArticleContent }) {
  const items = [{ id: "in-brief", title: "In brief" }, ...content.sections, { id: "sources", title: "Sources" }];
  return (
    <ol>
      {items.map((s, i) => (
        <li key={s.id} className="border-b border-rule last:border-b-0">
          <a href={`#${s.id}`} className="flex gap-3 py-3 text-[14px] leading-snug text-ink/80 transition-colors hover:text-green">
            <span className="font-label text-[13px] text-muted">{String(i + 1).padStart(2, "0")}</span>
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  );
}
