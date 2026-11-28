import Link from "next/link";
import type { DeepPageContent } from "@/lib/page-content";

/**
 * /staffing/permanent-recruitment — primary keyword "permanent recruitment services in India"
 * (+ permanent staffing, recruitment consultancy for employers). People join the CLIENT's payroll.
 * Background and reference checks are a step in hiring (BGV is not a separate service). Replacement term is
 * agreed per contract. No fees, timelines or guarantees.
 */
export const PERMANENT_RECRUITMENT: DeepPageContent = {
  kind: "service",
  slug: "permanent-recruitment",
  path: "/staffing/permanent-recruitment",
  meta: {
    title: "Permanent Recruitment Services in India | Job Nexus HR",
    description:
      "Permanent hiring for employers across India: a calibrated brief, a shortlist with reasons, checks before the offer and follow-through until the person joins.",
  },
  label: "Permanent Recruitment",
  h1: (
    <>
      Permanent recruitment services in India, from brief to joining day.
    </>
  ),
  h1Text: "Permanent recruitment services in India",
  intro: (
    <>
      When the role is long-term and the person should be your own employee, Job Nexus HR finds, screens and checks
      candidates for you, wherever the role is based in India.{" "}
      <span className="text-ink">One account manager runs the search and stays in touch until your new hire has joined.</span>
    </>
  ),
  visual: { asset: "page-permanent-recruitment", icon: "recruit" },

  problem: {
    eyebrow: "Why permanent hires go wrong",
    heading: (
      <>
        A full inbox is not a shortlist.
      </>
    ),
    lead: "Many hiring managers have been sent a pile of CVs and left to do the real work themselves.",
    points: [
      {
        title: "CVs without a reason",
        body: "Profiles arrive because the keywords matched, not because anyone spoke to the candidate about the role, the pay or the commute.",
      },
      {
        title: "The brief changes halfway",
        body: "The first interviews reveal what the role really needs. If the recruiter isn't listening, the search carries on in the wrong direction.",
      },
      {
        title: "Offers accepted, joining dates missed",
        body: "Between the offer and the first day, a candidate can take a counter-offer or another job. Someone has to stay in touch.",
      },
      {
        title: "Checks done too late",
        body: "Finding a problem with a candidate's documents after they have joined is expensive for everyone.",
      },
    ],
  },

  included: {
    heading: (
      <>
        What a permanent search with us includes.
      </>
    ),
    intro: "Each step has a purpose you can see, and you hear from one person throughout.",
    items: [
      { icon: "understand", title: "Brief and calibration", body: "A conversation with the hiring manager about the work, the team, the pay band and what a good first year looks like." },
      { icon: "recruit", title: "Search", body: "Through our own network of candidates and the open market, aimed at the people the brief describes." },
      { icon: "match", title: "Screening calls", body: "Every shortlisted candidate has spoken to us about the role, the salary, the notice period and the location." },
      { icon: "verify", title: "Background and reference checks", body: "Identity, documents and references are checked as a step in hiring, before the offer is made final." },
      { icon: "talent", title: "A shortlist with reasons", body: "A few candidates, each with a short note on why they fit and what to probe at interview." },
      { icon: "continuity", title: "Offer and joining follow-through", body: "We help with the offer conversation and keep in touch with the candidate until their first day." },
    ],
  },

  steps: {
    heading: (
      <>
        How a search runs, step by step.
      </>
    ),
    intro: "Six steps, one account manager. The terms, including the replacement term, are agreed before the search begins.",
    layout: "ladder",
    items: [
      { title: "Brief and calibration", body: "We meet the hiring manager, agree the must-haves and the nice-to-haves, and write them down so both sides judge candidates the same way." },
      { title: "Search", body: "We approach people from our network and the wider market, including those who are not actively applying." },
      { title: "Screening and checks", body: "Candidates are interviewed by phone or in person, and their identity, documents and references are checked." },
      { title: "Shortlist with reasons", body: "You receive a short list of candidates, each with notes on fit, salary expectation and notice period." },
      { title: "Interviews and feedback", body: "We schedule the interviews, brief the candidates and pass feedback both ways so nobody is left waiting." },
      { title: "Offer and joining", body: "We support the offer, stay in touch through the notice period and check in after the person joins your payroll." },
    ],
  },

  suits: {
    heading: (
      <>
        Roles we recruit permanently.
      </>
    ),
    intro: "Permanent recruitment fits roles where the person needs to know your business and stay with it.",
    items: [
      {
        title: "Warehouse and logistics supervisors",
        body: "Shift leads, inventory controllers and site supervisors who keep a floor running and its people steady.",
        industry: "warehousing-logistics",
      },
      {
        title: "Store and area roles",
        body: "Store managers and team leads who will open, run and grow a location.",
        industry: "retail",
      },
      {
        title: "Fulfilment and operations leads",
        body: "Leads for dark stores and fulfilment centres who manage changing teams under daily pressure.",
        industry: "ecommerce-quick-commerce",
      },
      {
        title: "Office and specialist roles",
        body: "Mid-level hires in accounts, HR, administration and similar functions, where a careful search beats a large one.",
      },
    ],
  },

  inWriting: {
    heading: (
      <>
        What you get in writing.
      </>
    ),
    intro: "Before we start searching, the terms of the assignment are written down and signed.",
    items: [
      { title: "The agreed brief", body: "The role, the must-haves and the salary range, so the shortlist can be checked against it." },
      { title: "The replacement term", body: "What happens if a placed candidate leaves early, agreed per contract before the search starts." },
      { title: "Our fees and when they are due", body: "Set out in the proposal and the contract. Candidates are never charged a fee." },
      { title: "The checks we carry out", body: "Which identity, document and reference checks are done, and how candidate consent is taken." },
      { title: "Your account manager", body: "The one person who runs the search and whom you call with feedback or changes." },
    ],
  },

  faqs: {
    heading: (
      <>
        Questions about permanent hiring.
      </>
    ),
    items: [
      {
        q: "Whose payroll does a permanent hire join?",
        text: "Yours. In permanent recruitment the person becomes your employee from their first day, and their salary and statutory contributions are your responsibility. If you would rather they were employed by us, that is contract staffing or third-party payroll.",
        a: (
          <>
            Yours. In permanent recruitment the person becomes your employee from their first day, and their salary and statutory contributions
            are your responsibility. If you would rather they were employed by us, see{" "}
            <Link href="/staffing/contract-staffing" className="font-medium text-dark-green underline underline-offset-2">
              contract staffing
            </Link>{" "}
            or{" "}
            <Link href="/payroll#third-party-payroll" className="font-medium text-dark-green underline underline-offset-2">
              third-party payroll
            </Link>
            .
          </>
        ),
      },
      {
        q: "What does a shortlist from you look like?",
        a: "A few candidates rather than a stack of CVs. Each comes with a short note: why they fit the brief, their current and expected salary, their notice period, and anything you should ask about at interview.",
      },
      {
        q: "Do you check references and documents?",
        a: "Yes. Identity and documents are checked as part of hiring, and references are taken before the offer is made final. Candidates are told what will be checked and asked for consent.",
      },
      {
        q: "What if the person leaves soon after joining?",
        a: "A replacement term is written into every contract before the search starts. It sets out when we search again and on what basis, so there is nothing to negotiate after the fact.",
      },
      {
        q: "Can we change the brief once the search has started?",
        a: "Yes, and early interviews often show that it should change. Tell your account manager; we update the written brief so the rest of the search follows the new version.",
      },
      {
        q: "Do candidates pay you anything?",
        a: "No. Job Nexus HR never charges candidates a fee for any role, at any stage. Our fees are paid by the employer.",
      },
    ],
  },

  related: ["contract-staffing", "volume-staffing", "payroll"],
  articles: ["contract-staffing-vs-third-party-payroll-vs-permanent-hiring", "questions-to-ask-staffing-agency"],
};
