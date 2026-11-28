import type { ArticleContent } from "../types";
import { ArticleTable, Aside, Checklist, Ext, SiteLink } from "../ArticleParts";
import { SRC, cite } from "./sources";

export const karnatakaContractLabourChecklist: ArticleContent = {
  inBrief: (
    <>
      <p>
        Since 21 November 2025, contract labour is governed by the Occupational Safety, Health and Working Conditions
        Code, 2020 (the OSH Code), which repealed the Contract Labour (Regulation and Abolition) Act, 1970. Its
        contract labour provisions apply where 50 or more contract workers were engaged on any day in the previous
        twelve months; a contractor they cover needs a licence; and the principal employer must provide welfare
        facilities and pay wages the contractor fails to pay.
      </p>
      <p>
        Karnataka’s own rules under the Code were still listed as drafts by the state’s Labour Commissionerate when we
        checked, so confirm current forms and procedures with the Labour Department before you file anything.
      </p>
    </>
  ),
  lead: (
    <p>
      This checklist is for an operations, HR or site manager in Karnataka who is about to bring in workers through
      an agency. It covers what the Code now says, where the state rules stand, and the documents to collect before
      the first worker starts. Section numbers refer to the OSH Code unless stated otherwise. The Code applies
      across India, but each state makes its own rules under it. If your site is in another state, the Code-level
      points still apply; the state-specific parts will differ, so check them with that state&apos;s labour
      department or your adviser.
    </p>
  ),
  sections: [
    {
      id: "what-law-applies",
      title: "Which law applies now",
      body: (
        <>
          <p>
            The OSH Code came into force on 21 November 2025 (notification S.O. 5321(E)). Section 143(1) lists the Acts
            it repeals, including the Contract Labour (Regulation and Abolition) Act, 1970 and the Inter-State Migrant
            Workmen Act, 1979. Older guides that describe thresholds, licences and registers under the 1970 Act are
            describing a law that no longer applies as such.
          </p>
          <p>
            The repeal is not a clean break. Section 143(3) says that anything done under the repealed Acts, including
            rules, notifications and orders, is treated as done under the Code and stays in force to the extent it is
            not contrary to the Code, until repealed. That matters in Karnataka, where the state rules under the Code
            are not yet final (see{" "}
            <a href="#karnataka-status">where Karnataka stands</a>).
          </p>
          <p>
            For most private warehouses, stores and factories in Karnataka, the “appropriate Government” under the Code
            is the State Government (section 2(1)(d)(ii)); the Central Government is the appropriate Government for
            the categories listed in section 2(1)(d)(i), which include establishments of the Central Government,
            central public sector undertakings, banking and insurance companies, railways, mines, major ports and
            their contractors. Check the exact wording if your site could fall in that list.
          </p>
        </>
      ),
    },
    {
      id: "are-you-covered",
      title: "Are you covered?",
      body: (
        <>
          <p>Part I of Chapter XI (contract labour) applies to:</p>
          <ul>
            <li>every establishment in which 50 or more contract workers are employed, or were employed on any day of the preceding twelve months, through contract; and</li>
            <li>every manpower supply contractor who has employed 50 or more contract workers on any day of the preceding twelve months (section 45(1)).</li>
          </ul>
          <p>
            Count across all your contractors, not one agency at a time, and remember the test is <em>any day</em> in
            the last twelve months. A single festive-season week can take a site over the line.
          </p>
          <p>
            The Part does not apply where only intermittent or casual work is performed (section 45(2)). The Code says
            work is not intermittent if it was performed for more than 120 days in the preceding twelve months, or, if
            seasonal, for more than 60 days in a year. Most warehouse and dark-store work will not qualify.
          </p>
          <p>
            Separately, the Code defines an “establishment” by reference to ten or more workers (section 2(1)(v)) and
            requires covered establishments to register electronically (section 3). An establishment already
            registered under a central labour law when the Code began is treated as registered, provided it gives the
            registering officer its details as prescribed.
          </p>
        </>
      ),
    },
    {
      id: "checklist",
      title: "The checklist before you engage an agency",
      body: (
        <>
          <Checklist
            items={[
              <>
                <strong>Your establishment’s registration.</strong> Confirm your site is registered under section 3, or
                that an earlier registration has carried over and the details have been given to the registering
                officer.
              </>,
              <>
                <strong>The agency’s licence position, in writing.</strong> A contractor covered by Part I may not
                supply or engage contract labour except under a licence (section 47(1)). The licence states how many
                workers it covers and is valid for five years for that number (section 48(3)); a contractor that does
                not meet the prescribed criteria may get a work-specific licence for one work order (section 47(2)).
                Ask to see the licence and check the number covers your deployment. If the agency says it does not
                need one, ask it to explain why in writing, and recheck as numbers grow.
              </>,
              <>
                <strong>The consequence of getting it wrong.</strong> If you engage contract labour through a
                contractor who needed a licence but did not have one, the employment is deemed to contravene the Code
                (section 54).
              </>,
              <>
                <strong>Work-order intimation.</strong> On receiving a work order, the contractor must inform the
                licensing authority within the prescribed time (section 50). Ask for confirmation that this was done.
              </>,
              <>
                <strong>Core activity check.</strong> Contract labour in core activities is prohibited, with three
                exceptions (section 57). Write down which activities the agency’s workers will do and why they fall
                outside the prohibition or within an exception.
              </>,
              <>
                <strong>Welfare and working conditions.</strong> The principal employer must provide contract workers
                with the welfare facilities in sections 23 and 24 (section 53): health and working conditions such as
                drinking water, lighting and separate toilets, and welfare facilities such as washing places, as
                prescribed. Check the site can cope with the planned headcount.
              </>,
              <>
                <strong>Wages: timing, mode and your back-up liability.</strong> The contractor pays wages within the
                prescribed period, by bank transfer or electronic mode, and tells you the amount paid (section 55(1)
                and (2)). If it fails or underpays, you must pay and may recover from the contractor (section 55(3)).
              </>,
              <>
                <strong>No fees from workers.</strong> The contractor must not charge contract workers any fee or
                commission (section 49). Ask for this in writing and tell workers at induction.
              </>,
              <>
                <strong>Experience certificates.</strong> The contractor must issue one on demand (section 56).
              </>,
              <>
                <strong>PF and ESI.</strong> Agree the monthly proof you will receive. Our guide to{" "}
                <SiteLink href="/insights/pf-esi-responsibility-contract-staff">PF and ESI responsibility for contract staff</SiteLink>{" "}
                lists the records.
              </>,
              <>
                <strong>Inter-state migrant workers.</strong> Part II of Chapter XI applies where ten or more are
                employed (section 59), with duties on the contractor or employer in section 60.
              </>,
            ]}
          />
          <Aside label="Not covered here">
            <p>
              State registrations such as professional tax and labour welfare fund contributions differ from state
              to state and sit outside this checklist. Check them separately with your adviser.
            </p>
          </Aside>
        </>
      ),
    },
    {
      id: "documents",
      title: "Documents to keep on file",
      body: (
        <ArticleTable
          caption="Documents a principal employer should hold for contract labour"
          head={["Document", "From", "When"]}
          rows={[
            ["Your establishment registration certificate (or proof of carried-over registration)", "You", "Before work starts"],
            ["Contractor’s licence, or its written reason why none is needed", "Agency", "Before work starts, and on renewal or amendment"],
            ["Written note on core activity and the exception relied on, if any", "You and the agency", "Before work starts"],
            ["List of deployed workers with ID, UAN and ESI numbers", "Agency", "Before day one, updated monthly"],
            ["Wage payment confirmation (bank or electronic)", "Agency", "Every wage period"],
            ["PF and ESI payment proof for your workers", "Agency", "Every month"],
            ["Written confirmation that no fees are charged to workers", "Agency", "Before work starts"],
            ["Record of welfare facilities available at the site", "You", "Before work starts, and when headcount changes"],
          ]}
        />
      ),
    },
    {
      id: "karnataka-status",
      title: "Where Karnataka stands",
      body: (
        <>
          <p>
            The Karnataka Labour Commissionerate’s{" "}
            <Ext href={SRC.karnatakaCodes.url}>page on new labour rules</Ext> lists the four Codes and, for each, the
            Karnataka rules as drafts. The most recent, the draft Occupational Safety, Health and Working Conditions
            (Karnataka) Rules, 2026, was published in the Karnataka Gazette on 23 January 2026 (No. LD 245 LET 2021),
            with 45 days for objections. When we checked on 17 November 2026 we could not find a final notification of
            those rules on the Commissionerate’s page.
          </p>
          <p>
            What that means in practice is unclear, and we will not pretend otherwise. Section 143(3) keeps earlier
            rules and notifications alive where they are not contrary to the Code, and the Central Government has
            notified its own Occupational Safety, Health and Working Conditions (Central) Rules, 2026. Which set of
            rules governs a particular form or procedure for a Karnataka site is not something we could settle from
            the published documents. For any filing, licence application
            or form, confirm the current portal, form and fee with the Karnataka Labour Department or your adviser.
          </p>
        </>
      ),
    },
    {
      id: "next-steps",
      title: "Next steps",
      body: (
        <>
          <p>
            Work through the checklist with the agency before the first worker starts, and repeat the headcount check
            before every peak. If you are comparing agencies, our{" "}
            <SiteLink href="/insights/questions-to-ask-staffing-agency">twelve questions to ask a staffing agency</SiteLink>{" "}
            include the licence and registration questions in a form you can send. Ask any agency, including us, for
            its registrations and licence position in writing before work starts. Our{" "}
            <SiteLink href="/staffing/compliance">contract labour and statutory compliance service</SiteLink> page
            describes the records we send clients each month, and{" "}
            <SiteLink href="/staffing/contract-staffing">contract staffing services in India</SiteLink> explains who
            employs the worker and what stays with you.
          </p>
        </>
      ),
    },
  ],
  sources: [
    cite(SRC.oshText, "Sections 2(1)(d), 2(1)(v), 3, 45, 47, 48(3), 49, 50, 53, 54, 55, 56, 57, 59, 60 and 143."),
    cite(SRC.oshCommencement, "The OSH Code came into force on 21 November 2025."),
    cite(SRC.moleCodes, "Central Rules 2026 and notifications under the OSH Code."),
    cite(SRC.karnatakaCodes, "Karnataka rules under the four Codes listed as drafts."),
    cite(SRC.karnatakaOshDraft, "Draft OSH (Karnataka) Rules, 2026, published 23 January 2026 for objections within 45 days."),
  ],
};
