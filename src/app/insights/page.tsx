import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { InsightCard } from "@/components/insights/InsightCard";
import { INSIGHT_CLUSTERS, insightHref, publishedInsights } from "@/lib/insights";
import { breadcrumbSchema, pageMeta, webPageSchema, absoluteUrl } from "@/lib/seo";

const TITLE = "Staffing & Compliance Insights for Employers | Job Nexus HR";
const DESCRIPTION =
  "Practical guides for employers in India on contract staffing, PF and ESI, contract labour rules, early attrition and festive-season hiring.";

export const metadata = pageMeta({ title: TITLE, description: DESCRIPTION, path: "/insights" });

export default function InsightsHubPage() {
  const articles = publishedInsights();
  const groups = INSIGHT_CLUSTERS.map((c) => ({ ...c, items: articles.filter((a) => a.cluster === c.id) })).filter(
    (g) => g.items.length > 0,
  );

  return (
    <>
      <JsonLd
        data={[
          {
            ...webPageSchema({ name: "Insights for employers", description: DESCRIPTION, path: "/insights", type: "CollectionPage" }),
            mainEntity: {
              "@type": "ItemList",
              itemListElement: articles.map((a, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: absoluteUrl(insightHref(a.slug)),
                name: a.title,
              })),
            },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
          ]),
        ]}
      />
      <PageHero
        index="Insights"
        label="For employers"
        title={
          <>
            Guides for people
            <br />
            who hire.
          </>
        }
        description={
          <>
            Plain, practical answers for operations and HR managers across India: choosing a hiring model, staying on
            the right side of PF, ESI and contract labour rules, and keeping the people you hire. Legal topics cite
            the official sources and show the date we checked them.
          </>
        }
      />

      <div className="bg-off-white">
        {groups.map((g, gi) => (
          <section
            key={g.id}
            id={g.id}
            aria-labelledby={`${g.id}-h`}
            className={`py-12 lg:py-16 ${gi > 0 ? "border-t border-rule" : ""}`}
          >
            <div className="mx-auto grid grid-cols-1 gap-y-6 px-6 lg:grid-cols-12 lg:gap-x-8 lg:px-10" style={{ maxWidth: "1480px" }}>
              <div className="lg:col-span-3">
                <p className="font-label text-[13px] text-muted">{String(gi + 1).padStart(2, "0")}</p>
                <h2 id={`${g.id}-h`} className="editorial mt-2 text-[clamp(1.6rem,2.4vw,2.1rem)] leading-tight tracking-[-0.03em] text-ink">
                  {g.label}
                </h2>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">{g.blurb}</p>
              </div>
              <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:col-span-9 lg:gap-6">
                {g.items.map((a) => (
                  <li key={a.slug}>
                    <InsightCard insight={a} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <CTASection
        title="Rather talk it through?"
        subtitle="Tell us the roles, shifts and location, and an account manager will reply within one business day."
        primaryHref="/contact"
        primaryLabel="Tell us what you need"
        secondaryHref="/employers"
        secondaryLabel="How hiring with us works"
      />
    </>
  );
}
