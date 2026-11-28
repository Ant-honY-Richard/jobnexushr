import Link from "next/link";
import type { ReactNode } from "react";
import type { FaqItem } from "@/lib/page-content";

/**
 * /staffing hub — primary keyword "manpower consultancy in India" (+ manpower agency, manpower supply
 * services). This is the one page that uses the Indian "manpower" vocabulary as its head term. Each service
 * gets a 2–3 sentence summary written for this page (not the lib/services.ts card copy) and a descriptive link.
 */
const A = "font-medium text-dark-green underline underline-offset-2";

export const HUB_META = {
  title: "Manpower Consultancy in India | Job Nexus HR",
  description:
    "Manpower consultancy for employers across India: contract and bulk staffing, permanent hiring, payroll, statutory compliance and management, one contact.",
  path: "/staffing",
};

export const HUB_H1_TEXT = "Manpower consultancy in India";

export const HUB_INTRO =
  "Job Nexus HR is a manpower agency for employers across India who need people at a site, a few key hires, or someone to run payroll and compliance for a changing workforce. Six services, and one account manager who stays with you after people start.";

/** Summary + descriptive link text for each service slug (order follows lib/services.ts). */
export const HUB_SERVICES: Record<string, { summary: string; link: string; whoEmploys: string }> = {
  "contract-staffing": {
    summary:
      "We find the people, employ them on our payroll and place them at your site, paying their salaries, PF, ESI and professional tax. You direct the work. It covers long assignments as well as temporary cover and seasonal peaks.",
    link: "How contract staffing works",
    whoEmploys: "Job Nexus HR",
  },
  "volume-staffing": {
    summary:
      "For when you need many people at once: a new site, an added shift or a festive peak. We check the site is ready, screen every applicant the same way and start people in batches your supervisors can induct.",
    link: "How we run bulk hiring",
    whoEmploys: "You or Job Nexus HR",
  },
  "permanent-recruitment": {
    summary:
      "For long-term roles that should be on your own payroll, from supervisors to specialist office hires. A calibrated brief, a shortlist with reasons, background and reference checks, and follow-through until joining day.",
    link: "How a permanent search runs",
    whoEmploys: "You",
  },
  payroll: {
    summary:
      "We run the monthly payroll cycle for your own employees, or employ people you have chosen through third-party payroll. Attendance in, salaries and statutory contributions out, and a report you can check.",
    link: "Payroll and third-party payroll explained",
    whoEmploys: "You, or Job Nexus HR for third-party payroll",
  },
  compliance: {
    summary:
      "PF, ESI, professional tax, labour welfare fund and registers for every worker on our payroll, with the proof sent to you each month so you can carry out your own checks as principal employer.",
    link: "What we file and what you receive",
    whoEmploys: "Job Nexus HR",
  },
  "workforce-management": {
    summary:
      "What happens after day one: attendance, cover for shift gaps, replacements, check-ins with new joiners, a route for worker concerns and regular reviews with your managers.",
    link: "How we manage people after day one",
    whoEmploys: "Usually Job Nexus HR",
  },
};

export const HUB_INDUSTRIES: { slug: string; body: string }[] = [
  {
    slug: "warehousing-logistics",
    body: "Pickers, packers, loaders, inventory staff and shift supervisors for warehouses and distribution centres, wherever your sites are in India.",
  },
  {
    slug: "ecommerce-quick-commerce",
    body: "Teams for dark stores, fulfilment centres and last-mile operations that grow for sale days and come back down.",
  },
  {
    slug: "retail",
    body: "Store staff and team leads for openings and festive seasons, at one store or several.",
  },
];

export const HUB_FAQ_HEADING: ReactNode = (
  <>
    Choosing the right service.
  </>
);

export const HUB_FAQS: FaqItem[] = [
  {
    q: "What does a manpower consultancy do?",
    a: "It supplies the people a business needs and, depending on the arrangement, employs them too. Some employers want help finding staff who will join their own payroll; others want people supplied and employed by the agency. We do both, and run payroll, compliance and day-to-day management around them.",
  },
  {
    q: "Should the people be on our payroll or yours?",
    text: "If the role is long-term and you want the person as your own employee, permanent recruitment. If the work rises and falls, or you would rather not carry the headcount, contract staffing puts them on our payroll. If you have already chosen the people but don't want them on your payroll, third-party payroll. Our guide comparing contract staffing, third-party payroll and permanent hiring goes through the trade-offs.",
    a: (
      <>
        If the role is long-term and you want the person as your own employee, permanent recruitment. If the work rises and falls, or you would
        rather not carry the headcount, contract staffing puts them on our payroll. If you have already chosen the people but don&apos;t want them
        on your payroll, third-party payroll. Our guide comparing{" "}
        <Link href="/insights/contract-staffing-vs-third-party-payroll-vs-permanent-hiring" className={A}>
          contract staffing, third-party payroll and permanent hiring
        </Link>{" "}
        goes through the trade-offs.
      </>
    ),
  },
  {
    q: "What is the difference between volume staffing and contract staffing?",
    a: "Volume staffing is about how many people and how quickly: it is the way we recruit in large numbers. Contract staffing is about who employs them. A bulk hiring drive can fill roles on your payroll or on ours.",
  },
  {
    q: "Do you work outside Bengaluru?",
    a: "Yes. We work with employers across India. Our head office is in Bengaluru, and your account manager runs your account from there whichever state your sites are in. Some rules, such as professional tax and labour welfare fund, differ from state to state, so we check which ones apply to your sites before anyone starts.",
  },
  {
    q: "Can we combine services?",
    a: "Yes. Bulk hiring onto our payroll, for example, sits naturally with workforce management and statutory compliance. Whatever the mix, you keep one account manager.",
  },
  {
    q: "We are not sure what we need. Where do we start?",
    a: "Tell us the roles, the rough numbers, the site and what has gone wrong before. We will suggest the arrangement that fits, and say plainly if something is not a good fit for us.",
  },
  {
    q: "Do you charge job seekers?",
    a: "No. Job Nexus HR never charges candidates a fee. Employers pay for our services under the terms set out in their contract.",
  },
];
