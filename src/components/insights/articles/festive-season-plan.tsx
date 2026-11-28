import type { ArticleContent } from "../types";
import { ArticleTable, Aside, Checklist, SiteLink } from "../ArticleParts";
import { SRC, cite } from "./sources";

export const festiveSeasonPlan: ArticleContent = {
  inBrief: (
    <>
      <p>
        Start about eight to ten weeks before your peak. Forecast headcount by shift from your own volumes, decide
        which roles you will fill with contract staff, check whether the extra people take any site over a
        compliance threshold, then hire in waves so every batch is inducted and trained before the volume arrives.
      </p>
      <p>
        During the peak, manage attendance daily and keep a standby pool. Afterwards, ramp down cleanly: settle dues,
        issue experience certificates and keep the best people’s details for next year.
      </p>
    </>
  ),
  lead: (
    <p>
      Festive demand in India usually builds through the Dussehra and Diwali weeks and around the large online sale
      events. Your own order history is the best guide to when your peak starts and how high it goes. This plan is
      written for warehouse, fulfilment and dark-store operations anywhere in India, with Bengaluru, where our head
      office is, as the worked example for commutes. It uses weeks counted back from the first day of your peak.
    </p>
  ),
  sections: [
    {
      id: "timeline",
      title: "The plan at a glance",
      body: (
        <ArticleTable
          caption="Festive-season staffing plan, counted back from the first day of peak"
          head={["Weeks before peak", "What to decide or do", "Owner"]}
          rows={[
            ["10–8", "Forecast volume and headcount by shift; decide which roles are contract, which are permanent; brief the agency", "Operations head, HR"],
            ["8–6", "Check compliance thresholds and site capacity; agree terms, reporting and replacement in writing", "HR, site manager, agency"],
            ["6–3", "Hire in waves; induct and train each batch; pair new joiners with buddies", "Agency, shift leads"],
            ["3–1", "Dry runs at peak shift patterns; confirm transport; build a standby pool", "Site manager, agency"],
            ["Peak", "Daily attendance against plan; same-day backfills; quick fixes to site problems", "Shift leads, account manager"],
            ["After", "Ramp down in stages; settle dues; experience certificates; review", "HR, agency"],
          ]}
        />
      ),
    },
    {
      id: "forecast",
      title: "Ten to eight weeks out: forecast and decide",
      body: (
        <>
          <p>Start from last year’s numbers, not this year’s hopes:</p>
          <ul>
            <li>Take your daily order or shipment volume for last year’s peak, by shift.</li>
            <li>Divide by realistic productivity for a <em>new</em> worker in their first two weeks, not a trained one.</li>
            <li>Add an allowance for absence based on what your own attendance records showed last year.</li>
            <li>Split the result by role: pickers, packers, loaders, sorters, inventory, dark-store associates, supervisors.</li>
          </ul>
          <p>
            Then decide the model for each role. Peak associates usually suit contract staffing; extra shift leads
            and supervisors are often better as permanent hires or internal promotions, because they hold the new
            joiners together. Our comparison of{" "}
            <SiteLink href="/insights/contract-staffing-vs-third-party-payroll-vs-permanent-hiring">
              contract staffing, third-party payroll and permanent hiring
            </SiteLink>{" "}
            can help. Brief your agency now, with roles, shifts, locations and dates, so it can start sourcing
            before every other site in your area does the same.
          </p>
        </>
      ),
    },
    {
      id: "check",
      title: "Eight to six weeks out: compliance and site capacity",
      body: (
        <>
          <p>A peak changes your numbers, and some rules turn on numbers.</p>
          <Checklist
            items={[
              <>
                <strong>Contract labour threshold.</strong> The contract labour provisions of the Occupational Safety,
                Health and Working Conditions Code, 2020 apply where 50 or more contract workers were engaged on{" "}
                <em>any day</em> in the previous twelve months (section 45). Count across all contractors at the
                site, at peak.
              </>,
              <>
                <strong>Seasonal is not casual.</strong> The Code excludes establishments where only intermittent or
                casual work is done, but says seasonal work performed for more than 60 days in a year is not
                intermittent (section 45(2)). Do not assume a festive peak is exempt.
              </>,
              <>
                <strong>The agency’s licence.</strong> If the agency is covered, check its licence covers the peak
                number, not just your normal one; a licence states the number of workers (section 47(1)) and has to
                be amended to increase it (section 48(3)).
              </>,
              <>
                <strong>Welfare at peak headcount.</strong> Drinking water, toilets, washing places, break space and
                canteen capacity must work for the busiest shift. For contract workers, providing these is the
                principal employer’s duty (section 53).
              </>,
              <>
                <strong>Monthly proof.</strong> Agree how wages, PF and ESI will be evidenced for the extra workers; see{" "}
                <SiteLink href="/insights/pf-esi-responsibility-contract-staff">who pays PF and ESI for contract staff</SiteLink>.
              </>,
            ]}
          />
          <p>
            Put reporting, replacement and exit terms in writing now, while there is time to read them. The{" "}
            <SiteLink href="/insights/contract-labour-compliance-checklist-karnataka">contract labour checklist</SiteLink>{" "}
            covers the full set of documents. It is written for Karnataka; other states have their own rules, so check the
            ones for the state where your site is.
          </p>
        </>
      ),
    },
    {
      id: "hire-in-waves",
      title: "Six to three weeks out: hire in waves",
      body: (
        <>
          <p>
            Hiring everyone in the final week means training everyone at once, during the rush. Bring people in
            batches your trainers and supervisors can actually absorb, with each wave inducted and productive before
            the next arrives.
          </p>
          <ul>
            <li>Give every candidate an honest preview of shifts, physical work and pay timing before the offer.</li>
            <li>Plan day one for each batch: gate pass, ID, PPE, lockers, site walk and a buddy.</li>
            <li>Ramp targets up over the first week instead of starting at full rate.</li>
          </ul>
          <p>
            The first-month routine in{" "}
            <SiteLink href="/insights/reduce-early-attrition-warehouse-hires">why warehouse hires leave early</SiteLink>{" "}
            applies with extra force at peak, when nobody has time to chase a missing locker key. For large batches,
            our{" "}
            <SiteLink href="/staffing/volume-staffing">volume staffing service</SiteLink> is built for this kind of
            ramp.
          </p>
        </>
      ),
    },
    {
      id: "commutes",
      title: "Commutes, shifts and dark stores",
      body: (
        <>
          <p>
            In most Indian cities, large warehouses sit on outlying belts, often a long way from where workers live.
            Around Bengaluru, for example, they are spread across places such as Hoskote, Nelamangala and the
            Bommasandra–Jigani side. Peak shifts that end late make the journey home the deciding factor for many
            people. Before you set shift patterns, check:
          </p>
          <Checklist
            items={[
              "Can people get home safely at the end of the last shift, especially women?",
              "Does the shift change avoid the worst of the road traffic on your route, or at least not add to it?",
              "If you provide transport, are routes and pick-up points confirmed before the first peak shift?",
            ]}
          />
          <p>
            Dark stores are different again: small teams at many locations, long opening hours and little room for
            spare staff on site. Plan by store cluster rather than store by store, with a standby pool that can move
            between nearby stores, and give each cluster one person who owns daily attendance. Our{" "}
            <SiteLink href="/industries/ecommerce-quick-commerce">e-commerce and quick-commerce staffing</SiteLink>{" "}
            page covers dark-store and fulfilment roles.
          </p>
        </>
      ),
    },
    {
      id: "peak-and-after",
      title: "During the peak, and after it",
      body: (
        <>
          <p>
            During the peak, hold a short attendance check before each shift: planned versus present, gaps by role,
            who is coming from the standby pool. Fix site problems the same day; small irritations become walk-outs
            when everyone is tired.
          </p>
          <p>After the peak, ramp down in stages rather than all at once, and close properly:</p>
          <Checklist
            items={[
              "Give people clear end dates in advance.",
              "Make sure final wages and dues are settled, and ask the agency for proof.",
              "Issue experience certificates: a contractor must issue one on demand (section 56 of the OSH Code).",
              "Keep, with consent, the contact details of people you would hire again next year.",
              "Hold a short review: forecast versus actual, early leavers and why, what to start earlier next time.",
            ]}
          />
          <Aside label="Next year starts now">
            <p>
              The best peak plans are built from the last peak’s records. Write down the numbers and the lessons while
              they are fresh.
            </p>
          </Aside>
        </>
      ),
    },
  ],
  sources: [
    cite(SRC.oshText, "Sections 45, 47(1), 48(3), 53 and 56 (applicability and the seasonal-work explanation, licence numbers and amendment, welfare facilities, experience certificates)."),
    cite(SRC.oshCommencement, "The OSH Code came into force on 21 November 2025."),
  ],
};
