import Link from "next/link";
import type { FaqItem, TextItem } from "@/lib/page-content";

/**
 * /employers — navigational "how to hire through us" page (no head keyword, keyword map §3).
 * It explains the engagement from first call to steady state; it does NOT list or compare services
 * (that is /staffing). No timelines, response-time promises or numbers.
 */
const A = "font-medium text-dark-green underline underline-offset-2";

export const EMPLOYERS_META = {
  title: "How to Hire Through Job Nexus HR | For Employers",
  description:
    "How hiring through Job Nexus HR works, from the first call to a steady team: what we need at the brief, what you get in writing and who you deal with.",
  path: "/employers",
};

export const EMPLOYERS_H1_TEXT = "How to hire through Job Nexus HR";

export const EMPLOYERS_INTRO =
  "Whether you need one supervisor or a full shift at a site anywhere in India, working with us follows the same path. Here is each step, what we ask of you and what you can hold us to.";

/** Engagement steps: what you do and what we do at each one. */
export const ENGAGEMENT: { title: string; you: string; us: string }[] = [
  {
    title: "First conversation",
    you: "Tell us the roles, rough numbers, the site and when you need people. A form, a call or a WhatsApp message all work.",
    us: "A person reads it and calls you back to understand the requirement and what has gone wrong with hiring before.",
  },
  {
    title: "The brief",
    you: "Walk us through the work, the shifts, the pay and the people your supervisors will need.",
    us: "Your account manager writes the brief down, visits the site where it helps, and checks it back with you.",
  },
  {
    title: "Proposal and contract",
    you: "Review the proposal and the terms, ask questions, and sign when you are satisfied.",
    us: "We set out the scope, our fees, the replacement term, reporting and who handles what, before any work starts.",
  },
  {
    title: "Finding the people",
    you: "Give feedback on candidates or the first batch, and make interview time available where needed.",
    us: "We source, screen and verify identity and documents, and keep you updated against the plan.",
  },
  {
    title: "Day one",
    you: "Have the induction, supervisor and attendance set-up ready for the people arriving.",
    us: "People arrive briefed on the site, the shift and who they report to. Paperwork is done before they start.",
  },
  {
    title: "Steady state",
    you: "Tell us early about changes in volume, shifts or roles, and join the regular reviews.",
    us: "Attendance, replacements, payroll where we run it, and worker concerns, with the same account manager.",
  },
];

export const BRIEF_NEEDS: { must: string[]; helpful: string[] } = {
  must: [
    "The roles and what each one involves day to day",
    "How many people, and from when",
    "Site location and shift timings",
    "Pay and any allowances or overtime rules",
    "Who the people will report to on site",
  ],
  helpful: [
    "What went wrong with previous hiring or agencies",
    "Your peak periods across the year",
    "Facilities on site: canteen, transport, lockers",
    "Your own attendance system, if you have one",
    "Any checks your clients or auditors require",
  ],
};

export const IN_WRITING_ITEMS: TextItem[] = [
  { title: "The scope", body: "Roles, numbers, sites, shifts and how long the arrangement runs." },
  { title: "Who employs the people", body: "Your payroll or ours, and who pays salaries and statutory contributions." },
  { title: "Our fees", body: "What you pay and when, set out in the proposal before you sign." },
  { title: "The replacement term", body: "How leavers or poor fits are replaced, agreed per contract before work starts." },
  { title: "Reporting and reviews", body: "What we report, how often, and when we meet to review it." },
];

export const TEAM: { title: string; body: string }[] = [
  {
    title: "Your account manager",
    body: "Your one point of contact from the first brief onwards. They know your site and your people, and they stay after day one.",
  },
  {
    title: "Hiring team",
    body: "Sources and screens candidates against your brief, and checks identity and documents. You hear about their work through your account manager.",
  },
  {
    title: "Payroll and compliance",
    body: "Runs salaries and statutory contributions for people on our payroll and prepares the monthly proof you receive.",
  },
  {
    title: "Operations",
    body: "Tracks attendance, arranges cover and follows up with new joiners in their first weeks.",
  },
];

export const EMPLOYER_FAQS: FaqItem[] = [
  {
    q: "What is the first step?",
    a: "Send us the roles, rough numbers and the site through the form on this page, or call us. You don't need a finished job description; working that out is part of the brief.",
  },
  {
    q: "Do we have to sign anything before you start looking?",
    a: "Yes. We agree the terms in writing before sourcing begins, including the fees and the replacement term. It protects both sides and means nothing important rests on a phone call.",
  },
  {
    q: "Is there a minimum number of people?",
    a: "No fixed minimum. We work on single specialist hires as well as full shifts. If a requirement is not something we can do well, we will tell you at the first conversation.",
  },
  {
    q: "Who do we call when something goes wrong?",
    a: "Your account manager, every time. You won't be passed between departments; they bring in the hiring, payroll or operations team behind them.",
  },
  {
    q: "Which service should we choose?",
    text: "You don't need to decide before you call. If you'd like to read first, our services page explains contract staffing, bulk hiring, permanent recruitment, payroll, compliance and workforce management, and which situation each one suits.",
    a: (
      <>
        You don&apos;t need to decide before you call. If you&apos;d like to read first, our{" "}
        <Link href="/staffing" className={A}>
          services page
        </Link>{" "}
        explains contract staffing, bulk hiring, permanent recruitment, payroll, compliance and workforce management, and which situation each
        one suits.
      </>
    ),
  },
  {
    q: "What should we ask any agency before signing?",
    text: "Who employs the workers, how PF and ESI proof reaches you, what the replacement term is and who your single contact will be. Our article with twelve questions to ask a staffing agency before you sign covers the rest.",
    a: (
      <>
        Who employs the workers, how PF and ESI proof reaches you, what the replacement term is and who your single contact will be. Our article
        with{" "}
        <Link href="/insights/questions-to-ask-staffing-agency" className={A}>
          twelve questions to ask a staffing agency before you sign
        </Link>{" "}
        covers the rest.
      </>
    ),
  },
];
