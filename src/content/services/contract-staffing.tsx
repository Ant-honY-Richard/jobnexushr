import Link from "next/link";
import type { DeepPageContent } from "@/lib/page-content";

/**
 * /staffing/contract-staffing — the reference example of the deep-page content model.
 * Primary keyword: "contract staffing services in India" (+ temporary staffing, seasonal staffing as sections).
 * Facts used (owner, 2026-11-17): workers are on Job Nexus HR's payroll; salaries and PF/ESI/PT are paid by
 * Job Nexus HR; one account manager; replacement term agreed per contract. The CLRA licence is PENDING:
 * never say or imply it is held — registrations and licence status are shared during onboarding.
 */
export const CONTRACT_STAFFING: DeepPageContent = {
  kind: "service",
  slug: "contract-staffing",
  path: "/staffing/contract-staffing",
  meta: {
    title: "Contract Staffing Services in India | Job Nexus HR",
    description:
      "Contract, temporary and seasonal staff for sites across India, on our payroll with salaries, PF, ESI and PT paid by us, and one account manager throughout.",
  },
  label: "Contract Staffing",
  h1: (
    <>
      Contract staffing services in India, on our payroll.
    </>
  ),
  h1Text: "Contract staffing services in India",
  intro: (
    <>
      Job Nexus HR places contract, temporary and seasonal workers at your sites across India. They are employed on our
      payroll — we pay their salaries and their PF, ESI and professional tax — and{" "}
      <span className="text-ink">one account manager stays with you from the first brief to the last working day.</span>
    </>
  ),
  visual: { asset: "page-contract-staffing", icon: "deploy" },

  problem: {
    eyebrow: "Why employers use contract staff",
    heading: (
      <>
        More people shouldn&apos;t mean more paperwork.
      </>
    ),
    lead: "Most employers come to contract staffing for one of four reasons. Usually more than one.",
    points: [
      {
        title: "Work that rises and falls",
        body: "Volumes change with seasons, launches and new contracts. Hiring permanent staff for a peak leaves you with more people than work once it passes.",
      },
      {
        title: "Payroll for people who aren't your employees",
        body: "Every extra worker means a salary run, PF and ESI contributions, professional tax and records to keep. That is time your HR team rarely has spare.",
      },
      {
        title: "People who leave in the first weeks",
        body: "An agency that only fills seats moves on once the numbers are met. When someone drops out in week two, you are the one short on the floor.",
      },
      {
        title: "No one clearly responsible",
        body: "When the agency's role is vague, questions about attendance, pay or a dispute land on your supervisors. They should have one person to call.",
      },
    ],
  },

  included: {
    heading: (
      <>
        What contract staffing with us includes.
      </>
    ),
    intro: "One arrangement, run by one account manager. You direct the work at your site; we handle the employment.",
    items: [
      { icon: "recruit", title: "Sourcing and screening", body: "We find people for the roles you describe and screen each one against the work, the shift and the location." },
      { icon: "verify", title: "Verification before day one", body: "Identity and documents are checked as a step in hiring, before anyone is placed at your site." },
      { icon: "payroll", title: "Employment on our payroll", body: "Workers are employed by Job Nexus HR. We issue their appointment, pay their salaries and keep their employment records." },
      {
        icon: "compliance",
        title: "PF, ESI and professional tax",
        body: "We deduct and pay statutory contributions for every worker. How you receive proof of payment is written into your agreement.",
      },
      { icon: "attendance", title: "Attendance and reporting", body: "Attendance is tracked against the shifts you need, and you get regular reports on who worked when." },
      {
        icon: "continuity",
        title: "Replacements, handled",
        body: "If someone leaves or isn't right for the role, we replace them under the terms in your contract — through the same account manager.",
      },
    ],
  },

  variants: {
    eyebrow: "Temporary and seasonal staffing",
    heading: (
      <>
        Short gaps and known peaks, same arrangement.
      </>
    ),
    intro: "Contract staffing is not only for long assignments. The same set-up — our payroll, your site, one account manager — covers short cover and seasonal rushes.",
    items: [
      {
        id: "temporary-staffing",
        tag: "Temporary staffing",
        title: "Cover a gap without adding headcount.",
        body: "When someone is on leave, a project needs extra hands or a role is waiting to be filled permanently, temporary staff keep the work moving. They join our payroll for the period you need and leave without an exit process on your side.",
        points: [
          "Leave cover and project work",
          "Requests handled by the same account manager",
          "A clear end date agreed at the start",
          "A good temporary worker can move to a longer assignment",
        ],
      },
      {
        id: "seasonal-staffing",
        tag: "Seasonal staffing",
        title: "Plan the peak before it arrives.",
        body: "Festive sales and year-end rushes come round every year. We plan seasonal hiring with you ahead of the peak, bring people in batches and wind down in an orderly way when it ends.",
        points: [
          "A peak plan agreed with you in advance",
          "People start in batches, briefed on the site and shift",
          "Attendance watched closely through the busiest weeks",
          "An orderly wind-down, with full-and-final settlements paid",
        ],
      },
    ],
  },

  steps: {
    heading: (
      <>
        How a contract deployment runs.
      </>
    ),
    intro: "Five steps, one account manager. The terms are agreed before the first person is offered the work.",
    layout: "rail",
    items: [
      { title: "You brief us", body: "Roles, numbers, shifts, location and how long you need people. Your account manager learns the site and the work, and can visit or walk through it with you on a call." },
      { title: "We agree the terms in writing", body: "Scope, the replacement term, attendance reporting and who handles what go into the contract before anyone starts." },
      { title: "We find, screen and verify", body: "Candidates are screened for the role and their documents checked before they are offered the work." },
      { title: "People start on our payroll", body: "Workers join the Job Nexus HR payroll and report to your site, briefed on the shift and the supervisor they will work with." },
      { title: "We stay on it", body: "Attendance, replacements, salaries and PF and ESI each month, with the same account manager until the assignment ends." },
    ],
  },

  suits: {
    heading: (
      <>
        Who contract staffing suits best.
      </>
    ),
    intro: "It works where the kind of work stays the same but the number of people you need keeps changing.",
    items: [
      {
        title: "Warehouses and distribution centres",
        body: "Pickers, packers, loaders and shift supervisors for warehouse sites where volumes move with orders.",
        industry: "warehousing-logistics",
      },
      {
        title: "Dark stores and fulfilment centres",
        body: "Teams that need to grow quickly for sale days and come back down afterwards.",
        industry: "ecommerce-quick-commerce",
      },
      {
        title: "Retail stores",
        body: "Store staff for new openings and festive seasons, across one location or several.",
        industry: "retail",
      },
      {
        title: "Businesses without a large HR team",
        body: "If you would rather not run payroll and statutory filings for a changing workforce, we carry that work for you.",
      },
    ],
  },

  inWriting: {
    heading: (
      <>
        What you get in writing.
      </>
    ),
    intro: "Before work starts, the arrangement is set out in a contract both sides sign. Nothing that matters is left to a phone call.",
    items: [
      { title: "A named account manager", body: "The one person you call about staffing, attendance, pay questions or a problem on the floor." },
      { title: "The replacement term", body: "How we replace a worker who leaves or isn't right for the role — agreed per contract, before work starts." },
      { title: "Attendance reporting", body: "What we report, how often and in what format, so your records and ours match." },
      { title: "Who employs and who pays", body: "That workers are on the Job Nexus HR payroll, and that their salaries, PF, ESI and professional tax are paid by us." },
      { title: "Scope and duration", body: "The roles, numbers, sites and shifts, and how the assignment is extended or ends." },
    ],
    note: "Our company registrations and licence status are shared with you during onboarding, before any worker starts.",
  },
  clientKeeps: {
    heading: "What stays with you as the principal employer",
    items: [
      "Directing and supervising the day-to-day work at your site",
      "A safe workplace and the basic facilities workers need on site",
      "Checking that wages and contributions have been paid — the law can look to the principal employer if they are not",
      "Keeping the records your own site is required to hold",
    ],
    note: "General information, not legal advice. Your obligations depend on your site and the work, so check the specifics with your own adviser.",
  },

  faqs: {
    items: [
      {
        q: "Who is the employer of a contract worker?",
        a: "Job Nexus HR. The contract workers we place are employed on our payroll: we issue their appointment, pay their salaries and pay their PF, ESI and professional tax. They work at your site under your supervision.",
      },
      {
        q: "What is the difference between contract, temporary and seasonal staffing?",
        a: "They work the same way: the worker is on our payroll and works at your site. Contract staffing usually means a longer assignment, temporary staffing covers a shorter gap such as leave or a project, and seasonal staffing is temporary staffing planned around a known peak.",
      },
      {
        q: "What happens if a worker leaves or doesn't work out?",
        a: "Your account manager arranges a replacement under the replacement term in your contract. That term is agreed and written down before work starts, so you know what to expect.",
      },
      {
        q: "What am I still responsible for as the principal employer?",
        text: "In general, you direct the work, provide a safe workplace and basic facilities, and check that wages and statutory contributions have been paid, because the law can look to the principal employer if they are not. This is general information, not legal advice.",
        a: (
          <>
            In general, you direct the work, provide a safe workplace and basic facilities, and check that wages and statutory
            contributions have been paid, because the law can look to the principal employer if they are not. This is general
            information, not legal advice. For what to keep on file, see{" "}
            <Link href="/staffing/compliance" className="font-medium text-dark-green underline underline-offset-2">
              our statutory compliance service
            </Link>
            .
          </>
        ),
      },
      {
        q: "What registration details will you share with us?",
        a: "Our company registrations and licence status are shared during onboarding, before any worker starts, so you can keep them with your own records.",
      },
      {
        q: "Can a contract worker later join us permanently?",
        a: "Yes, that can be arranged. How a move to your payroll works is agreed in the contract, so there are no surprises later.",
      },
      {
        q: "Do you only staff sites in Bengaluru?",
        a: "No. We place contract staff at sites across India, run from our head office in Bengaluru. Tell us where your sites are and your account manager plans the roles, shifts and statutory set-up for each one. Some rules, such as professional tax, differ by state, and we apply the ones for the state where people work.",
      },
    ],
  },

  related: ["volume-staffing", "payroll", "compliance", "workforce-management"],
  articles: [
    "contract-staffing-vs-third-party-payroll-vs-permanent-hiring",
    "pf-esi-responsibility-contract-staff",
    "contract-labour-compliance-checklist-karnataka",
  ],
};
