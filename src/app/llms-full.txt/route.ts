import { LLMS_STATIC } from "@/lib/llms-static";
import { SITE_URL } from "@/lib/site";
import type { FaqItem } from "@/lib/page-content";
import { insightHref, publishedInsights } from "@/lib/insights";
import { cityHubs, getJobs, totalOpenings } from "@/lib/valiro";
import { HOME_FAQS } from "@/components/home/HomeFaq";
import { HUB_FAQS, HUB_H1_TEXT, HUB_INTRO, HUB_META } from "@/content/services/staffing-hub";
import { EMPLOYER_FAQS, EMPLOYERS_H1_TEXT, EMPLOYERS_INTRO, EMPLOYERS_META } from "@/content/services/employers";
import { CONTRACT_STAFFING } from "@/content/services/contract-staffing";
import { VOLUME_STAFFING } from "@/content/services/volume-staffing";
import { PERMANENT_RECRUITMENT } from "@/content/services/permanent-recruitment";
import { COMPLIANCE } from "@/content/services/compliance";
import { PAYROLL } from "@/content/services/payroll";
import { WORKFORCE_MANAGEMENT } from "@/content/services/workforce-management";
import { WAREHOUSING_LOGISTICS } from "@/content/industries/warehousing-logistics";
import { ECOMMERCE_QUICK_COMMERCE } from "@/content/industries/ecommerce-quick-commerce";
import { RETAIL } from "@/content/industries/retail";

/**
 * /llms-full.txt (GEO/AEO, 2026-11-20): the long version of /llms.txt for AI answer engines. Company facts,
 * then every page's own question-and-answer text, word for word as it appears on the site (the same text
 * as each page's FAQPage JSON-LD), then the articles and a live summary of openings by city. Nothing here
 * is written only for machines: if it isn't on a page, it isn't here.
 */
export const revalidate = 1800;

const plain = (f: FaqItem) => f.text ?? (typeof f.a === "string" ? f.a : null);
const strip = (s: unknown) => (typeof s === "string" ? s : "");

function section(title: string, path: string, summary: string, faqs: FaqItem[]) {
  const qa = faqs
    .map((f) => [f.q, plain(f)] as const)
    .filter(([, a]) => a)
    .map(([q, a]) => `Q: ${q}\nA: ${a}`);
  return [`## ${title}`, `URL: ${SITE_URL}${path}`, summary, "", ...qa.flatMap((x) => [x, ""])].join("\n");
}

export async function GET() {
  const pages = [CONTRACT_STAFFING, VOLUME_STAFFING, PERMANENT_RECRUITMENT, COMPLIANCE, PAYROLL, WORKFORCE_MANAGEMENT, WAREHOUSING_LOGISTICS, ECOMMERCE_QUICK_COMMERCE, RETAIL];
  const out: string[] = [
    LLMS_STATIC,
    "",
    "# Questions and answers, page by page",
    "Each answer below is the text shown on that page of jobnexushr.com.",
    "",
    section("Job Nexus HR (home)", "/", "Staffing and recruitment across India from a Bengaluru head office.", HOME_FAQS),
    section(HUB_H1_TEXT, "/staffing", strip(HUB_INTRO) || HUB_META.description, HUB_FAQS),
    section(EMPLOYERS_H1_TEXT, "/employers", strip(EMPLOYERS_INTRO) || EMPLOYERS_META.description, EMPLOYER_FAQS),
    ...pages.map((p) => section(p.h1Text, p.path, p.meta.description, p.faqs.items)),
    "# Articles for employers",
    ...publishedInsights().map((a) => `- [${a.title}](${SITE_URL}${insightHref(a.slug)}) (reviewed ${a.dateReviewed || a.datePublished}): ${a.standfirst}`),
    "",
  ];

  const jobs = await getJobs();
  if (jobs.length) {
    out.push(
      `# Where Job Nexus HR is hiring now (${totalOpenings(jobs)} openings, ${new Date().toISOString().slice(0, 10)})`,
      ...cityHubs(jobs).map((c) => `- ${c.label}: ${c.openings} openings, ${SITE_URL}${c.path}`),
      `Full list with links: ${SITE_URL}/llms.txt and ${SITE_URL}/jobs`,
      ""
    );
  }

  return new Response(out.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=1800, stale-while-revalidate=3600" },
  });
}
