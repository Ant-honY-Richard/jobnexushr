/**
 * Options shared by the employer forms (ContactForm "Hiring need", QuickEnquiry "What do you need").
 * Each service slug from lib/services.ts maps to one option, so `?service=<slug>` or a page's
 * `service` prop can pre-select it.
 */
export const NEED_BY_SERVICE: Record<string, string> = {
  "contract-staffing": "Contract, temporary or seasonal staff",
  "volume-staffing": "Bulk / volume hiring",
  "permanent-recruitment": "Permanent hire",
  payroll: "Payroll for my workforce",
  compliance: "PF, ESI and statutory compliance",
  "workforce-management": "Day-to-day workforce management",
};

export const NOT_SURE = "Not sure yet";

export const HIRING_NEEDS = [...Object.values(NEED_BY_SERVICE), NOT_SURE];

/** Headcount ranges (optional). Ranges, not numbers we promise. */
export const HEADCOUNT = ["1–5 people", "6–20 people", "21–50 people", "51–200 people", "More than 200", "Not sure yet"];

/** The need label for a service slug, or null if the slug is unknown. */
export const needForService = (slug: string | null | undefined) => (slug && NEED_BY_SERVICE[slug]) || null;
