import type { IndustryContent } from "./types";

/**
 * /industries/ecommerce-quick-commerce
 * Primary: "e-commerce staffing services in India" (+ dark store staffing, quick-commerce staffing,
 * delivery executive manpower). Roles "hiring now" are the role names in the live Valiro feed on 2026-11-17
 * (Picker, Delivery Associate, Delivery Rider, Van Associate).
 */
export const ECOMMERCE_QUICK_COMMERCE: IndustryContent = {
  kind: "industry",
  slug: "ecommerce-quick-commerce",
  path: "/industries/ecommerce-quick-commerce",
  serviceType: "E-commerce and quick-commerce staffing",
  meta: {
    title: "E-commerce Staffing Services in India | Job Nexus HR",
    description:
      "Dark store, fulfilment and last-mile staff for e-commerce and quick-commerce across India: pickers, packers and delivery executives on our payroll.",
  },
  label: "E-commerce & Quick-commerce",
  h1: (
    <>
      E-commerce staffing services in India, from dark store to doorstep.
    </>
  ),
  h1Text: "E-commerce staffing services in India",
  intro: (
    <>
      Pickers and packers for dark stores and fulfilment centres, sorters for hubs and delivery executives for the last mile, recruited for
      e-commerce and quick-commerce teams across India.{" "}
      <span className="text-ink">One account manager covers every store and hub in your network.</span>
    </>
  ),
  visual: { asset: "page-industry-ecommerce", icon: "ecommerce" },

  problem: {
    eyebrow: "The problem",
    heading: (
      <>
        Orders arrive by the minute. Staff don&apos;t.
      </>
    ),
    lead: "Quick-commerce runs on short delivery promises, and every gap in the roster shows up as a late order.",
    points: [
      {
        title: "Peaks inside every day",
        body: "Dark stores are busiest in the morning, the evening and late at night. Shifts have to follow the orders, not a nine-to-six day.",
      },
      {
        title: "Sale days and festivals",
        body: "A big sale can swamp a fulfilment centre for a week and then fall away. You need extra people quickly, and a clean way to release them.",
      },
      {
        title: "Many small sites",
        body: "A network of dark stores means many small teams, where one absence is felt on every order that shift.",
      },
      {
        title: "Delivery staff who move on",
        body: "Riders have plenty of options and switch for a small difference in pay or route. Keeping them starts with being straight about both.",
      },
    ],
  },

  roles: {
    heading: (
      <>
        Store, hub and last-mile roles.
      </>
    ),
    intro: "Roles we are hiring for now across picking and delivery, and the roles around them that we recruit for.",
    hiringNow: { label: "Hiring for now", roles: ["Picker", "Delivery associate", "Delivery rider", "Van associate"] },
    alsoRecruit: {
      label: "Roles we recruit for",
      roles: ["Packer", "Dark store associate (inventory and replenishment)", "Sorter at a sortation hub", "Returns processing associate", "Dark store shift lead"],
    },
  },

  openings: {
    heading: (
      <>
        Picking and delivery roles open now.
      </>
    ),
    intro: "Current openings on our job board for picking, van and delivery work. The list updates as roles are filled; candidates can open any of them to apply.",
  },

  staffing: {
    layout: "phases",
    heading: (
      <>
        How we staff a store network.
      </>
    ),
    intro: "Four phases, so that sale days are prepared for well before they arrive.",
    items: [
      {
        tag: "Before go-live",
        title: "Map the network",
        points: ["Each store and hub, with its order peaks", "Headcount per shift for every site", "How people will get to each location"],
      },
      {
        tag: "Hiring",
        title: "Recruit close to each store",
        points: ["Candidates who live near the site", "Driving licence and vehicle papers checked for delivery roles", "Identity and documents verified before the first shift"],
      },
      {
        tag: "Every week",
        title: "Keep the roster whole",
        points: ["Attendance watched per store and per shift", "Leavers replaced under your contract's term", "One account manager for the whole network"],
      },
      {
        tag: "Sale days",
        title: "Scale up, then down",
        points: ["Batch hiring planned against your forecast", "Extra people briefed before the rush", "An orderly release, with final dues paid"],
      },
    ],
  },

  services: {
    heading: (
      <>
        Services for stores and hubs.
      </>
    ),
    items: [
      {
        slug: "volume-staffing",
        anchor: "Bulk hiring for sale days and new stores",
        body: "When you open a cluster of stores or prepare for a sale, we recruit in batches against your shift plan.",
      },
      {
        slug: "contract-staffing",
        anchor: "Contract pickers and delivery staff",
        body: "Employed by Job Nexus HR, with salaries and statutory contributions paid by us.",
      },
      {
        slug: "workforce-management",
        anchor: "Attendance and rosters across stores",
        body: "Daily attendance, replacements and people issues across the network.",
      },
      {
        slug: "payroll",
        anchor: "Payroll for your own store teams",
        body: "If store staff are on your rolls, we can run their monthly payroll, PF and ESI for you.",
      },
    ],
  },

  reach: {
    heading: (
      <>
        Two kinds of site, in every city.
      </>
    ),
    paragraphs: [
      "Wherever you operate in India, e-commerce work happens in two very different places. Large fulfilment and sortation centres sit on the outskirts along the main highways. Dark stores sit inside residential neighbourhoods, close to their customers, often in a ground-floor or basement unit.",
      "That changes how we recruit. For an outer fulfilment centre, the question is how people will reach every shift. For a dark store, the best candidates usually live a short ride away, so we recruit neighbourhood by neighbourhood.",
      "We work with e-commerce and quick-commerce teams across India from our head office in Bengaluru. One account manager keeps track of every store and hub in your network, in whichever cities they are.",
    ],
  },

  inWriting: {
    heading: (
      <>
        Agreed on paper first.
      </>
    ),
    items: [
      { title: "A headcount plan per store", body: "Each store's or hub's numbers by shift, and how you ask for more ahead of a sale." },
      { title: "Peak and wind-down terms", body: "How extra people are added for a peak and how they are released when it ends." },
      { title: "Replacements", body: "How a worker who leaves is replaced, written into the agreement before work begins." },
      { title: "Employment and pay", body: "Contract workers are employed by Job Nexus HR, and we pay their salaries, PF, ESI and professional tax." },
      { title: "One contact for the network", body: "The account manager every store manager can call." },
    ],
    note: "Our registrations and licence status are shared during onboarding.",
  },

  faqs: {
    heading: (
      <>
        Dark store and delivery questions.
      </>
    ),
    items: [
      {
        q: "Do you hire delivery executives who have their own two-wheeler?",
        a: "We recruit for roles that need a two-wheeler and a valid driving licence. The licence and vehicle papers are checked during verification, and your own onboarding still applies.",
      },
      {
        q: "Are delivery staff gig workers or contract employees?",
        a: "Delivery associates we place as contract staff are employees on our payroll, with salaries, PF, ESI and professional tax paid by us. That is different from a gig model, where riders sign up to an app directly.",
      },
      {
        q: "Can you staff a dark store that is open late at night?",
        a: "Yes. Late and early shifts are discussed before anyone is offered the role, and we look for people who live near the store so travel at those hours is realistic.",
      },
      {
        q: "We open new stores often. How does staffing keep up?",
        a: "Share the opening plan early. Each new store is staffed as its own small team, recruited from the area around it, under the same agreement and account manager.",
      },
      {
        q: "What happens to the extra staff after a sale?",
        a: "They are released at the end of the agreed period, with final dues paid by us. If some have done well, you can ask to keep them on.",
      },
      {
        q: "Do you staff fulfilment centres as well as dark stores?",
        a: "Yes. Fulfilment centres need large shift teams of pickers, packers and sorters; dark stores need small teams spread across a city. We plan the two separately.",
      },
    ],
  },

  related: ["compliance", "permanent-recruitment"],
  articles: ["festive-season-staffing-plan-bengaluru", "reduce-early-attrition-warehouse-hires", "contract-staffing-vs-third-party-payroll-vs-permanent-hiring"],
  enquiryService: "volume-staffing",
};
