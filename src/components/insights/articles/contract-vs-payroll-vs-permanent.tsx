import type { ArticleContent } from "../types";
import { ArticleTable, Aside, Checklist, SiteLink } from "../ArticleParts";
import { SRC, cite } from "./sources";

export const contractVsPayrollVsPermanent: ArticleContent = {
  inBrief: (
    <>
      <p>
        Use <strong>contract staffing</strong> when you need people for a period or a peak and want the agency to find
        them, employ them and handle payroll and statutory filings. Use <strong>third-party payroll</strong> when you
        have already chosen the people but do not want them on your own payroll. Use <strong>permanent hiring</strong>{" "}
        when the role is long-term and you want the person to be your employee.
      </p>
      <p>
        In every model someone must pay wages, PF and ESI on time. With contract staff, the law still leaves the
        principal employer with responsibilities of its own, so the choice moves the paperwork, not the
        accountability.
      </p>
    </>
  ),
  lead: (
    <p>
      Operations and HR managers across India are often offered all three in the same conversation, sometimes with
      the terms used loosely. This guide sets out what each one means in practice, compares them side by side, and
      ends with the questions that usually decide it.
    </p>
  ),
  sections: [
    {
      id: "three-models",
      title: "The three models in plain terms",
      body: (
        <>
          <h3>Contract staffing</h3>
          <p>
            The agency recruits the people, puts them on its own payroll and deploys them to work at your site. You
            decide what work is done; the agency is the employer on paper and is responsible for wages, PF, ESI and
            records. It suits work whose volume or duration is uncertain: a new site ramping up, a seasonal peak, or a
            line where you would rather not carry the headcount yourself.
          </p>
          <h3>Third-party payroll</h3>
          <p>
            You choose the people, often after interviewing them yourself, and the agency employs them and runs their
            payroll and statutory filings. The agency does not recruit. Companies use it for project hires, for a team
            in a city where they have no entity or payroll set-up, or where the internal headcount is capped.
          </p>
          <h3>Permanent hiring</h3>
          <p>
            The person joins your payroll as your employee from day one. An agency may help you find and screen
            candidates, but once the offer is accepted, the employment relationship, payroll and statutory
            contributions are yours.
          </p>
        </>
      ),
    },
    {
      id: "comparison",
      title: "Side by side",
      body: (
        <>
          <p>
            The table compares the questions that matter most once the person has started. “Agency” means the
            staffing or payroll company; “you” means the business where the work is done, which the law calls the
            principal employer when contract labour is involved.
          </p>
          <ArticleTable
            caption="Contract staffing, third-party payroll and permanent hiring compared"
            head={["", "Contract staffing", "Third-party payroll", "Permanent hiring"]}
            rows={[
              ["Who finds the person", "The agency", "You", "You, or an agency on your behalf"],
              ["Who is the employer on paper", "The agency", "The agency", "You"],
              [
                "Who pays wages and PF/ESI",
                "The agency, with you checking the proof each month",
                "The agency, with you checking the proof each month",
                "You",
              ],
              [
                "Who supervises day to day",
                "Agreed in the contract: your site team directs the work; the agency handles attendance, discipline and grievances",
                "Usually your managers, as for your own staff; agree it in writing",
                "Your managers",
              ],
              [
                "Typical use",
                "Peaks, new sites, high-churn roles, work of uncertain duration",
                "People you have chosen but cannot or will not put on your payroll",
                "Long-term roles, supervisors, skills you want to keep",
              ],
              [
                "How it ends",
                "The contract ends or is scaled down; the agency settles the worker’s dues",
                "The arrangement ends or the person moves to your payroll; the agency settles dues up to that point",
                "Resignation or termination under your policies and the law; you settle dues",
              ],
            ]}
          />
          <p>
            Two points in the table deserve care. First, “the agency pays” does not mean you can stop looking. Our
            guide to{" "}
            <SiteLink href="/insights/pf-esi-responsibility-contract-staff">who pays PF and ESI for contract staff</SiteLink>{" "}
            explains why the principal employer stays exposed if the agency defaults. Second, how supervision is
            split should be written into the agreement rather than assumed, and if you are unsure how your
            arrangement would be viewed, take advice before you sign.
          </p>
        </>
      ),
    },
    {
      id: "contract-staffing-fit",
      title: "When contract staffing fits",
      body: (
        <>
          <p>
            Contract staffing earns its place when you need numbers that move: twenty extra pickers for six weeks,
            a second shift that may or may not become permanent, a new dark store that has to open before you know
            its real volume. The agency carries recruitment, onboarding, payroll and replacements, and you can scale
            the team up or down within the terms of the contract.
          </p>
          <p>Before you choose it, check two legal points that came in with the Labour Codes in November 2025:</p>
          <ul>
            <li>
              <strong>Core activities.</strong> Section 57 of the Occupational Safety, Health and Working Conditions
              Code, 2020 (the OSH Code) prohibits contract labour in the core activities of an establishment, with
              exceptions: where the activity is normally done through contractors, where it does not need full-time
              workers for most of the day, or for a sudden increase in volume that must be completed in a set time.
            </li>
            <li>
              <strong>Licensing.</strong> The OSH Code’s contract labour provisions apply to establishments with 50 or
              more contract workers, and to contractors with 50 or more, on any day in the previous twelve months
              (section 45). A contractor covered by those provisions needs a licence (section 47).
            </li>
          </ul>
          <p>
            Our{" "}
            <SiteLink href="/insights/contract-labour-compliance-checklist-karnataka">
              contract labour checklist for Karnataka employers
            </SiteLink>{" "}
            covers both in detail; other states have their own rules under the Codes. If contract staffing is the right model, our{" "}
            <SiteLink href="/staffing/contract-staffing">contract staffing services in India</SiteLink> page sets
            out what we take on and what stays with you.
          </p>
        </>
      ),
    },
    {
      id: "third-party-payroll-fit",
      title: "When third-party payroll fits",
      body: (
        <>
          <p>
            Third-party payroll is the right tool when the selection decision is already made and the problem is
            administrative. Typical cases: a team you want to start before your own entity or payroll is ready in
            a new state, specialists hired for a fixed project, or roles that sit outside an approved headcount.
          </p>
          <p>
            The risk is that people you chose, who report to your managers, are employed by someone else. Make sure
            their records flow both ways: attendance from you to the agency, and payslips, PF and ESI proof from the
            agency to you. If you expect to move them onto your payroll later, agree how and when that can happen
            before they start. Our{" "}
            <SiteLink href="/payroll">payroll and third-party payroll services</SiteLink> page explains how the
            monthly cycle runs.
          </p>
        </>
      ),
    },
    {
      id: "permanent-fit",
      title: "When permanent hiring fits",
      body: (
        <>
          <p>
            If the role will exist in two years, needs judgement you want to keep, or leads other people, hire
            permanently. Supervisors, shift leads, inventory controllers and maintenance technicians usually fall
            here, even on sites where most associates are on contract.
          </p>
          <p>
            Permanent hiring does not have to mean doing it all yourself. An agency can source and screen, and you
            make the offer. Agree in writing what happens if a placed person leaves early; many agencies offer a
            replacement, and the trigger, time limit and exclusions should all be stated in the agreement. Our{" "}
            <SiteLink href="/staffing/permanent-recruitment">permanent recruitment service</SiteLink> works this way,
            with the replacement term written into each agreement before work starts.
          </p>
        </>
      ),
    },
    {
      id: "deciding-questions",
      title: "The questions that usually decide it",
      body: (
        <>
          <p>Answer these honestly for each role, not for the site as a whole:</p>
          <Checklist
            items={[
              "Will this role still exist in twelve months? If yes, lean towards permanent hiring.",
              "Is the volume predictable week to week? If not, contract staffing absorbs the swings.",
              "Do you need to choose each person yourself? If yes, permanent hiring or third-party payroll.",
              "Is the work part of your core activity? If yes, check section 57 of the OSH Code before using contract labour.",
              "Who will handle attendance, payroll, PF, ESI and exits? If not your team, an agency model is doing real work for you.",
              "Will you want to convert good people later? Put the conversion terms in the agreement from the start.",
            ]}
          />
          <Aside label="A common mix">
            <p>
              Many warehouses run permanent supervisors with contract associates, and convert the steadiest associates
              to permanent roles over time. That works well when conversion is agreed in advance rather than
              negotiated person by person.
            </p>
          </Aside>
          <p>
            Whichever model you choose, the compliance work does not disappear. Our{" "}
            <SiteLink href="/staffing/compliance">PF, ESI and contract labour compliance service</SiteLink> page lists
            the filings involved and the records a client should receive.
          </p>
        </>
      ),
    },
  ],
  sources: [
    cite(SRC.oshText, "Section 45 (applicability of the contract labour provisions), section 47 (licensing of contractors) and section 57 (core activities)."),
    cite(SRC.oshCommencement, "The OSH Code came into force on 21 November 2025."),
    cite(SRC.cossText, "Section 2(26) (employee includes a person employed through a contractor) and section 2(27) (employer includes a contractor)."),
  ],
};
