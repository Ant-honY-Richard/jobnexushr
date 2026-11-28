import Link from "next/link";
import type { IndustryContent } from "./types";

/**
 * /industries/warehousing-logistics
 * Primary: "warehouse staffing agency in India" (+ logistics staffing services, warehouse manpower supply,
 * picker packer manpower). Roles "hiring now" are the role names in the live Valiro feed on 2026-11-17
 * (Picker, Loader, Station Associate, Process Associate). Geography is general: where warehouses are, never
 * where we have placed people.
 */
export const WAREHOUSING_LOGISTICS: IndustryContent = {
  kind: "industry",
  slug: "warehousing-logistics",
  path: "/industries/warehousing-logistics",
  serviceType: "Warehouse staffing",
  meta: {
    title: "Warehouse Staffing Agency in India | Job Nexus HR",
    description:
      "Pickers, packers, loaders and supervisors for warehouses and logistics hubs across India, screened and verified, on our payroll, with one account manager.",
  },
  label: "Warehousing & Logistics",
  h1: (
    <>
      Warehouse staffing agency in India, shift by shift.
    </>
  ),
  h1Text: "Warehouse staffing agency in India",
  intro: (
    <>
      We recruit pickers, packers, loaders and shift supervisors for warehouses, distribution centres and logistics hubs
      across India.{" "}
      <span className="text-ink">Contract workers are on our payroll, and one account manager stays with your site after the first shift.</span>
    </>
  ),
  visual: { asset: "page-industry-warehousing", icon: "logistics" },

  problem: {
    eyebrow: "The problem on the floor",
    heading: (
      <>
        The roster looks full until the shift starts.
      </>
    ),
    lead: "Warehouse staffing rarely goes wrong at the offer letter. It goes wrong on the floor, a few days in.",
    points: [
      {
        title: "Shifts that never stop",
        body: "Each shift needs its own headcount, and a no-show on the night shift is the hardest gap to fill at short notice.",
      },
      {
        title: "Peaks you can see coming",
        body: "Sales, month-end dispatch and festive weeks stretch the same floor. Hire too late and you scramble; too early and people sit idle, then leave.",
      },
      {
        title: "Early drop-outs",
        body: "New pickers and loaders leave in the first weeks when the work, the commute or the pay turns out different from what they were told.",
      },
      {
        title: "More than one site",
        body: "A main warehouse and smaller hubs each keep their own attendance sheet, and nobody sees the whole picture.",
      },
    ],
  },

  roles: {
    heading: (
      <>
        Warehouse roles we staff.
      </>
    ),
    intro: "The roles we are hiring for in warehousing and logistics now, and the roles around them that we recruit for.",
    hiringNow: { label: "Hiring for now", roles: ["Picker", "Loader", "Station associate (hub sorting and dispatch)", "Process associate (inbound and outbound)"] },
    alsoRecruit: {
      label: "Roles we recruit for",
      roles: ["Packer", "Inventory and stock-count associate", "Forklift and reach-truck operator", "Shift supervisor and team leader", "Warehouse data-entry executive"],
    },
  },

  openings: {
    heading: (
      <>
        Warehouse roles open now.
      </>
    ),
    intro: "These are live openings on our job board in warehousing and logistics. They change as positions are filled, and each one links to the full listing.",
  },

  staffing: {
    layout: "ladder",
    heading: (
      <>
        How we staff a warehouse.
      </>
    ),
    intro: "It starts on your floor, not at our desk.",
    items: [
      {
        title: "We walk the floor",
        body: "Your account manager sees the shifts, the loads and the route to site before the job is advertised, so candidates hear the truth about the work.",
      },
      {
        title: "We set headcount per shift",
        body: "Numbers are agreed for each shift at each site, along with how cover will work on days someone does not turn up.",
      },
      {
        title: "We screen for the work, then verify",
        body: "Candidates are asked about lifting, night work and travel time first. Identity and documents are checked before anyone is offered a shift.",
      },
      {
        title: "Day one, briefed",
        body: "People arrive knowing the reporting time, their supervisor's name, what to wear and when they are paid. They are on our payroll from the first day.",
      },
      {
        title: "We watch the first weeks",
        body: "Attendance is checked against the roster, and anyone who leaves is replaced under your contract's replacement term.",
      },
    ],
  },

  services: {
    heading: (
      <>
        Services that fit warehouse work.
      </>
    ),
    items: [
      {
        slug: "contract-staffing",
        anchor: "Contract staffing on our payroll",
        body: "A core team whose size moves with volumes, employed by us, with salaries, PF, ESI and professional tax paid by us.",
      },
      {
        slug: "volume-staffing",
        anchor: "Bulk hiring for a new site or a peak",
        body: "When a warehouse opens or a sale season lands, we recruit in batches against an agreed shift plan.",
      },
      {
        slug: "payroll",
        anchor: "Managed payroll for your own team",
        body: "Monthly payroll and statutory deductions for warehouse staff already on your rolls.",
      },
      {
        slug: "workforce-management",
        anchor: "On-site workforce management",
        body: "Attendance, rosters and day-to-day people issues, handled with your supervisors.",
      },
    ],
  },

  reach: {
    heading: (
      <>
        Wherever your warehouses are in India.
      </>
    ),
    paragraphs: [
      "In most Indian cities, the large warehouses and distribution centres sit on the edges, along the highways out of town, and smaller hubs sit further in. We work with employers across India from our head office in Bengaluru, and your account manager learns where each of your sites is and how people get there.",
      "Distance decides a lot in this work. A picker with a long journey to an outer site is the one most likely to leave, so we ask candidates where they live and how they will reach each shift.",
    ],
  },

  inWriting: {
    heading: (
      <>
        What you get in writing.
      </>
    ),
    items: [
      { title: "Headcount by shift and site", body: "How many people, on which shifts, at which locations, and how you ask for changes." },
      { title: "Your replacement term", body: "How a worker who leaves is replaced, fixed for your contract before anyone starts." },
      { title: "Attendance you can reconcile", body: "The attendance record we keep, how often you receive it and how it matches what you are billed for." },
      { title: "Who employs the workers", body: "Workers are on the Job Nexus HR payroll; we pay their salaries, PF, ESI and professional tax." },
      { title: "Your account manager", body: "The person your shift supervisors call, named in the agreement." },
    ],
    note: "Registrations and licence status are shared during onboarding, before anyone starts at your site.",
  },

  faqs: {
    heading: (
      <>
        Warehouse staffing questions.
      </>
    ),
    items: [
      {
        q: "Can you staff night shifts and weekend shifts?",
        a: "Yes. Headcount is agreed per shift, and candidates hear about night and weekend work before they are offered the job, so those who accept can work those hours.",
      },
      {
        q: "What happens when a picker doesn't turn up?",
        a: "Your supervisor calls the account manager, who arranges cover where it is available and follows up with the worker. Repeated absence is dealt with under the replacement term in your contract.",
      },
      {
        q: "Do you supply forklift operators?",
        a: "We recruit for forklift and reach-truck roles. Any licence or certificate a candidate holds is checked during document verification, and your own site test still applies.",
      },
      {
        q: "Can you cover more than one warehouse?",
        a: "Yes. Each site gets its own headcount and attendance record, and one account manager looks across all of them.",
      },
      {
        q: "Who handles safety induction?",
        a: "You know your site's hazards, so the site induction stays with you. We brief workers beforehand on reporting time, dress and the protective equipment your site requires.",
      },
      {
        q: "How early should we plan for a sale or festive peak?",
        text: "As soon as you have a forecast. The earlier we see the numbers, the more of the hiring can be done in planned batches with proper screening. Our festive-season staffing plan article walks through it.",
        a: (
          <>
            As soon as you have a forecast. The earlier we see the numbers, the more of the hiring can be done in planned batches with proper
            screening. Our{" "}
            <Link href="/insights/festive-season-staffing-plan-bengaluru" className="font-medium text-dark-green underline underline-offset-2">
              festive-season staffing plan
            </Link>{" "}
            walks through it.
          </>
        ),
      },
    ],
  },

  related: ["compliance", "permanent-recruitment"],
  articles: ["reduce-early-attrition-warehouse-hires", "festive-season-staffing-plan-bengaluru", "questions-to-ask-staffing-agency"],
  enquiryService: "contract-staffing",
};
