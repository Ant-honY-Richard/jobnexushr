import type { ArticleContent } from "../types";
import { ArticleTable, Aside, Checklist, Ext, SiteLink } from "../ArticleParts";
import { SRC, cite } from "./sources";

export const pfEsiResponsibility: ArticleContent = {
  inBrief: (
    <>
      <p>
        The agency, as the workers’ employer, should register them with EPFO and ESIC, deduct their share, add its own
        and pay both on time. But the Code on Social Security, 2020, in force since 21 November 2025, counts people
        engaged through a contractor as employees of the establishment and lets the employer who pays their
        contributions recover the money from the contractor. If the agency does not pay, you can be asked to.
      </p>
      <p>
        The practical answer is a monthly routine: no proof of payment for your workers, no release of the invoice.
      </p>
    </>
  ),
  lead: (
    <p>
      This article is about the people who work at your site but are employed by an agency. It explains what the
      law now says, what is still in transition, and the records to ask for every month.
    </p>
  ),
  sections: [
    {
      id: "short-answer",
      title: "The short answer: the agency pays, you stay exposed",
      body: (
        <>
          <p>
            In a contract staffing arrangement, the agency is the employer on paper. It registers each worker, gives
            them a Universal Account Number (UAN) for provident fund and an insurance number for ESI where they are
            covered, deducts the employee share from wages, adds the employer share and remits both every month.
          </p>
          <p>
            That is the division of work. The division of <em>risk</em> is different. The definitions in the Code on
            Social Security, 2020 (the Code) are wide on purpose:
          </p>
          <ul>
            <li>
              An <strong>employee</strong> is a person employed on wages by an establishment “either directly or
              through a contractor” (section 2(26)).
            </li>
            <li>
              The term <strong>employer</strong> expressly includes a contractor (section 2(27)(d)), alongside the
              person with ultimate control of the establishment.
            </li>
          </ul>
          <p>
            In plain terms, both you and the agency can be treated as the employer of the people working at your
            site. The agency carries out the duty; you carry the consequences if it does not.
          </p>
        </>
      ),
    },
    {
      id: "what-the-code-says",
      title: "What the Code says about contractors",
      body: (
        <>
          <p>Two sections deal with contractors directly.</p>
          <h3>Provident fund: section 17</h3>
          <p>
            Section 17(1) says the contributions and administration charges “paid or payable by an employer in respect
            of an employee employed by or through a contractor” may be recovered by that employer from the
            contractor, by deducting them from amounts due under the contract or as a debt. The contractor may in turn
            recover only the employee’s share from the worker’s wages (section 17(2)), and may never deduct the
            employer’s share or charges from wages (section 17(3)).
          </p>
          <h3>ESI: section 31</h3>
          <p>
            Section 31(1) is blunter: the employer “shall pay in respect of every employee, whether directly employed
            by him or by or through a contractor”, both the employer’s and the employee’s contribution. An employer
            who has paid for someone employed through a contractor can recover it from the contractor (section 31(6)).
            The contractor must keep a register of the employees it engages and give it to the employer before
            settlement (section 31(7)). Neither employer nor contractor may deduct the employer’s share from wages
            (section 31(3)).
          </p>
          <Aside label="If you are reading older guides">
            <p>
              Many guides still cite sections of the Employees’ Provident Funds and Miscellaneous Provisions Act, 1952
              and the Employees’ State Insurance Act, 1948. The Code lists both Acts as repealed (section 164(1)). The
              principle those guides describe, that the principal employer can be made to pay and then recover from
              the contractor, appears in the Code in sections 17 and 31.
            </p>
          </Aside>
        </>
      ),
    },
    {
      id: "transition",
      title: "What is still in transition",
      body: (
        <>
          <p>Be careful with anything that sounds settled. Three things were moving when we checked on 17 November 2026.</p>
          <ul>
            <li>
              <strong>Commencement was partial.</strong> The Code was brought into force on 21 November 2025 by
              notification S.O. 5319(E), which listed the sections that commenced. A corrigendum (S.O. 5936(E), 19
              December 2025) then excluded certain parts of sections 15, 16 and 164 that had been dealt with by an
              earlier notification. If a specific section matters to you, check both notifications.
            </li>
            <li>
              <strong>Old schemes carry over for a limited time.</strong> Section 164(2)(b) keeps the existing EPF,
              pension and deposit-linked insurance schemes, and the ESI rules and regulations, in force “to the extent
              they are not inconsistent” with the Code for one year from its commencement. We could not confirm from
              EPFO or ESIC what replaces them when that period ends. Check the current scheme position with EPFO and
              ESIC before relying on it.
            </li>
            <li>
              <strong>Rules have been notified centrally.</strong> The Ministry of Labour and Employment lists the
              Social Security (Central) Rules, 2026 and many notifications under the Code on its{" "}
              <Ext href={SRC.moleCodes.url}>Labour Codes page</Ext>. State rules can also apply, depending on the
              matter.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "who-is-covered",
      title: "Who is covered: the wage ceilings",
      body: (
        <>
          <p>Coverage depends on the worker’s wages. These are the limits we read on the official sources:</p>
          <ArticleTable
            caption="PF and ESI wage ceilings as published by EPFO and ESIC (checked 17 November 2026)"
            head={["Scheme", "Wage ceiling for mandatory coverage", "Effective from", "Source"]}
            rows={[
              [
                "EPF, EPS and EDLI (EPFO)",
                "₹25,000 a month (previously ₹15,000)",
                "17 September 2026, notification S.O. 5109(E)",
                <Ext key="e" href={SRC.epfoCeilingFaq.url}>EPFO wage ceiling FAQs</Ext>,
              ],
              [
                "ESI (ESIC)",
                "₹21,000 a month (₹25,000 for persons with disability)",
                "1 January 2017, as stated on ESIC’s coverage page",
                <Ext key="s" href={SRC.esicCoverage.url}>ESIC coverage page</Ext>,
              ],
            ]}
          />
          <p>
            Two cautions. Coverage also depends on the establishment and, for ESI, on whether the area is notified, so
            check with ESIC for your site. And the EPF change means some workers who were outside mandatory coverage
            before 17 September 2026 are now inside it. Ask the agency how it handled that change for the people on
            your site; EPFO’s FAQs explain how September 2026 was to be filed.
          </p>
        </>
      ),
    },
    {
      id: "monthly-records",
      title: "The records to ask the agency for every month",
      body: (
        <>
          <p>
            Make these a condition of paying the invoice. All of them can be sent as files, and an organised agency
            should be able to send them without being chased.
          </p>
          <Checklist
            items={[
              <>
                <strong>EPF return and payment proof</strong> for the wage month: the electronic challan-cum-return (ECR)
                and the payment confirmation, with your workers identifiable in it.
              </>,
              <>
                <strong>ESI contribution proof</strong> for the same month, showing the contribution paid for each of
                your workers who is covered.
              </>,
              <>
                <strong>A deployed-worker list</strong> with each person’s UAN and ESI number, matched to your own
                attendance records.
              </>,
              <>
                <strong>Wage register or payslips</strong> showing gross wages, the employee deductions and net pay.
              </>,
              <>
                <strong>Proof of wage payment</strong> by bank transfer. Under section 55(2) of the OSH Code, the
                contractor pays wages by bank transfer or electronic mode and informs the principal employer of the
                amount paid.
              </>,
              <>
                <strong>The register of employees</strong> engaged through the agency, which section 31(7) of the Code
                requires before settlement.
              </>,
              <>
                <strong>Joiners and leavers:</strong> registration of new joiners in the month, and the final
                settlement of anyone who left.
              </>,
            ]}
          />
          <p>Then do one reconciliation: headcount on your attendance = headcount on the invoice = headcount in the PF and ESI proof. If the three numbers differ, ask why before you pay.</p>
        </>
      ),
    },
    {
      id: "controls",
      title: "Put it in the contract, then check it",
      body: (
        <>
          <p>A few clauses do most of the work:</p>
          <ul>
            <li>Monthly delivery of the records above, by a fixed date, as a condition of payment.</li>
            <li>
              A right to deduct unpaid contributions from amounts due to the agency, which mirrors the recovery the
              Code already allows in sections 17(1) and 31(6).
            </li>
            <li>A right to inspect the agency’s registers for your site, and an indemnity for any amount you are made to pay.</li>
            <li>Notice to you of any inspection, demand or dispute involving workers at your site.</li>
          </ul>
          <p>
            If you find a gap, raise it in writing straight away and hold the related payment under the contract.
            If contributions are actually unpaid, take advice on whether to pay them yourself and recover them; the
            longer a gap runs, the harder it is to fix.
          </p>
          <p>
            An agency that does this well will offer the records before you ask. Our{" "}
            <SiteLink href="/staffing/compliance">statutory compliance service for PF, ESI and contract labour</SiteLink>{" "}
            and our{" "}
            <SiteLink href="/payroll">payroll outsourcing service</SiteLink> are built around sending clients this
            evidence every month. If you are still choosing a model, see{" "}
            <SiteLink href="/insights/contract-staffing-vs-third-party-payroll-vs-permanent-hiring">
              contract staffing, third-party payroll or permanent hiring
            </SiteLink>
            .
          </p>
        </>
      ),
    },
  ],
  sources: [
    cite(SRC.cossText, "Sections 2(26), 2(27), 17, 31 and 164."),
    cite(SRC.cossCommencement, "Commencement on 21 November 2025 and the list of sections brought into force."),
    cite(SRC.cossCorrigendum, "Exclusions from the commencement list for parts of sections 15, 16 and 164."),
    cite(SRC.moleCodes, "Social Security (Central) Rules, 2026 and notifications under the Code."),
    cite(SRC.epfoCeilingFaq, "EPF wage ceiling of ₹25,000 a month from 17 September 2026 (S.O. 5109(E))."),
    cite(SRC.moleCeilingRelease, "Cabinet decision on the EPF wage ceiling."),
    cite(SRC.esicCoverage, "ESI wage limit of ₹21,000 a month (₹25,000 for persons with disability) from 1 January 2017."),
    cite(SRC.oshText, "Section 55(2): wages paid by bank transfer or electronic mode, with the amount reported to the principal employer."),
  ],
};
