import type { ReactNode } from "react";
import type { DeepPageContent } from "@/lib/page-content";
import { serviceBySlug } from "@/lib/services";
import { industryBySlug } from "@/lib/industries";
import { breadcrumbSchema, serviceSchema, webPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { FactsStrip } from "./FactsStrip";
import { ProblemBlock } from "./ProblemBlock";
import { IncludedGrid } from "./IncludedGrid";
import { VariantCards } from "./VariantCards";
import { StepsTrack } from "./StepsTrack";
import { SuitsList } from "./SuitsList";
import { InWriting } from "./InWriting";
import { FaqList } from "./FaqList";
import { RelatedLinks } from "./RelatedLinks";
import { QuickEnquiry } from "./QuickEnquiry";

/**
 * Renders a full service or industry page from a DeepPageContent object, in the master-plan order:
 * hero → facts → problem → included → (variants) → how it runs → who it suits → in writing → FAQs →
 * related → enquiry. Surfaces: light · light · tint · light · DARK · light · tint · light · light · tint.
 * `steps` replaces the "how it runs" block with your own layout (keep pages from reading as copies);
 * `children` are inserted after "who it suits".
 */
export function DeepPage({ content: c, steps, children }: { content: DeepPageContent; steps?: ReactNode; children?: ReactNode }) {
  const parent = c.kind === "service" ? { name: "Services", path: "/staffing" } : { name: "Industries", path: "/industries" };
  const code = c.kind === "service" ? serviceBySlug(c.slug)?.code : undefined;
  const icon = c.visual?.icon ?? (c.kind === "service" ? serviceBySlug(c.slug)?.icon : industryBySlug(c.slug)?.icon) ?? "nexus";
  const enquiryService = c.enquiryService ?? (c.kind === "service" ? c.slug : undefined);

  return (
    <>
      <JsonLd
        data={[
          c.kind === "service"
            ? serviceSchema(serviceBySlug(c.slug)?.name ?? c.label, c.meta.description, c.path)
            : webPageSchema({ name: c.h1Text, description: c.meta.description, path: c.path }),
          breadcrumbSchema([
            { name: "Home", path: "" },
            parent,
            { name: c.label, path: c.path },
          ]),
        ]}
      />
      <PageHero
        index={code ? `/ Services / ${code}` : `/ ${parent.name}`}
        label={c.label}
        crumbs={[{ label: parent.name, href: parent.path }, { label: c.label }]}
        title={c.h1}
        description={c.intro}
        visual={c.visual ? { asset: c.visual.asset, icon, label: code ? `Services / ${code}` : c.label } : undefined}
        cta={{ href: "#enquiry", label: "Tell us what you need" }}
      />
      <FactsStrip className="pt-2 lg:pt-4" />
      <ProblemBlock {...c.problem} />
      <IncludedGrid {...c.included} />
      {c.variants && <VariantCards {...c.variants} />}
      {steps ?? <StepsTrack eyebrow={c.steps.eyebrow} heading={c.steps.heading} intro={c.steps.intro} steps={c.steps.items} layout={c.steps.layout} />}
      <SuitsList {...c.suits} />
      {children}
      <InWriting {...c.inWriting} clientKeeps={c.clientKeeps} />
      <FaqList eyebrow={c.faqs.eyebrow} heading={c.faqs.heading} items={c.faqs.items} />
      <RelatedLinks services={c.related} articles={c.articles} />
      <QuickEnquiry service={enquiryService} page={c.path} />
    </>
  );
}
