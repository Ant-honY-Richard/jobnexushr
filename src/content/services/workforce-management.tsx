import Link from "next/link";
import type { DeepPageContent } from "@/lib/page-content";

/**
 * /workforce-management — primary keyword "manpower outsourcing services" / on-site workforce management.
 * Angle: what happens AFTER day one (attendance, shift gaps, replacements, first-weeks check-ins, grievances,
 * regular reviews). Carries the retention positioning most directly. Payroll and statutory filings belong to
 * /payroll and /staffing/compliance — link, don't repeat. No counts, ratios or response-time promises.
 */
const A = "font-medium text-dark-green underline underline-offset-2";

export const WORKFORCE_MANAGEMENT: DeepPageContent = {
  kind: "service",
  slug: "workforce-management",
  path: "/workforce-management",
  meta: {
    title: "Manpower Outsourcing Services in India | Job Nexus HR",
    description:
      "Manpower outsourcing across India: attendance, shift gaps, replacements, first-weeks check-ins, grievances and regular reviews, by one team.",
  },
  label: "Workforce Management",
  h1: (
    <>
      Manpower outsourcing services in India, managed after day one.
    </>
  ),
  h1Text: "Manpower outsourcing services in India, managed after day one",
  intro: (
    <>
      Getting people to your site is the start. Job Nexus HR manages the workforce we place across India from then
      on: attendance, shift gaps, replacements, worker concerns and regular reviews with you.{" "}
      <span className="text-ink">We know who we&apos;re sending, which is why they stay.</span>
    </>
  ),
  visual: { asset: "page-workforce", icon: "workforce" },

  problem: {
    eyebrow: "After the first day",
    heading: (
      <>
        The hiring is done. The real work starts.
      </>
    ),
    lead: "Many staffing problems show up after people have started, when the agency that placed them has moved on.",
    points: [
      {
        title: "Absences nobody follows up",
        body: "A worker misses two shifts and no one asks why. By the time anyone does, they have taken another job.",
      },
      {
        title: "Shift gaps land on supervisors",
        body: "Your supervisors end up ringing round for cover instead of running the floor.",
      },
      {
        title: "Small complaints become resignations",
        body: "A wrong deduction, a missing ID card or a problem with a co-worker. If workers have nowhere to take it, they leave.",
      },
      {
        title: "No regular conversation",
        body: "Without a review, the same issues repeat month after month and nobody owns fixing them.",
      },
    ],
  },

  included: {
    heading: (
      <>
        What we manage day to day.
      </>
    ),
    intro: "For the people we place at your site, run by your account manager and the team behind them.",
    items: [
      { icon: "attendance", title: "Attendance", body: "Daily attendance reconciled with your site records, and every absence followed up with the worker." },
      { icon: "deploy", title: "Shift gaps", body: "When someone is absent or a shift is short, we arrange cover so your supervisors don't have to." },
      { icon: "continuity", title: "Replacements", body: "Leavers replaced under the term in your contract, briefed on what went wrong the first time." },
      { icon: "understand", title: "First-weeks check-ins", body: "New joiners hear from us in their first weeks, before a small problem turns into a resignation." },
      { icon: "message", title: "Grievances", body: "Workers have a clear route to raise a concern with us, and serious issues are escalated to you." },
      { icon: "requirement", title: "Regular reviews", body: "A scheduled conversation with your managers about attendance, leavers, concerns and what to change." },
    ],
  },

  steps: {
    eyebrow: "The rhythm of it",
    heading: (
      <>
        What happens, and when.
      </>
    ),
    intro: "Workforce management is a routine, not a hotline. This is the rhythm we agree with you.",
    items: [
      { title: "Every shift", body: "Attendance captured and checked, absences followed up, gaps covered." },
      { title: "In the first weeks", body: "Check-ins with every new joiner, and quick fixes for early problems." },
      { title: "Every month", body: "A review with your managers and a report on attendance, leavers and concerns." },
      { title: "When something goes wrong", body: "One person to call, a replacement under your contract, and the cause written down." },
    ],
  },

  suits: {
    heading: (
      <>
        Where on-site management matters most.
      </>
    ),
    intro: "It earns its keep wherever attendance on a given day decides whether the work gets done.",
    items: [
      {
        title: "Multi-shift warehouses",
        body: "Sites running round the clock, where one short shift holds up dispatch for the next.",
        industry: "warehousing-logistics",
      },
      {
        title: "Dark stores and fulfilment centres",
        body: "Small teams at many locations, where one absence is a large share of the shift.",
        industry: "ecommerce-quick-commerce",
      },
      {
        title: "Stores in peak season",
        body: "Festive teams that need to stay steady through the busiest weeks of the year.",
        industry: "retail",
      },
      {
        title: "Teams placed through bulk hiring",
        body: (
          <>
            Large groups who joined together through{" "}
            <Link href="/staffing/volume-staffing" className={A}>
              volume staffing
            </Link>{" "}
            and need close attention in their first weeks.
          </>
        ),
      },
    ],
  },

  inWriting: {
    heading: (
      <>
        What you get in writing.
      </>
    ),
    intro: "How the workforce is managed after day one is agreed before it starts, so both sides know what to expect.",
    items: [
      { title: "Your account manager", body: "Who you call about attendance, a gap in a shift or a problem on the floor." },
      { title: "Attendance reporting", body: "What is reported, how often and in what format, matched to your own records." },
      { title: "The replacement term", body: "How and on what basis leavers are replaced, agreed per contract before work starts." },
      { title: "The review schedule", body: "How often we meet your managers and what each review covers." },
      { title: "The escalation route", body: "How worker concerns are handled, and when they are brought to you." },
    ],
  },
  clientKeeps: {
    heading: "What stays with your site team",
    items: [
      "Directing the work and setting the shift plan",
      "Supervising people on the floor",
      "Telling us early about changes in volume or shifts",
      "Safe working conditions and the facilities workers need",
    ],
  },

  faqs: {
    heading: (
      <>
        Questions about workforce management.
      </>
    ),
    items: [
      {
        q: "How is this different from contract staffing?",
        text: "Contract staffing decides who employs the workers: they are on our payroll. Workforce management is how they are looked after once they are at your site. The two usually go together.",
        a: (
          <>
            <Link href="/staffing/contract-staffing" className={A}>
              Contract staffing
            </Link>{" "}
            decides who employs the workers: they are on our payroll. Workforce management is how they are looked after once they are at your
            site. The two usually go together.
          </>
        ),
      },
      {
        q: "Does someone from Job Nexus HR work at our site?",
        a: "Your account manager knows the site and the team, and can visit or walk through it with you on a call. Whether we also place a coordinator on site depends on the size of the workforce and the shifts, and is agreed with you in the contract.",
      },
      {
        q: "Why do check-ins in the first weeks matter?",
        text: "Because that is when a small problem is most likely to turn into a resignation: the commute, the shift, a pay question or the work not matching what they were told. Our article on why warehouse hires leave in the first 30 days explains what we look for.",
        a: (
          <>
            Because that is when a small problem is most likely to turn into a resignation: the commute, the shift, a pay question or the
            work not matching what they were told. Our article on{" "}
            <Link href="/insights/reduce-early-attrition-warehouse-hires" className={A}>
              why warehouse hires leave in the first 30 days
            </Link>{" "}
            explains what we look for.
          </>
        ),
      },
      {
        q: "How do workers raise a complaint?",
        a: "They can raise it with us directly rather than through your supervisors. We look into it, sort out what is ours to sort, such as pay or documents, and bring anything that involves your site to you.",
      },
      {
        q: "What do the regular reviews cover?",
        a: "Attendance, leavers and the reasons they gave, replacements made, open concerns and any changes coming up in volume or shifts. Each review ends with a short list of actions and who owns them.",
      },
      {
        q: "Can you manage people we have hired ourselves?",
        a: "If they are employed on our payroll through third-party payroll, yes. For your own employees, tell us what you need and we will tell you honestly whether we can help.",
      },
    ],
  },

  related: ["contract-staffing", "volume-staffing", "payroll"],
  articles: ["reduce-early-attrition-warehouse-hires", "festive-season-staffing-plan-bengaluru", "questions-to-ask-staffing-agency"],
};

/** Detail for the page's own "rhythm" board (same order as `steps.items`). */
export const WORKFORCE_RHYTHM: string[][] = [
  ["Attendance reconciled with your site records", "Every absent worker contacted", "Cover arranged for short shifts"],
  ["A check-in with every new joiner", "Early problems with pay, ID or commute fixed", "Feedback passed to your supervisors"],
  ["A review meeting with your managers", "A report on attendance, leavers and concerns", "Actions agreed and owned"],
  ["One person to call", "A replacement under your contract", "The cause recorded so it isn't repeated"],
];
