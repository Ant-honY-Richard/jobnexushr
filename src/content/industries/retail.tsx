import type { IndustryContent } from "./types";

/**
 * /industries/retail
 * Primary: "retail staffing agency in India" (+ store staff, festive hiring for retail).
 * The live feed's retail openings (2026-11-17) are distribution-side roles for a retailer (Loader, Process
 * Associate, Supervisor, Van Associate), so they are listed as such; store roles are "roles we recruit for".
 * Geography is described in general terms only (no named places, no "where we placed people").
 */
export const RETAIL: IndustryContent = {
  kind: "industry",
  slug: "retail",
  path: "/industries/retail",
  serviceType: "Retail staffing",
  meta: {
    title: "Retail Staffing Agency in India | Job Nexus HR",
    description:
      "Store associates, cashiers, stock staff and festive cover for retail stores across India, on our payroll and looked after by one account manager.",
  },
  label: "Retail",
  h1: (
    <>
      Retail staffing agency in India, for the shop floor.
    </>
  ),
  h1Text: "Retail staffing agency in India",
  intro: (
    <>
      Store associates, cashiers, stock staff and supervisors for retail stores across India, from a single shop to stores in several cities.{" "}
      <span className="text-ink">Contract store staff are on our payroll, and one account manager looks after every store.</span>
    </>
  ),
  visual: { asset: "page-industry-retail", icon: "retail" },

  problem: {
    eyebrow: "The problem",
    heading: (
      <>
        Customers notice the empty counter.
      </>
    ),
    lead: "In retail, a staffing gap is not hidden in a back office. It happens in front of the customer.",
    points: [
      {
        title: "Evenings, weekends and holidays",
        body: "Footfall peaks when most people want time off, and rosters have to cover it without wearing out the same few people.",
      },
      {
        title: "The festive season",
        body: "Dasara, Diwali and year-end sales bring more customers and more stock. Temporary staff need to be useful on their first day, not their third week.",
      },
      {
        title: "Language at the counter",
        body: "Shoppers speak different languages in different parts of India, often several in one city. A team that covers the languages your customers use serves them better.",
      },
      {
        title: "Stores in many places",
        body: "When each store hires on its own, standards drift and head office cannot see who is working where.",
      },
    ],
  },

  roles: {
    heading: (
      <>
        Retail roles we staff.
      </>
    ),
    intro: "Our current retail openings are on the distribution side, behind the stores. In the stores themselves, these are the roles we recruit for.",
    hiringNow: { label: "Hiring for now (retail distribution)", roles: ["Loader", "Process associate", "Supervisor", "Van associate"] },
    alsoRecruit: {
      label: "Store roles we recruit for",
      roles: ["Store associate and sales associate", "Cashier", "Stock and replenishment associate", "Store supervisor and shift lead", "In-store promoter", "Visual merchandising assistant"],
    },
  },

  openings: {
    heading: (
      <>
        Retail roles open now.
      </>
    ),
    intro: "Openings with retailers on our job board today, including warehouse and delivery roles that keep stores stocked. They come off the list once filled.",
  },

  staffing: {
    layout: "tracks",
    heading: (
      <>
        How we staff your stores.
      </>
    ),
    intro: "A new store and a running store need different things, so we plan them as two tracks.",
    tracks: [
      {
        title: "Opening a store",
        body: "A full team that knows the place before the doors open.",
        items: [
          "We agree the team for the opening weeks and for normal trading",
          "We recruit from the neighbourhood around the store",
          "Identity and documents are verified before anyone is offered the role",
          "The team is briefed on the store and its manager before opening day",
        ],
      },
      {
        title: "Running your stores",
        body: "Keeping every roster whole, week after week.",
        items: [
          "Attendance is tracked for each store against its weekly roster",
          "Festive cover is planned with you ahead of the season",
          "A staff member who leaves is replaced under the term in your contract",
          "One account manager for every store, with a single view of the whole team",
        ],
      },
    ],
  },

  services: {
    heading: (
      <>
        Services for retailers.
      </>
    ),
    items: [
      {
        slug: "contract-staffing",
        anchor: "Contract store staff on our payroll",
        body: "Store associates and cashiers employed by us, with their salaries, PF, ESI and professional tax paid by us.",
      },
      {
        slug: "volume-staffing",
        anchor: "Bulk hiring for openings and festive peaks",
        body: "When several stores open together, or the festive season needs extra hands, we recruit in planned batches.",
      },
      {
        slug: "payroll",
        anchor: "Payroll for your permanent store staff",
        body: "We can run monthly payroll and statutory deductions for the people already on your rolls.",
      },
      {
        slug: "workforce-management",
        anchor: "Workforce management across stores",
        body: "Rosters, attendance and staff issues for every store, reported in one place.",
      },
    ],
  },

  reach: {
    heading: (
      <>
        Retail across India, store by store.
      </>
    ),
    paragraphs: [
      "Indian cities rarely shop in one centre. There are high streets in the middle of town, older neighbourhood markets, and large malls along the main roads and in the newer suburbs.",
      "That spread means each store needs people who can get home easily after an evening close, so we recruit for each store from the areas around it. We work with retailers across India from our head office in Bengaluru, under one agreement and one account manager.",
    ],
  },

  inWriting: {
    heading: (
      <>
        Set out before day one.
      </>
    ),
    items: [
      { title: "Staff for each store", body: "The roles, numbers and opening hours each store needs, and how festive cover is added." },
      { title: "If someone leaves", body: "The replacement arrangement for your stores, set down before any store staff start." },
      { title: "Attendance by store", body: "The attendance records you get for every store and how often you receive them." },
      { title: "Who the employer is", body: "Contract store staff work for Job Nexus HR; we pay their salaries, PF, ESI and professional tax." },
      { title: "Your account manager", body: "One named contact for every store manager and for head office." },
    ],
    note: "Registrations and licence status are shared with you during onboarding.",
  },

  faqs: {
    heading: (
      <>
        Retail staffing questions.
      </>
    ),
    items: [
      {
        q: "Can we have temporary staff for the festive season only?",
        a: "Yes. Festive staff join our payroll for the agreed period, are briefed before the rush and leave at the end with their dues settled.",
      },
      {
        q: "Can store staff speak the local language?",
        a: "We recruit with each store's customers in mind. Tell us which languages matter in each store and they become part of the screening for that store's candidates.",
      },
      {
        q: "Can you staff in-store promoters for a brand?",
        a: "We recruit for promoter roles. Tell us the brand, the stores and the hours; whether the promoters are on our payroll and how they report is written into the agreement.",
      },
      {
        q: "Who trains store staff on our products and billing?",
        a: "Your store team does, because you know your products and systems. We make sure people arrive knowing the store, the shift, the dress code and who they report to.",
      },
      {
        q: "Will staff work weekends and public holidays?",
        a: "Retail runs on weekends, and candidates are told so before they are offered the role. Holiday working and weekly offs are set out in the roster you agree with us.",
      },
      {
        q: "Can one agreement cover stores in different cities?",
        a: "Yes. One agreement can list every store, each with its own headcount and roster, under one account manager. New stores are added to it as they open.",
      },
    ],
  },

  related: ["compliance", "permanent-recruitment"],
  articles: ["festive-season-staffing-plan-bengaluru", "questions-to-ask-staffing-agency", "pf-esi-responsibility-contract-staff"],
  enquiryService: "contract-staffing",
};
