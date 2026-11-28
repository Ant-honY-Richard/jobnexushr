import Link from "next/link";
import type { DeepPageContent } from "@/lib/page-content";

/**
 * /payroll — primary keyword "payroll outsourcing services in India", with third-party payroll as its
 * own labelled section (variant card, anchor #third-party-payroll):
 *  (a) managed payroll — the client stays the employer, Job Nexus HR runs the monthly cycle;
 *  (b) third-party payroll — people the client chose are employed on the Job Nexus HR payroll.
 * Statutory filing detail links to /staffing/compliance rather than targeting it. No prices.
 */
const A = "font-medium text-dark-green underline underline-offset-2";

export const PAYROLL: DeepPageContent = {
  kind: "service",
  slug: "payroll",
  path: "/payroll",
  meta: {
    title: "Payroll Outsourcing Services in India | Job Nexus HR",
    description:
      "Payroll run for your team anywhere in India, or third-party payroll for people you choose, with PF, ESI and professional tax handled and one contact.",
  },
  label: "Managed Payroll",
  h1: (
    <>
      Payroll outsourcing services in India, for your team or ours.
    </>
  ),
  h1Text: "Payroll outsourcing services in India",
  intro: (
    <>
      Job Nexus HR runs payroll for employers across India in two ways: for your own employees, with you as the
      employer, or as third-party payroll, where people you have chosen are employed by us.{" "}
      <span className="text-ink">Either way, one account manager owns the monthly cycle.</span>
    </>
  ),
  visual: { asset: "page-payroll", icon: "payroll" },

  problem: {
    eyebrow: "Why employers hand payroll over",
    heading: (
      <>
        Payroll is monthly. So are the mistakes.
      </>
    ),
    lead: "Running salaries for a workforce that changes every month takes more time than most HR teams have.",
    points: [
      {
        title: "Attendance arrives in pieces",
        body: "Shift sheets, overtime and leave come from different people in different formats, and someone has to turn them into pay.",
      },
      {
        title: "Joiners and leavers every month",
        body: "Each one means a registration, a pro-rata salary, a change in contributions and, at the end, a final settlement.",
      },
      {
        title: "Statutory work on top",
        body: "PF, ESI and professional tax have to be calculated, paid and filed correctly for every person, every month.",
      },
      {
        title: "Workers who can't get an answer",
        body: "A missing day or a wrong deduction becomes a queue at the supervisor's desk if no one owns pay questions.",
      },
    ],
  },

  included: {
    heading: (
      <>
        What payroll outsourcing covers.
      </>
    ),
    intro: "The same monthly work in both arrangements. What changes is who the employer is.",
    items: [
      { icon: "attendance", title: "Attendance to pay", body: "Attendance, overtime and leave turned into a salary for each person, with the inputs checked before the run." },
      { icon: "payroll", title: "Salary processing", body: "Gross pay, deductions and net pay calculated, with a payslip for every person." },
      { icon: "compliance", title: "PF, ESI and professional tax", body: "Contributions calculated each month and paid and filed as agreed for the arrangement you choose." },
      { icon: "deploy", title: "Joiners and leavers", body: "New starters set up on payroll, and exits closed with a full-and-final settlement." },
      { icon: "requirement", title: "Monthly reconciliation", body: "A summary that ties headcount, attendance and pay together before you approve it." },
      { icon: "support", title: "Pay questions answered", body: "One place for workers and your HR team to raise a pay query." },
    ],
  },

  variants: {
    eyebrow: "Two ways to run it",
    heading: (
      <>
        Managed payroll or third-party payroll.
      </>
    ),
    intro: "The difference is simple: whose employee the person is. Everything else about the monthly cycle stays the same.",
    items: [
      {
        id: "managed-payroll",
        tag: "Managed payroll",
        title: "You stay the employer. We run the cycle.",
        body: "Your employees stay on your payroll under your own registrations. We take the attendance and changes each month, calculate pay and contributions, produce payslips and prepare the statutory returns, and you approve the run before it goes out.",
        points: [
          "Your company remains the employer",
          "Returns prepared under your registrations",
          "You approve each month's run",
        ],
      },
      {
        id: "third-party-payroll",
        tag: "Third-party payroll",
        title: "You choose the people. We employ them.",
        body: "You have found the people, often interviewed them yourself, but don't want them on your own payroll. They are employed by Job Nexus HR: we issue their appointment, pay their salaries and pay their PF, ESI and professional tax, while they work for you.",
        points: [
          "People employed on the Job Nexus HR payroll",
          "Salaries, PF, ESI and professional tax paid by us",
          "You choose who joins; we do not recruit",
        ],
      },
    ],
  },

  steps: {
    eyebrow: "Every month",
    heading: (
      <>
        One cycle, every month.
      </>
    ),
    intro: "Four steps in the same order each month, so you always know where the run is.",
    items: [
      { title: "Attendance in", body: "Attendance, overtime, leave and any joiners or leavers are collected and checked against the previous month." },
      { title: "Payroll run", body: "Salaries and deductions are calculated for every person and a summary is sent to you to approve." },
      { title: "Statutory", body: "PF, ESI and professional tax are paid and filed as agreed, and the employee records updated." },
      { title: "Reconcile and report", body: "Payslips go out, payments are reconciled and you receive the monthly report and the proof of payment." },
    ],
  },

  suits: {
    heading: (
      <>
        Who outsources payroll to us.
      </>
    ),
    intro: "It pays off where the team changes often and the HR team is small.",
    items: [
      {
        title: "Warehouse and logistics operators",
        body: "Shift-based teams with overtime and weekly changes, where pay has to follow attendance closely.",
        industry: "warehousing-logistics",
      },
      {
        title: "Dark store and fulfilment operators",
        body: "Teams spread across many sites that still need one payroll run and one set of records.",
        industry: "ecommerce-quick-commerce",
      },
      {
        title: "Retailers with several stores",
        body: "Store staff across locations, with incentives and festive extras that need to be paid correctly.",
        industry: "retail",
      },
      {
        title: "Companies with a headcount limit",
        body: "Project hires or a new team that cannot go on your own payroll yet, which is where third-party payroll fits.",
      },
    ],
  },

  inWriting: {
    heading: (
      <>
        What you get in writing.
      </>
    ),
    intro: "The arrangement, the monthly calendar and who pays what are set out in the contract before the first run.",
    items: [
      { title: "Who the employer is", body: "Whether people stay on your payroll or join ours, stated plainly for every person covered." },
      { title: "The monthly calendar", body: "When attendance reaches us, when you approve the run and when salaries are paid, agreed with you." },
      { title: "What you receive each month", body: "The payroll summary, payslips and the proof of statutory payments for your people." },
      { title: "Exits and final settlements", body: "How leavers are handled and who approves a full-and-final settlement." },
      { title: "A named account manager", body: "The one person responsible for the run, and for any pay question that comes back." },
    ],
    note: "For third-party payroll, where people are employed by us, our company registrations and licence status are shared during onboarding.",
  },

  faqs: {
    heading: (
      <>
        Questions about payroll outsourcing.
      </>
    ),
    items: [
      {
        q: "What is the difference between payroll outsourcing and third-party payroll?",
        a: "With payroll outsourcing, which we call managed payroll, your employees stay yours and we run the monthly work for you. With third-party payroll, the people you have chosen become employees of Job Nexus HR, and we pay their salaries and statutory contributions while they work for you.",
      },
      {
        q: "What do you need from us each month?",
        a: "Attendance for the period, including overtime and leave, and any changes: new joiners, leavers, salary revisions or one-off payments. The calendar for sending these is agreed before the first run.",
      },
      {
        q: "Can you move our existing staff onto your payroll?",
        a: "Yes, that is third-party payroll. We agree the terms with you first, issue each person an appointment with Job Nexus HR and take over their salaries and statutory contributions from an agreed month. How their existing PF and ESI accounts carry over is explained to each person.",
      },
      {
        q: "How is this different from contract staffing?",
        text: "In third-party payroll you choose the people and we employ them. In contract staffing we also find and screen them for you. Our guide comparing contract staffing, third-party payroll and permanent hiring sets the three side by side.",
        a: (
          <>
            In third-party payroll you choose the people and we employ them. In{" "}
            <Link href="/staffing/contract-staffing" className={A}>
              contract staffing
            </Link>{" "}
            we also find and screen them for you. Our guide comparing{" "}
            <Link href="/insights/contract-staffing-vs-third-party-payroll-vs-permanent-hiring" className={A}>
              contract staffing, third-party payroll and permanent hiring
            </Link>{" "}
            sets the three side by side.
          </>
        ),
      },
      {
        q: "Who answers workers' questions about their pay?",
        a: "We do. Workers can raise a pay query with us directly, and your HR team has one account manager for anything that needs your input. Questions are answered against the payslip and the attendance it was built from.",
      },
      {
        q: "Do you handle full-and-final settlements?",
        a: "Yes. When someone leaves, their final salary, dues and deductions are worked out and paid as part of the cycle, using the approval route written into your contract.",
      },
    ],
  },

  related: ["compliance", "contract-staffing", "workforce-management"],
  articles: ["contract-staffing-vs-third-party-payroll-vs-permanent-hiring", "pf-esi-responsibility-contract-staff"],
};
