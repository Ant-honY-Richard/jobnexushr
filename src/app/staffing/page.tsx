import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ServiceFinder } from "@/components/ServiceFinder";
import { JsonLd } from "@/components/JsonLd";
import { IconBadge, JNIcon } from "@/components/icons/JNIcon";
import { Eyebrow, FactsStrip, FaqList, Lead, QuickEnquiry, RelatedLinks, SectionTitle, Shell } from "@/components/sections";
import { SERVICES } from "@/lib/services";
import { industryBySlug } from "@/lib/industries";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";
import { HUB_FAQ_HEADING, HUB_FAQS, HUB_H1_TEXT, HUB_INDUSTRIES, HUB_INTRO, HUB_META, HUB_SERVICES } from "@/content/services/staffing-hub";

/**
 * Services hub. Owns the "manpower consultancy / agency / supply" vocabulary (keyword map §3).
 * Order: hero → facts → which service fits (ServiceFinder) → the six services → industries → FAQs →
 * further reading → enquiry.
 */
export const metadata = pageMeta(HUB_META);

export default function StaffingPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ name: HUB_H1_TEXT, description: HUB_META.description, path: HUB_META.path, type: "CollectionPage" }),
          breadcrumbSchema([
            { name: "Home", path: "" },
            { name: "Services", path: "/staffing" },
          ]),
        ]}
      />
      <PageHero
        index="Services"
        label="Manpower consultancy"
        crumbs={[{ label: "Services" }]}
        title={
          <>
            Manpower consultancy in India, one account manager.
          </>
        }
        description={HUB_INTRO}
        visual={{ asset: "page-staffing", icon: "recruit", label: "Services" }}
        cta={{ href: "#enquiry", label: "Tell us what you need" }}
      />
      <FactsStrip className="pt-2 lg:pt-4" />

      <ServiceFinder
        title={
          <>
            Which service fits your situation?
          </>
        }
        intro="Pick the line closest to what you need right now. Services can be combined later without changing who you deal with."
      />

      {/* The six services — summary, who employs the people, descriptive link */}
      <Shell tone="tint" id="services" labelledBy="services-title">
        <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-7">
            <Eyebrow>Six services</Eyebrow>
            <SectionTitle id="services-title">
              Manpower supply, and everything around it.
            </SectionTitle>
          </div>
          <Lead className="lg:col-span-4 lg:col-start-9 lg:self-end">
            Each service answers a different question. The label under each one says whose payroll the people are on.
          </Lead>
        </div>
        <ol className="mt-10 border-t border-ink lg:mt-14">
          {SERVICES.map((s) => {
            const h = HUB_SERVICES[s.slug];
            if (!h) return null;
            return (
              <li key={s.slug} id={s.slug} className="grid scroll-mt-24 grid-cols-1 gap-y-4 border-b border-rule py-8 lg:grid-cols-12 lg:gap-x-8 lg:py-10">
                <div className="flex items-start gap-4 lg:col-span-4">
                  <IconBadge name={s.icon} size="md" className="shrink-0" />
                  <div>
                    <span className="font-label text-[13px] text-muted">{s.code}</span>
                    <h3 className="editorial mt-1 text-[clamp(1.6rem,2.8vw,2.4rem)] leading-[1.02] tracking-[-0.035em] text-ink">{s.name}</h3>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[15px] leading-relaxed text-ink/80">{h.summary}</p>
                  <p className="mt-3 font-label text-[12px] text-muted">
                    Employer of the people: <span className="text-dark-green">{h.whoEmploys}</span>
                  </p>
                </div>
                <div className="lg:col-span-3 lg:justify-self-end">
                  <Link
                    href={s.href}
                    className="group inline-flex min-h-11 items-center gap-3 border border-ink/15 bg-white px-4 py-3 text-[14px] font-medium text-ink transition-colors hover:border-green hover:text-green"
                  >
                    {h.link}
                    <span aria-hidden className="btn-arrow text-green">→</span>
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </Shell>

      {/* Industries */}
      <Shell id="industries" labelledBy="industries-title">
        <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-6">
            <Eyebrow>Industries</Eyebrow>
            <SectionTitle id="industries-title">
              Where we supply people.
            </SectionTitle>
          </div>
          <Lead className="lg:col-span-5 lg:col-start-8 lg:self-end">
            Most of our work is shift-based and frontline. We also hire for manufacturing, facilities and office roles; ask us about yours.
          </Lead>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-14">
          {HUB_INDUSTRIES.map((i) => {
            const ind = industryBySlug(i.slug);
            if (!ind) return null;
            return (
              <li key={i.slug}>
                <Link href={ind.href} className="group flex h-full flex-col justify-between gap-6 border border-rule bg-white p-6 transition-colors hover:border-green lg:p-8">
                  <span>
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-green/10 text-dark-green">
                      <JNIcon name={ind.icon} className="h-5 w-5" />
                    </span>
                    <span className="editorial mt-5 block text-[1.5rem] leading-[1.08] tracking-[-0.025em] text-ink">{ind.name}</span>
                    <span className="mt-2 block text-[15px] leading-relaxed text-muted">{i.body}</span>
                  </span>
                  <span className="font-label text-[13px] text-dark-green">
                    {ind.name} staffing <span className="btn-arrow inline-block">→</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Shell>

      <FaqList heading={HUB_FAQ_HEADING} items={HUB_FAQS} />
      <RelatedLinks
        heading="Guides for employers"
        articles={["contract-staffing-vs-third-party-payroll-vs-permanent-hiring", "questions-to-ask-staffing-agency", "pf-esi-responsibility-contract-staff"]}
      />
      <QuickEnquiry page="/staffing" />
    </>
  );
}
