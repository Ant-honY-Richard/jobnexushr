import Link from "next/link";
import type { DeepPageContent } from "@/lib/page-content";

/**
 * /staffing/compliance — primary keyword "statutory compliance services in India"
 * (+ PF ESI compliance, labour law compliance outsourcing, contract labour compliance).
 * LEGAL-ADJACENT. Scope: statutory work for workers on the Job Nexus HR payroll, and the monthly proof the
 * client receives for its own principal-employer checks. General terms only: no thresholds, rates, section
 * numbers or deadlines. The only dated legal facts used come from the two compliance articles (sources.ts,
 * checked 17 Nov 2026): the Code on Social Security and the OSH Code have been in force since 21 Nov 2025,
 * and Karnataka's rules under the Codes were still listed as drafts (other states have their own rules). Never state or imply a CLRA licence is held.
 */
const A = "font-medium text-dark-green underline underline-offset-2";

export const COMPLIANCE: DeepPageContent = {
  kind: "service",
  slug: "compliance",
  path: "/staffing/compliance",
  meta: {
    title: "Statutory Compliance Services in India | Job Nexus HR",
    description:
      "PF, ESI, professional tax, labour welfare fund and registers for workers on our payroll across India, with proof of payment sent to you every month.",
  },
  label: "Statutory Compliance",
  h1: (
    <>
      Statutory compliance services in India, with proof every month.
    </>
  ),
  h1Text: "Statutory compliance services in India",
  intro: (
    <>
      For every worker on the Job Nexus HR payroll, we deduct and pay PF, ESI and professional tax, make the related
      filings and keep the registers, whichever state your site is in.{" "}
      <span className="text-ink">Each month you receive the proof, so you can run your own checks as principal employer without chasing anyone.</span>
    </>
  ),
  visual: { asset: "page-compliance", icon: "compliance" },

  problem: {
    eyebrow: "Why it matters to you",
    heading: (
      <>
        Their paperwork is still your risk.
      </>
    ),
    lead: "When people work at your site through an agency, the agency does the filing. But the law does not let the business where the work is done look away.",
    points: [
      {
        title: "Unpaid contributions can come back to you",
        body: "If an agency fails to pay PF or ESI for workers at your site, you can be asked to pay and then recover the money from the agency.",
      },
      {
        title: "The rules have changed",
        body: "The labour codes that came into force on 21 November 2025 replaced several older Acts. Many contracts and checklists still quote the old law.",
      },
      {
        title: "Proof arrives late, or not at all",
        body: "Invoices are paid on time while challans and returns are “on the way”. By the time a gap is noticed, it covers several months.",
      },
      {
        title: "Numbers that don't match",
        body: "Your attendance, the invoice and the PF and ESI records should show the same people. Often nobody checks that they do.",
      },
    ],
  },

  included: {
    heading: (
      <>
        What we file and keep.
      </>
    ),
    intro: "For workers employed on our payroll, statutory work is part of the service, not an extra.",
    items: [
      { icon: "compliance", title: "Provident fund", body: "Registration of each worker, monthly deduction and payment of contributions, and the monthly return." },
      { icon: "support", title: "Employees' State Insurance", body: "Registration of covered workers, monthly contributions and the records ESI requires." },
      { icon: "payroll", title: "Professional tax", body: "Deduction from salaries and payment to the state, with the related returns." },
      { icon: "workforce", title: "Labour welfare fund", body: "Employee and employer contributions paid where they apply to the worker." },
      { icon: "requirement", title: "Registers and records", body: "Wage, attendance and employee registers, payslips and joining and exit records, kept up to date and available to you." },
      { icon: "verify", title: "Bank-paid wages", body: "Salaries are paid to workers' bank accounts, so every payment leaves a record you can ask to see." },
    ],
  },

  steps: {
    eyebrow: "Compliance ledger",
    heading: (
      <>
        Every month, on the record.
      </>
    ),
    intro: "What we do for each obligation, and what you receive to check it.",
    items: [
      { title: "PF", body: "Deduct, pay and file for each worker. You receive the return and payment confirmation." },
      { title: "ESI", body: "Register covered workers and pay contributions. You receive proof of contribution for your site." },
      { title: "Professional tax", body: "Deduct from salaries and pay to the state. Shown on payslips and the wage register." },
      { title: "Labour welfare fund", body: "Pay contributions where they apply. Included in the records you receive." },
      { title: "Wages", body: "Pay salaries by bank transfer. You receive confirmation of the wages paid for the month." },
      { title: "Worker list", body: "Everyone at your site with their PF and ESI numbers, sent to match your attendance." },
    ],
  },

  suits: {
    heading: (
      <>
        Who this service is for.
      </>
    ),
    intro: "It comes with every arrangement where people are on our payroll.",
    items: [
      {
        title: "Warehouses using contract workers",
        body: "Sites with many workers on agency payroll, where a missed month affects a large team at once.",
        industry: "warehousing-logistics",
      },
      {
        title: "Dark stores and fulfilment sites",
        body: "Operators with people spread across many locations, who need one clean set of records for all of them.",
        industry: "ecommerce-quick-commerce",
      },
      {
        title: "Retail chains",
        body: "Store teams across several locations, where professional tax and welfare fund contributions have to be right for each.",
        industry: "retail",
      },
      {
        title: "Businesses moving people onto our payroll",
        body: (
          <>
            Teams you have chosen yourself and employ through us under{" "}
            <Link href="/payroll#third-party-payroll" className={A}>
              third-party payroll
            </Link>
            , where the compliance comes with the employment.
          </>
        ),
      },
    ],
  },

  inWriting: {
    heading: (
      <>
        The monthly proof, agreed up front.
      </>
    ),
    intro: "Which records you receive, and when, is written into the agreement before any worker starts.",
    items: [
      { title: "PF return and payment proof", body: "For the wage month, with the workers at your site identifiable." },
      { title: "ESI contribution proof", body: "Showing the contribution paid for each covered worker at your site." },
      { title: "Worker list with PF and ESI numbers", body: "To match against your attendance and our invoice." },
      { title: "Wage register or payslips", body: "Gross pay, deductions and net pay for each worker." },
      { title: "Joiners and leavers", body: "Registrations for new joiners and the final settlement of anyone who left." },
    ],
    note: "Before the first worker starts, we share our company registrations and licence status with you as part of onboarding.",
  },
  clientKeeps: {
    heading: "What stays with you as the principal employer",
    items: [
      "Checking the monthly proof against your own attendance and our invoice",
      "Your establishment's own registrations and the records your site must keep",
      "Welfare facilities and safe working conditions at your site",
      "Statutory work for your own employees, under your own registrations",
    ],
    note: "General information, not legal advice. Obligations depend on your establishment, the work and the numbers involved; check the specifics with your own adviser.",
  },

  faqs: {
    heading: (
      <>
        Questions about statutory compliance.
      </>
    ),
    items: [
      {
        q: "Which workers does this service cover?",
        text: "Workers employed on the Job Nexus HR payroll, whether we recruited them (contract staffing) or you chose them (third-party payroll). Filings for your own employees are made under your own registrations; our managed payroll service can run that monthly cycle for you.",
        a: (
          <>
            Workers employed on the Job Nexus HR payroll, whether we recruited them (
            <Link href="/staffing/contract-staffing" className={A}>
              contract staffing
            </Link>
            ) or you chose them (third-party payroll). Filings for your own employees are made under your own registrations; our{" "}
            <Link href="/payroll" className={A}>
              managed payroll service
            </Link>{" "}
            can run that monthly cycle for you.
          </>
        ),
      },
      {
        q: "If you pay PF and ESI, why should we check anything?",
        text: "Because the law can look to the principal employer if contributions for workers at its site are not paid. Our guide on who pays PF and ESI for contract staff explains the current position. Checking our monthly proof against your attendance is the simplest protection, and we make it easy.",
        a: (
          <>
            Because the law can look to the principal employer if contributions for workers at its site are not paid. Our guide{" "}
            <Link href="/insights/pf-esi-responsibility-contract-staff" className={A}>
              who pays PF and ESI when you use contract staff
            </Link>{" "}
            explains the current position. Checking our monthly proof against your attendance is the simplest protection, and we make it easy.
          </>
        ),
      },
      {
        q: "How do the new labour codes affect this?",
        text: "The Code on Social Security and the Occupational Safety, Health and Working Conditions Code came into force on 21 November 2025 and replaced several older Acts. Some parts are still in transition, and each state makes its own rules under the Codes. Karnataka's, where our head office is, were still listed as drafts when we last checked on 17 November 2026; other states are at different stages, so check the rules for the state where your site is. Our contract labour checklist for Karnataka employers is kept up to date with what has and has not changed there.",
        a: (
          <>
            The Code on Social Security and the Occupational Safety, Health and Working Conditions Code came into force on 21 November 2025
            and replaced several older Acts. Some parts are still in transition, and each state makes its own rules under the Codes.
            Karnataka&apos;s, where our head office is, were still listed as drafts when we last checked on 17 November 2026; other states are
            at different stages, so check the rules for the state where your site is. Our{" "}
            <Link href="/insights/contract-labour-compliance-checklist-karnataka" className={A}>
              contract labour checklist for Karnataka employers
            </Link>{" "}
            is kept up to date with what has and has not changed there.
          </>
        ),
      },
      {
        q: "Do you hold a contract labour licence?",
        a: "We confirm our licence position in writing, with our company registrations, during onboarding and before any worker starts, so you can check it and keep copies with your own records.",
      },
      {
        q: "Can we inspect the registers for our site?",
        a: "Yes. The registers and records for workers at your site are available to you, and the right to see them can be written into the agreement.",
      },
      {
        q: "Is this legal advice?",
        a: "No. We handle the statutory work for people on our payroll and explain what we send you and why. For questions about your own establishment's obligations, speak to your own legal or compliance adviser.",
      },
    ],
  },

  related: ["contract-staffing", "payroll", "workforce-management"],
  articles: ["pf-esi-responsibility-contract-staff", "contract-labour-compliance-checklist-karnataka", "questions-to-ask-staffing-agency"],
};
