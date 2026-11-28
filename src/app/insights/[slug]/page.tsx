import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { QuickEnquiry } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { ArticleLayout } from "@/components/insights/ArticleLayout";
import { ARTICLE_BODIES } from "@/components/insights/articles";
import { insightBySlug, insightHref, publishedInsights, type InsightCluster } from "@/lib/insights";
import { articleSchema, breadcrumbSchema, NOT_FOUND_META, pageMeta } from "@/lib/seo";

/**
 * Service pre-selected in the closing enquiry form, by article cluster (unset where no one service fits,
 * e.g. the staffing-model comparison and the agency checklist).
 */
const ENQUIRY_SERVICE: Record<InsightCluster, string | undefined> = {
  compliance: "compliance",
  workforce: "workforce-management",
  planning: "contract-staffing",
  staffing: undefined,
};

/** Only the published launch articles exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedInsights()
    .filter((i) => ARTICLE_BODIES[i.slug])
    .map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const insight = insightBySlug(slug);
  if (!insight?.published) return NOT_FOUND_META;
  const meta = pageMeta({
    title: insight.seoTitle,
    description: insight.description,
    path: insightHref(slug),
    type: "article",
  });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: insight.datePublished,
      modifiedTime: insight.dateReviewed,
      section: "Insights",
    },
  };
}

export default async function InsightArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insight = insightBySlug(slug);
  const content = ARTICLE_BODIES[slug];
  if (!insight?.published || !content) notFound();

  const path = insightHref(slug);
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            headline: insight.title,
            description: insight.description,
            path,
            datePublished: insight.datePublished,
            dateModified: insight.dateReviewed,
            image: "/og.png",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
            { name: insight.title, path },
          ]),
        ]}
      />
      <ArticleLayout insight={insight} content={content} />
      <QuickEnquiry
        service={ENQUIRY_SERVICE[insight.cluster]}
        page={path}
        tone="light"
        eyebrow="Talk to us"
        heading={
          <>
            Need people on site
            <br />
            you can rely on?
          </>
        }
        intro="Tell us the roles, shifts and location. Your name, company and phone are enough to start; an account manager will come back with how we would staff it and what you would get in writing."
      />
    </>
  );
}
