import Link from "next/link";
import type { DeepPageContent } from "@/lib/page-content";

/**
 * /staffing/volume-staffing — primary keyword "bulk hiring agency in India"
 * (+ blue-collar recruitment, volume hiring, mass hiring). The buyer's question here is HOW MANY and HOW FAST
 * without quality slipping. "Who employs them" belongs to /staffing/contract-staffing: never use "contract
 * staffing" in the title or H1 here, link to it instead. No counts, ratios, timelines or turnaround promises.
 */
export const VOLUME_STAFFING: DeepPageContent = {
  kind: "service",
  slug: "volume-staffing",
  path: "/staffing/volume-staffing",
  meta: {
    title: "Bulk Hiring Agency in India | Job Nexus HR",
    description:
      "Bulk and blue-collar hiring for sites across India: a readiness check before sourcing, screening at scale, batch start dates and early attendance checks.",
  },
  label: "Volume Staffing",
  h1: (
    <>
      Bulk hiring agency in India, without lowering the bar.
    </>
  ),
  h1Text: "Bulk hiring agency in India",
  intro: (
    <>
      When a new site opens, a shift is added or a big order lands, you need many people at once. Job Nexus HR runs
      volume hiring for employers across India with the same screening for the last person as for the first,{" "}
      <span className="text-ink">and one account manager who stays on after people start.</span>
    </>
  ),
  visual: { asset: "page-volume-staffing", icon: "volume" },

  problem: {
    eyebrow: "Where mass hiring goes wrong",
    heading: (
      <>
        Filling seats is easy. Keeping them filled isn&apos;t.
      </>
    ),
    lead: "Large hiring drives usually fail in the same few places, and most of them are decided before the first interview.",
    points: [
      {
        title: "The brief is vague, so the screening is too",
        body: "“Fifty helpers by Monday” says nothing about the shift, the lifting, the travel or the pay. People accept, see the work and leave.",
      },
      {
        title: "Everyone starts on the same day",
        body: "A single mass joining overwhelms the induction, the supervisors and the attendance sheet. Problems in the first batch are repeated in all of them.",
      },
      {
        title: "No one watches the first weeks",
        body: "Early drop-outs are a common leak in blue-collar hiring. If nobody is tracking who turned up and who didn't, the gap is found on the floor.",
      },
      {
        title: "Replacements start from zero",
        body: "When someone leaves, the agency treats it as a new order. The same mismatch is hired again.",
      },
    ],
  },

  included: {
    heading: (
      <>
        What volume hiring with us covers.
      </>
    ),
    intro: "Recruitment capacity for large numbers, planned with you and run by the account manager who briefed it.",
    items: [
      { icon: "requirement", title: "A readiness check", body: "Before sourcing starts we confirm the roles, shifts, wages, site facilities and who will receive each batch on the floor." },
      { icon: "recruit", title: "Sourcing across several channels", body: "Referrals from people already working with us, local networks around the site, job boards and the open roles we publish on our own jobs page." },
      { icon: "match", title: "Screening at scale", body: "A short, consistent screen for every applicant: the work, the shift, the travel and the pay, explained before anyone says yes." },
      { icon: "verify", title: "Identity and document checks", body: "Verification is a step in hiring, done before a person is offered a start date, not after they have joined." },
      { icon: "deploy", title: "Batch start dates", body: "People join in planned batches, so each group gets a proper induction and your supervisors are not swamped." },
      { icon: "attendance", title: "Attendance in the first weeks", body: "We track who turned up and follow up on absences early, while there is still time to fix the cause." },
    ],
  },

  steps: {
    eyebrow: "How it runs",
    heading: (
      <>
        Three phases, one account manager.
      </>
    ),
    intro: "Most of the quality in a hiring drive is decided in the first phase. We spend time there so the later phases go smoothly.",
    items: [
      { title: "Intake", body: "Agree the roles and numbers, the shifts and pay, and a readiness checklist for the site." },
      { title: "Scale", body: "Source through several channels, screen everyone the same way, verify documents and start people in batches." },
      { title: "Sustain", body: "Watch attendance in the first weeks, replace leavers under the agreed term and feed what we learn into the next batch." },
    ],
  },

  suits: {
    heading: (
      <>
        Who bulk hiring is for.
      </>
    ),
    intro: "It fits work where many people do similar jobs on shifts.",
    items: [
      {
        title: "Warehouses gearing up for peaks",
        body: "Pickers, packers, loaders and inventory staff when a new client, a new shift or a festive season needs more hands.",
        industry: "warehousing-logistics",
      },
      {
        title: "Fulfilment centres and dark stores",
        body: "Many sites, similar roles, start dates that have to line up with a launch or a sale.",
        industry: "ecommerce-quick-commerce",
      },
      {
        title: "Store openings and festive cover",
        body: "Sales and support staff for several stores at once, briefed on the store and the customer before day one.",
        industry: "retail",
      },
      {
        title: "Facilities and support teams",
        body: "Housekeeping, helpers and similar roles where you need a steady crew across shifts rather than one specialist.",
      },
    ],
  },

  inWriting: {
    heading: (
      <>
        Agreed before the first batch.
      </>
    ),
    intro: "The terms that matter are written down before sourcing begins.",
    items: [
      { title: "Roles, numbers and batches", body: "What each role involves, how many people you need and how the start dates are split into batches." },
      { title: "The screening criteria", body: "What every applicant is checked for, so you and we judge candidates the same way." },
      { title: "The replacement term", body: "How a person who leaves or does not suit the role is replaced, agreed per contract before work starts." },
      { title: "Attendance reporting", body: "What you receive about joining and attendance in the early weeks, how often and in what format." },
      { title: "Who employs the people", body: "Whether they join your payroll or ours, and who is responsible for wages and statutory payments." },
    ],
    note: "If the people will be on the Job Nexus HR payroll, our company registrations and licence status are shared with you during onboarding.",
  },

  faqs: {
    heading: (
      <>
        Questions about hiring in bulk.
      </>
    ),
    items: [
      {
        q: "How quickly can you fill a large requirement?",
        a: "It depends on the roles, the shift, the pay and where the site is, so we don't quote a number before we have seen the brief. After the intake call we give you a batch plan with dates we are prepared to put in writing.",
      },
      {
        q: "Where do you find people for blue-collar roles?",
        a: "Through several channels at once: referrals from people already working with us, local networks near your site, job boards and the openings we publish on our jobs page. Relying on one channel makes a drive slow and every batch alike.",
      },
      {
        q: "How do you keep quality up when the numbers are large?",
        a: "Every applicant goes through the same short screen against the brief, and their documents are checked before they are offered a start date. Batches are kept to a size your supervisors can induct properly, and attendance is followed up from the first day.",
      },
      {
        q: "Who employs the people you hire in bulk?",
        text: "Either you or us. They can join your payroll, or be employed on the Job Nexus HR payroll and work at your site, which is our contract staffing service. We agree which before sourcing starts.",
        a: (
          <>
            Either you or us. They can join your payroll, or be employed on the Job Nexus HR payroll and work at your site, which is our{" "}
            <Link href="/staffing/contract-staffing" className="font-medium text-dark-green underline underline-offset-2">
              contract staffing service
            </Link>
            . We agree which before sourcing starts.
          </>
        ),
      },
      {
        q: "What happens when people drop out in the first weeks?",
        a: "We find out why before we replace them. If the reason is the shift timing, the commute or something said at screening, the next batch is briefed differently. Replacements follow the term in your contract.",
      },
      {
        q: "Can you scale the numbers down after a peak?",
        a: "Yes. How a drive winds down is part of the plan we agree at intake, so the end of a peak is handled in an orderly way rather than as a surprise.",
      },
    ],
  },

  related: ["contract-staffing", "workforce-management", "permanent-recruitment"],
  articles: ["festive-season-staffing-plan-bengaluru", "reduce-early-attrition-warehouse-hires", "questions-to-ask-staffing-agency"],
};

/** Grouping for the volume page's own "how it runs" layout (Intake / Scale / Sustain). */
export const VOLUME_PHASES = [
  {
    name: "Intake",
    note: "Before the first person is sourced",
    items: [
      "A call or site visit to see the work, the shifts and the facilities",
      "A readiness checklist: induction, supervisors, attendance capture",
      "A batch plan with start dates agreed with you",
    ],
  },
  {
    name: "Scale",
    note: "Filling the numbers, batch by batch",
    items: [
      "Sourcing across several channels at once",
      "The same short screen for every applicant",
      "Identity and documents checked before a start date is offered",
    ],
  },
  {
    name: "Sustain",
    note: "Keeping the floor staffed",
    items: [
      "Attendance followed up from the first day",
      "Leavers replaced under the term in your contract",
      "Reasons for drop-outs fed back into the next batch",
    ],
  },
];
