import type { ArticleContent } from "../types";
import { ArticleTable, Aside, Checklist, SiteLink } from "../ArticleParts";
import { SRC, cite } from "./sources";

export const earlyAttritionWarehouse: ArticleContent = {
  inBrief: (
    <>
      <p>
        New warehouse hires usually leave early for ordinary reasons: the job was not what they were told, the shift
        or the commute does not work, the first pay is confusing or late, or nobody on the floor knew their name.
      </p>
      <p>
        What keeps them is just as ordinary: an honest preview before the offer, a planned first day, a buddy, a
        gradual ramp to full targets, short check-ins through the first month, and a clear first payslip. Track
        who leaves in the first 30 days, and why, so you can fix the cause rather than refill the gap.
      </p>
    </>
  ),
  lead: (
    <p>
      This guide is for site managers and HR teams running warehouses, fulfilment centres and dark stores. It does
      not quote industry attrition rates; your own joiner and leaver records are a better guide to your site than any
      national average. It sets out the usual causes of early exits and a 30-day plan that addresses them.
    </p>
  ),
  sections: [
    {
      id: "why-the-first-month",
      title: "Why the first month is the fragile part",
      body: (
        <>
          <p>
            In the first weeks, a new associate has given up other options and not yet built anything at your site:
            no friends on the shift, no confidence on the scanner, no sense of whether the supervisor is fair. Every
            small problem is weighed against whatever other work is on offer nearby.
          </p>
          <p>
            Once people are past the first month, they have learned the work, been paid at least once and know who to
            ask. That is why a little effort early pays back far more than the same effort later.
          </p>
        </>
      ),
    },
    {
      id: "why-they-leave",
      title: "Why new hires leave early",
      body: (
        <>
          <p>When you look at early leavers one by one, most exits trace back to a short list of causes:</p>
          <ul>
            <li>
              <strong>The job was not as described.</strong> Standing for the whole shift, the weights handled, the
              pace of picking targets, cold rooms or night work were not made clear before the offer.
            </li>
            <li>
              <strong>The shift and the commute do not fit.</strong> A shift that ends late, with no safe way home, or
              a site an hour and a half away by bus, wears people down fast.
            </li>
            <li>
              <strong>Pay surprises.</strong> The first salary arrives later than expected, or with deductions nobody
              explained. A worker who does not understand their payslip assumes they have been short-changed.
            </li>
            <li>
              <strong>Thrown in at the deep end.</strong> Full targets from day two, or a joining date in the middle of
              a peak, with no time to learn the system.
            </li>
            <li>
              <strong>Nobody to ask.</strong> The person who hired them is not on site, the supervisor is stretched,
              and small issues such as a locker, a shoe size or a missing ID card go unresolved.
            </li>
            <li>
              <strong>A better offer nearby.</strong> Sometimes it really is the money or the location, which is why
              getting the first four points right matters: they decide whether a small difference elsewhere is worth
              moving for.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "before-the-offer",
      title: "Before the offer: an honest job preview",
      body: (
        <>
          <p>
            The cheapest retention step happens before anyone joins. Tell candidates, in their own language where
            possible, exactly what the job involves:
          </p>
          <Checklist
            items={[
              "Shift timings, including the latest finishing time and how often shifts rotate.",
              "The physical side: hours on foot, typical weights, temperature, and any night work.",
              "Targets in the first week and when full targets apply.",
              "Gross pay, what will be deducted and why, and the date of the first salary.",
              "How to get to the site and home again at the end of each shift.",
              "What they need to bring on day one, and what will be provided.",
            ]}
          />
          <p>
            Some people will decline once they hear it. That is the point: they would have left in week two. If you
            hire in volume, our{" "}
            <SiteLink href="/staffing/volume-staffing">volume staffing service for warehouses</SiteLink> builds this
            preview into screening.
          </p>
        </>
      ),
    },
    {
      id: "thirty-day-plan",
      title: "A 30-day plan that keeps people",
      body: (
        <>
          <ArticleTable
            caption="A simple first-month plan for new warehouse hires"
            head={["When", "What happens", "Who owns it"]}
            rows={[
              ["Day before joining", "Call to confirm time, gate, documents and transport", "Recruiter or agency"],
              ["Day 1", "Met at the gate by name; ID, locker, PPE and canteen sorted; site walk; buddy introduced", "Supervisor and buddy"],
              ["Days 1–3", "Short check-in at the end of each shift: anything confusing, anything missing", "Supervisor or account manager"],
              ["Week 1", "Reduced targets; scanner and process training on the floor", "Shift lead"],
              ["Day 7", "One-to-one: how is the shift, the commute, the team", "Account manager or HR"],
              ["Day 14", "Targets reviewed; any repeat issues fixed", "Supervisor"],
              ["First payday", "Payslip walked through line by line, in person or by phone", "Payroll or account manager"],
              ["Day 30", "Review: staying, struggling or leaving, and why", "HR and supervisor"],
            ]}
          />
          <p>
            None of this is expensive. What makes it work is that each step has an owner and happens on the day it is
            meant to, which is why it belongs in a written plan rather than in good intentions. On sites where workers
            come through an agency, agree who owns which step in the contract. At Job Nexus HR, first-30-day check-ins
            are part of how we support every deployment; our{" "}
            <SiteLink href="/workforce-management">on-site workforce management</SiteLink> page describes what happens
            after day one.
          </p>
          <Aside label="The buddy is the cheapest fix">
            <p>
              An experienced associate on the same shift who answers the small questions does more for a new joiner’s
              first week than any induction video. Choose buddies who want the role, and thank them for it.
            </p>
          </Aside>
        </>
      ),
    },
    {
      id: "site-basics",
      title: "Fix the basics on site",
      body: (
        <>
          <p>
            Many early exits are about the site, not the job. Walk it as a new joiner would at the end of a late shift:
          </p>
          <Checklist
            items={[
              "Is there clean drinking water and enough toilets for the shift at its busiest?",
              "Is there somewhere to sit during breaks, and enough time to eat?",
              "Do lockers, uniforms and safety shoes come in the sizes people need, on day one?",
              "Is there a safe way home after the last shift, especially for women?",
              "Does every new joiner know who to call when something goes wrong?",
            ]}
          />
          <p>
            For contract workers, some of these are not optional. Under section 53 of the Occupational Safety, Health
            and Working Conditions Code, 2020, the principal employer must provide the welfare facilities the Code
            sets out to contract workers in its establishment.
          </p>
        </>
      ),
    },
    {
      id: "measure",
      title: "Measure it with your own data",
      body: (
        <>
          <p>You do not need a dashboard to start. Keep a simple sheet with every joiner and record:</p>
          <ul>
            <li>joining date, shift, supervisor and source (agency, referral, walk-in);</li>
            <li>whether they were still working on day 7, day 30 and day 90;</li>
            <li>for each leaver, the reason in their own words, asked by someone other than their supervisor.</li>
          </ul>
          <p>
            After two or three months the pattern usually shows: one shift, one supervisor or one source losing more
            people than the rest. That is where to act. For site-specific roles and shifts, see our{" "}
            <SiteLink href="/industries/warehousing-logistics">warehouse staffing across India</SiteLink>{" "}
            page.
          </p>
        </>
      ),
    },
  ],
  sources: [
    cite(SRC.oshText, "Section 53: welfare facilities for contract labour to be provided by the principal employer; sections 23 and 24 on working conditions and welfare facilities."),
  ],
};
