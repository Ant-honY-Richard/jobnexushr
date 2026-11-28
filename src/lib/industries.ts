import type { IconName } from "@/components/icons/JNIcon";
import type { Job } from "@/lib/valiro";

/**
 * Industries with their own deep page (owner decision 2026-11-17: only where the live job feed shows
 * real activity). Every other sector stays on the /industries hub only. Used by the navbar Industries
 * panel, the footer, SuitsList links, the /industries hub and the sitemap.
 */
export type IndustryPage = {
  slug: string;
  name: string;
  /** One plain line for menus and cards. */
  short: string;
  icon: IconName;
  href: string;
  /** Photo used in the navbar Industries panel and mobile menu (cropped from the owner's artwork, 2026-11-18; people photos for the three pages). */
  image: { src: string; alt: string };
};

export const INDUSTRY_PAGES: IndustryPage[] = [
  {
    slug: "warehousing-logistics",
    name: "Warehousing & Logistics",
    short: "Pickers, packers, loaders and shift supervisors",
    icon: "logistics",
    href: "/industries/warehousing-logistics",
    image: { src: "/visuals/industry-supervisor.webp", alt: "A warehouse supervisor in a hi-vis vest checking a tablet beside stacked racks and a forklift" },
  },
  {
    slug: "ecommerce-quick-commerce",
    name: "E-commerce & Quick-commerce",
    short: "Dark stores, fulfilment and last-mile teams",
    icon: "ecommerce",
    href: "/industries/ecommerce-quick-commerce",
    image: { src: "/visuals/industry-rider.webp", alt: "A smiling delivery rider in a green shirt and helmet with an insulated delivery bag on a scooter" },
  },
  {
    slug: "retail",
    name: "Retail",
    short: "Store staff and festive-season cover",
    icon: "retail",
    href: "/industries/retail",
    image: { src: "/visuals/industry-shopper.webp", alt: "A shopper pushing a trolley of fresh produce down a supermarket aisle" },
  },
];

/**
 * Sectors we also recruit for but that have no page of their own: shown in the navbar Industries panel
 * and linked to the "other sectors" list on /industries (never to pages that don't exist).
 */
export const OTHER_SECTORS: { name: string; image: { src: string; alt: string } }[] = [
  { name: "IT & Technology", image: { src: "/visuals/industry-it.webp", alt: "A laptop showing code on a desk" } },
  { name: "Manufacturing", image: { src: "/visuals/industry-manufacturing.webp", alt: "A robotic arm on a factory production line" } },
  { name: "Healthcare", image: { src: "/visuals/industry-healthcare.webp", alt: "A doctor holding a stethoscope" } },
  { name: "Banking & finance", image: { src: "/visuals/industry-finance.webp", alt: "Stacks of coins in front of a rising chart" } },
];
export const OTHER_SECTORS_HREF = "/industries#other-sectors";

export const industryBySlug = (slug: string) => INDUSTRY_PAGES.find((i) => i.slug === slug);

/* ── Live openings on industry pages ──────────────────────────────────────
 * Which current Valiro openings (lib/valiro.ts) appear on which industry page.
 *
 * A job belongs to a page when its feed `industry` is in `industries` (the feed sets it from the hiring
 * company: Retail, Logistics, Home Services, HR & Recruitment, or Staffing for unknown companies) and its
 * `role` matches one of `roles`. `roles` is also the display priority: one job per pattern is taken in
 * turn, so a page shows a mix of roles rather than four of the same.
 *
 * Pages are filled in ASSIGN_ORDER and a job is used on one page only (retail claims the Retail-industry
 * openings first, then warehousing, then e-commerce takes the delivery roles and any pickers left).
 * Work-from-home jobs never appear. Openings in Bengaluru are listed first.
 */
type FeedRule = { industries: string[]; roles: RegExp[] };

export const INDUSTRY_FEED: Record<string, FeedRule> = {
  retail: {
    industries: ["Retail"],
    roles: [/store|cashier|sales|promoter|merchandis/i, /supervisor|team leader/i, /loader|process associate|picker|packer/i, /./],
  },
  "warehousing-logistics": {
    industries: ["Logistics", "Staffing"],
    roles: [/loader|unloader/i, /station associate|process associate|sorter/i, /picker|packer/i, /forklift|inventory|warehouse|shift supervisor/i],
  },
  "ecommerce-quick-commerce": {
    industries: ["Logistics", "Staffing", "E-commerce"],
    roles: [/delivery|rider/i, /van associate/i, /picker|packer|dark store/i, /sorter|returns/i],
  },
};

const ASSIGN_ORDER = ["retail", "warehousing-logistics", "ecommerce-quick-commerce"];

const inBengaluru = (j: Job) => j.citySlugs.some((c) => c === "bengaluru" || c === "bangalore");
const rank = (a: Job, b: Job) =>
  Number(inBengaluru(b)) - Number(inBengaluru(a)) || b.openings - a.openings || b.datePosted.localeCompare(a.datePosted);

/** Up to `limit` current openings per industry slug (see the rules above). */
export function openingsByIndustry(jobs: Job[], limit = 4): Record<string, Job[]> {
  const used = new Set<number>();
  const out: Record<string, Job[]> = {};
  for (const slug of ASSIGN_ORDER) {
    const rule = INDUSTRY_FEED[slug];
    const pool = jobs.filter((j) => !j.remote && !used.has(j.id) && rule.industries.includes(j.industry));
    // One queue per role pattern (a job joins the first pattern it matches), best first.
    const queues = rule.roles.map(() => [] as Job[]);
    for (const j of pool) {
      const i = rule.roles.findIndex((re) => re.test(j.role));
      if (i >= 0) queues[i].push(j);
    }
    queues.forEach((q) => q.sort(rank));
    const picked: Job[] = [];
    while (picked.length < limit && queues.some((q) => q.length)) {
      for (const q of queues) {
        const j = q.shift();
        if (j && picked.length < limit) picked.push(j);
      }
    }
    picked.sort((a, b) => Number(inBengaluru(b)) - Number(inBengaluru(a)));
    picked.forEach((j) => used.add(j.id));
    out[slug] = picked;
  }
  return out;
}

export const industryOpenings = (jobs: Job[], slug: string, limit = 4) => openingsByIndustry(jobs, limit)[slug] ?? [];
