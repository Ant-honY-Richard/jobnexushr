/**
 * Insight articles (master plan §6) — `/insights` hub and `/insights/<slug>`.
 *
 * This file holds the article *metadata* only (safe to import anywhere, no JSX). The article bodies live
 * in `src/components/insights/articles/` and are looked up by slug in the page.
 *
 * `published: true` means the page exists — RelatedLinks and other link lists only show published
 * articles, so nothing links to a 404. Titles: `title` is the H1; `seoTitle` is the <title> (≤ 60 chars);
 * `description` is the meta description (120–155 chars).
 */
export type InsightCluster = "staffing" | "compliance" | "workforce" | "planning";

export const INSIGHT_CLUSTERS: { id: InsightCluster; label: string; blurb: string }[] = [
  { id: "staffing", label: "Staffing & hiring", blurb: "Choosing a hiring model and an agency you can hold to account." },
  { id: "compliance", label: "Compliance & payroll", blurb: "PF, ESI and contract labour rules, read from the official texts." },
  { id: "workforce", label: "Workforce & retention", blurb: "Keeping the people you hire past their first month." },
  { id: "planning", label: "Peak planning", blurb: "Planning for warehouses, dark stores and seasonal peaks." },
];

export type Insight = {
  slug: string;
  /** H1 and card title. */
  title: string;
  /** One-line summary for link cards (RelatedLinks). */
  short: string;
  published: boolean;
  /** <title>, ≤ 60 characters, used as-is. */
  seoTitle: string;
  /** Meta description, 120–155 characters. */
  description: string;
  /** Standfirst under the H1 (1–2 sentences). */
  standfirst: string;
  cluster: InsightCluster;
  /** ISO dates (YYYY-MM-DD). */
  datePublished: string;
  dateReviewed: string;
  readingMinutes: number;
  /** The search query the article is written to answer. */
  targetQuery: string;
  /** Legal-adjacent: shows the "general information, not legal advice" note with the date sources were checked. */
  legalChecked?: string;
  /** Related article slugs (2–3). */
  related: string[];
};

const LAUNCH = "2026-11-17";

export const INSIGHTS: Insight[] = [
  {
    slug: "contract-staffing-vs-third-party-payroll-vs-permanent-hiring",
    title: "Contract staffing, third-party payroll or permanent hiring: which fits your situation",
    short: "Who employs the worker in each model, who pays PF and ESI, and when each one makes sense.",
    published: true,
    seoTitle: "Contract Staffing vs Third-Party Payroll vs Permanent Hiring",
    description:
      "Who is the employer, who pays PF and ESI, who supervises and how it ends: a comparison of contract staffing, third-party payroll and permanent hiring.",
    standfirst:
      "Three ways to put people to work at your site. They differ less in what the worker does than in who employs them, who carries the paperwork and how the arrangement ends.",
    cluster: "staffing",
    datePublished: LAUNCH,
    dateReviewed: LAUNCH,
    readingMinutes: 7,
    targetQuery: "contract staffing vs third party payroll vs permanent hiring",
    legalChecked: LAUNCH,
    related: ["pf-esi-responsibility-contract-staff", "questions-to-ask-staffing-agency", "contract-labour-compliance-checklist-karnataka"],
  },
  {
    slug: "pf-esi-responsibility-contract-staff",
    title: "Who pays PF and ESI when you use contract staff?",
    short: "The agency pays, but the law leaves the principal employer exposed. What to check every month.",
    published: true,
    seoTitle: "Who Pays PF and ESI for Contract Staff? | Job Nexus HR",
    description:
      "The agency pays PF and ESI, but the Code on Social Security still leaves the principal employer exposed. What the law says and which records to ask for.",
    standfirst:
      "The agency is meant to register, deduct and pay. But if it does not, the law lets the authorities look to you, so the monthly proof matters more than the promise.",
    cluster: "compliance",
    datePublished: LAUNCH,
    dateReviewed: LAUNCH,
    readingMinutes: 7,
    targetQuery: "principal employer liability PF ESI contract labour",
    legalChecked: LAUNCH,
    related: ["contract-labour-compliance-checklist-karnataka", "questions-to-ask-staffing-agency", "contract-staffing-vs-third-party-payroll-vs-permanent-hiring"],
  },
  {
    slug: "contract-labour-compliance-checklist-karnataka",
    title: "Contract labour rules for Karnataka employers: a checklist before you engage an agency",
    short: "What the OSH Code now requires, where Karnataka’s rules stand, and what to keep on file.",
    published: true,
    seoTitle: "Contract Labour Checklist for Karnataka Employers (2026)",
    description:
      "Contract labour now falls under the OSH Code. A Karnataka checklist: coverage, the agency’s licence, wages, welfare and the records to keep on file.",
    standfirst:
      "The Contract Labour Act of 1970 has been replaced by the Occupational Safety, Health and Working Conditions Code. Karnataka’s own rules are still catching up, which makes careful paperwork more important, not less.",
    cluster: "compliance",
    datePublished: LAUNCH,
    dateReviewed: LAUNCH,
    readingMinutes: 8,
    targetQuery: "contract labour licence Karnataka",
    legalChecked: LAUNCH,
    related: ["pf-esi-responsibility-contract-staff", "questions-to-ask-staffing-agency", "festive-season-staffing-plan-bengaluru"],
  },
  {
    slug: "reduce-early-attrition-warehouse-hires",
    title: "The first 30 days: why warehouse hires leave early and what keeps them",
    short: "Most early exits trace back to a few causes you can check for before and after day one.",
    published: true,
    seoTitle: "Early Attrition in Warehouse Hires: The First 30 Days",
    description:
      "Why new warehouse workers leave in their first month, and what keeps them: honest job previews, a planned first day, check-ins and clear payslips.",
    standfirst:
      "A warehouse hire who leaves in week two costs you the recruiting, the training and the shift they were meant to cover. The causes are rarely mysterious, and most of them are fixable.",
    cluster: "workforce",
    datePublished: LAUNCH,
    dateReviewed: LAUNCH,
    readingMinutes: 6,
    targetQuery: "how to reduce attrition in warehouse workers",
    related: ["festive-season-staffing-plan-bengaluru", "questions-to-ask-staffing-agency", "contract-staffing-vs-third-party-payroll-vs-permanent-hiring"],
  },
  {
    slug: "questions-to-ask-staffing-agency",
    title: "Twelve questions to ask a staffing agency before you sign",
    short: "The questions that separate a careful agency from a fast one, and what a good answer sounds like.",
    published: true,
    seoTitle: "12 Questions to Ask a Staffing Agency Before You Sign",
    description:
      "Twelve questions for any staffing agency: who employs the workers, licences, PF and ESI proof, screening, replacements and how the contract ends.",
    standfirst:
      "Every agency says it is fast and compliant. These questions make it show you, and the answers tell you more about the next twelve months than any presentation will.",
    cluster: "staffing",
    datePublished: LAUNCH,
    dateReviewed: LAUNCH,
    readingMinutes: 6,
    targetQuery: "questions to ask a staffing agency",
    legalChecked: LAUNCH,
    related: ["pf-esi-responsibility-contract-staff", "contract-labour-compliance-checklist-karnataka", "reduce-early-attrition-warehouse-hires"],
  },
  {
    slug: "festive-season-staffing-plan-bengaluru",
    title: "Planning festive-season staffing for warehouses and dark stores",
    short: "A week-by-week plan for peak cover, from forecast to ramp-down.",
    published: true,
    seoTitle: "Festive-Season Staffing Plan for Warehouses and Dark Stores",
    description:
      "A week-by-week festive staffing plan for warehouses and dark stores in India: forecasting, hiring waves, induction, compliance limits and ramp-down.",
    standfirst:
      "Peak season is predictable; the scramble usually is not. A plan that starts two months out turns a hiring rush into a series of small, checkable steps.",
    cluster: "planning",
    datePublished: LAUNCH,
    dateReviewed: LAUNCH,
    readingMinutes: 6,
    targetQuery: "festive season hiring plan warehouse",
    legalChecked: LAUNCH,
    related: ["reduce-early-attrition-warehouse-hires", "contract-labour-compliance-checklist-karnataka", "contract-staffing-vs-third-party-payroll-vs-permanent-hiring"],
  },
];

export const insightBySlug = (slug: string) => INSIGHTS.find((i) => i.slug === slug);
export const insightHref = (slug: string) => `/insights/${slug}`;
export const publishedInsights = () => INSIGHTS.filter((i) => i.published);

/** "17 November 2026" from an ISO date (fixed locale so server and client agree). */
export function formatInsightDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d} ${months[m - 1]} ${y}`;
}
