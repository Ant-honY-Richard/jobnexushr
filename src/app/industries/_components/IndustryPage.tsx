import type { IndustryContent } from "@/content/industries/types";
import { industryBySlug } from "@/lib/industries";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { FactsStrip, FaqList, InWriting, ProblemBlock, QuickEnquiry, RelatedLinks } from "@/components/sections";
import { LiveOpenings, ReachBlock, RolesBlock, ServicesApply, StaffingBlock } from "./IndustrySections";

/**
 * Industry deep page (master plan §4 template, industry variant):
 * hero → facts → problem → roles we staff → hiring now (live feed, omitted when empty) → how we staff a
 * site (DARK, layout varies per page) → services that apply → across India → in writing → FAQs → related
 * services and insights → enquiry.
 * JSON-LD: Service (serviceType from the content) + BreadcrumbList; FaqList adds FAQPage.
 */
export function IndustryPage({ content: c }: { content: IndustryContent }) {
  const icon = c.visual?.icon ?? industryBySlug(c.slug)?.icon ?? "nexus";
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(c.serviceType, c.meta.description, c.path),
          breadcrumbSchema([
            { name: "Home", path: "" },
            { name: "Industries", path: "/industries" },
            { name: c.label, path: c.path },
          ]),
        ]}
      />
      <PageHero
        index="Industries"
        label={c.label}
        crumbs={[{ label: "Industries", href: "/industries" }, { label: c.label }]}
        title={c.h1}
        description={c.intro}
        visual={c.visual ? { asset: c.visual.asset, icon, label: c.label } : undefined}
        cta={{ href: "#enquiry", label: "Tell us what you need" }}
      />
      <FactsStrip className="pt-2 lg:pt-4" />
      <ProblemBlock {...c.problem} />
      <RolesBlock roles={c.roles} />
      <LiveOpenings slug={c.slug} heading={c.openings.heading} intro={c.openings.intro} />
      <StaffingBlock staffing={c.staffing} />
      <ServicesApply services={c.services} />
      <ReachBlock reach={c.reach} />
      <InWriting {...c.inWriting} />
      <FaqList eyebrow={c.faqs.eyebrow} heading={c.faqs.heading} items={c.faqs.items} />
      <RelatedLinks services={c.related} articles={c.articles} heading="Related services and reading" />
      <QuickEnquiry service={c.enquiryService} page={c.path} />
    </>
  );
}
