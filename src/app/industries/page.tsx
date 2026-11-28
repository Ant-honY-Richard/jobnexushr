import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { IconBadge } from "@/components/icons/JNIcon";
import { Eyebrow, FaqList, Lead, QuickEnquiry, SectionTitle, Shell } from "@/components/sections";
import type { FaqItem } from "@/lib/page-content";
import { INDUSTRY_PAGES } from "@/lib/industries";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";

const META = {
  title: "Industries We Staff Across India | Job Nexus HR",
  description:
    "Staffing for warehousing and logistics, e-commerce and quick-commerce, and retail across India, plus the other sectors we recruit for. Find your industry.",
};

export const metadata = pageMeta({ ...META, path: "/industries" });

/** Sector names kept from the earlier grid. Listed plainly: no deep pages and no claim of specialism. */
const OTHER_SECTORS = [
  "Manufacturing",
  "Engineering",
  "Automotive",
  "FMCG",
  "Pharma",
  "Healthcare",
  "Hospitality",
  "Travel",
  "IT & Technology",
  "BFSI",
  "Telecommunications",
  "Customer Support",
  "BPO / KPO",
  "Education",
  "Real Estate",
  "Construction",
  "Infrastructure",
  "Energy",
  "Media & Entertainment",
  "Professional Services",
];

/** Anchor text per deep page (descriptive, matches each page's primary phrase). */
const CARD_LINK: Record<string, string> = {
  "warehousing-logistics": "Warehouse staffing across India",
  "ecommerce-quick-commerce": "E-commerce and dark store staffing",
  retail: "Retail store staffing",
};

const FAQS: FaqItem[] = [
  {
    q: "Why does the industry change how you staff a site?",
    a: "Because the work and its rhythm change. A warehouse runs round the clock on heavy physical work, a dark store peaks at meal times and late at night, and a shop is busiest at weekends. Screening questions, shift plans and replacement cover are set up around that rhythm.",
  },
  {
    q: "Do you only work in the three industries with their own pages?",
    a: "No. Those three pages cover the sectors we are hiring for now. We also recruit for the other sectors listed here; tell us the roles and we will say plainly whether we can staff them well.",
  },
  {
    q: "Is contract staffing the same in every industry?",
    a: "The arrangement itself is the same: workers are on our payroll, we pay their salaries, PF, ESI and professional tax, and one account manager looks after you. What changes from one industry to the next is the shift plan, the screening and how peaks are handled.",
  },
  {
    q: "Can one agreement cover sites in different industries?",
    a: "Yes, for example if you run a warehouse and a set of stores. Each site keeps its own headcount and roster, under one agreement and one account manager.",
  },
  {
    q: "What should I have ready before I get in touch?",
    a: "The roles, rough numbers, shifts and site locations. If you do not have all of that yet, a phone call is enough to start.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ name: "Industries we staff", description: META.description, path: "/industries", type: "CollectionPage" }),
          breadcrumbSchema([
            { name: "Home", path: "" },
            { name: "Industries", path: "/industries" },
          ]),
        ]}
      />
      <PageHero
        index="Industries"
        label="Industries"
        title={
          <>
            Industries we staff across India.
          </>
        }
        description="Shifts, peaks and the roles themselves differ from one industry to the next, so the way we staff a site does too. Three industries have their own page, each showing the roles we are hiring for in it now."
        visual={{ asset: "page-industries", icon: "manufacturing", label: "Industries" }}
        cta={{ href: "#enquiry", label: "Tell us what you need" }}
      />

      <Shell id="industry-pages" labelledBy="industry-pages-title">
        <Eyebrow>Industry pages</Eyebrow>
        <SectionTitle id="industry-pages-title">
          Where we go into detail.
        </SectionTitle>
        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-14 lg:gap-6">
          {INDUSTRY_PAGES.map((ind) => (
            <li key={ind.slug}>
              <Link
                href={ind.href}
                className="group flex h-full flex-col justify-between gap-10 border border-rule bg-white p-6 transition-colors hover:border-green lg:p-8"
              >
                <span>
                  <IconBadge name={ind.icon} />
                  <span className="editorial mt-6 block text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.05] tracking-[-0.025em] text-ink transition-colors group-hover:text-green">
                    {ind.name}
                  </span>
                  <span className="mt-3 block text-[15px] leading-relaxed text-ink/70">{ind.short}</span>
                </span>
                <span className="font-label text-[13px] text-dark-green">
                  {CARD_LINK[ind.slug] ?? ind.name} <span className="btn-arrow inline-block">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Shell>

      <Shell tone="tint" id="other-sectors" labelledBy="other-sectors-title" compact>
        <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <Eyebrow>Other sectors</Eyebrow>
            <h2 id="other-sectors-title" className="editorial mt-4 text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.02] tracking-[-0.03em] text-ink">
              Other sectors we recruit for.
            </h2>
            <Lead className="mt-5">
              We also take on roles in these sectors. Being able to recruit in a sector is not the same as a long track record there, so ask us
              what we have done in yours before you decide.
            </Lead>
          </div>
          <ul className="flex flex-wrap content-start gap-2 lg:col-span-6 lg:col-start-7 lg:pt-10">
            {OTHER_SECTORS.map((s) => (
              <li key={s} className="rounded-full border border-ink/15 bg-off-white px-3.5 py-1.5 text-[14px] text-ink/80">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Shell>

      <FaqList
        heading={
          <>
            How industry changes staffing.
          </>
        }
        items={FAQS}
      />
      <QuickEnquiry page="/industries" />
    </>
  );
}
