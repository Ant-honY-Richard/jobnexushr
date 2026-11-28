import type { IconName } from "@/components/icons/JNIcon";

/**
 * Single source for the six services: used by /staffing, the navbar mega panel, the footer, the
 * service finder, home Services, related-service links, QuickEnquiry and the Organization JSON-LD.
 * Background verification is NOT a service (owner decision 2026-11-17): it is a step inside hiring,
 * and /staffing/bgv permanently redirects to /staffing.
 */
export type Service = {
  code: string;
  slug: string;
  href: string;
  name: string;
  icon: IconName;
  head: string;
  body: string;
  /** Plain-language situation used by the service finder ("If you need …"). */
  need: string;
  /** Few-word subtitle for menus. */
  short: string;
  detail: string[];
};

export const SERVICES: Service[] = [
  {
    code: "01",
    slug: "contract-staffing",
    short: "Our payroll, your site",
    href: "/staffing/contract-staffing",
    name: "Contract Staffing",
    icon: "deploy",
    head: "People at your site. On our payroll.",
    body: "Contract, temporary and seasonal workers who work at your site while Job Nexus HR employs them, pays them and handles PF, ESI and PT.",
    need: "People for a fixed period or a peak, without adding them to your payroll",
    detail: [
      "Workers employed on our payroll",
      "Salaries, PF, ESI and PT paid by us",
      "Temporary and seasonal cover",
      "Attendance and replacements handled",
      "One account manager throughout",
    ],
  },
  {
    code: "02",
    slug: "volume-staffing",
    short: "Bulk hiring, quickly",
    href: "/staffing/volume-staffing",
    name: "Volume Staffing",
    icon: "volume",
    head: "Scale up without losing control.",
    body: "Bulk hiring for sites, shifts and waves that moves fast without losing track of who is where.",
    need: "Many people, quickly — across shifts, sites or waves",
    detail: [
      "Clear intake for volume roles",
      "Sourcing and screening at scale",
      "Start dates coordinated in batches",
      "Daily attendance and reporting",
      "The same account manager throughout",
    ],
  },
  {
    code: "03",
    slug: "permanent-recruitment",
    short: "Specialist and mid-level hiring",
    href: "/staffing/permanent-recruitment",
    name: "Permanent Recruitment",
    icon: "recruit",
    head: "Hiring that doesn't start over every time.",
    body: "Specialist and mid-level hiring, managed from brief to onboarding by one account manager — with verification as a step before the offer.",
    need: "A few specialist or mid-level hires, done properly",
    detail: [
      "One account manager",
      "Brief and role calibration",
      "Search through our network and the open market",
      "Screening, verification and a shortlist with reasons",
      "Offer and onboarding support",
    ],
  },
  {
    code: "04",
    slug: "payroll",
    short: "Payroll, PF and ESI each month",
    href: "/payroll",
    name: "Managed Payroll",
    icon: "payroll",
    head: "Your people. Our payroll.",
    body: "Salaries and statutory contributions (PF, ESI, PT) calculated and paid every month, with exits settled. Day-to-day attendance and replacements are Workforce Management.",
    need: "Monthly payroll, PF and ESI handled for your workforce",
    detail: [
      "Worker payroll administration",
      "PF, ESI, professional tax",
      "Attendance and shift input handling",
      "Exit and full-and-final settlements",
      "Monthly reconciliation and reporting",
    ],
  },
  {
    code: "05",
    slug: "compliance",
    short: "PF, ESI and labour paperwork",
    href: "/staffing/compliance",
    name: "Statutory Compliance",
    icon: "compliance",
    head: "Compliance that runs in the background.",
    body: "PF, ESI, professional tax and labour paperwork handled as part of your engagement.",
    need: "PF, ESI and labour documentation kept audit-ready",
    detail: [
      "PF and ESI filings",
      "Labour law documentation",
      "Contract and policy support",
      "Audit-ready records",
      "Liaison with statutory authorities",
    ],
  },
  {
    code: "06",
    slug: "workforce-management",
    short: "Support after day one",
    href: "/workforce-management",
    name: "Workforce Management",
    icon: "workforce",
    head: "The real work starts after day one.",
    body: "Day-to-day support after people start — attendance, shift gaps, replacements, grievances and regular reviews. Salaries and statutory contributions are Managed Payroll.",
    need: "Attendance, replacements and escalations handled day to day",
    detail: [
      "Daily attendance coordination",
      "Shift and replacement handling",
      "Attrition tracking and replacement",
      "Grievance escalation handling",
      "Recurring review and reporting",
    ],
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
