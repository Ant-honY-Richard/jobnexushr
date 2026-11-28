import type { ArticleContent } from "../types";
import { Aside, Checklist, SiteLink } from "../ArticleParts";
import { SRC, cite } from "./sources";

/** One numbered question with what to listen for. */
function Q({ n, q, children }: { n: number; q: string; children: React.ReactNode }) {
  return (
    <div className="article-question">
      <h3>
        <span className="article-question-n">{String(n).padStart(2, "0")}</span>
        {q}
      </h3>
      {children}
    </div>
  );
}

export const questionsToAskAgency: ArticleContent = {
  inBrief: (
    <>
      <p>
        Before you sign, ask any staffing agency who will employ the workers, which registrations and licences it
        holds, how it will prove each month that wages, PF and ESI were paid, how it screens and verifies people, what
        happens when someone leaves, and how the arrangement ends.
      </p>
      <p>
        Good agencies answer specifically and put the answers in the agreement. Vague answers, or reluctance to show
        documents, tell you what the next year will be like.
      </p>
    </>
  ),
  lead: (
    <p>
      Use these questions in a first meeting or send them in writing. They apply to any agency, including us, and
      they are worded so you can compare answers side by side. They are grouped into four parts: the legal basics,
      the people, the first month and the exit.
    </p>
  ),
  sections: [
    {
      id: "legal-basics",
      title: "The legal basics",
      body: (
        <>
          <Q n={1} q="Who will be the legal employer of the workers, and where does the agreement say so?">
            <p>
              In contract staffing and third-party payroll, the answer should be the agency, stated plainly in the
              agreement. If you are unsure which model you are being offered, our comparison of{" "}
              <SiteLink href="/insights/contract-staffing-vs-third-party-payroll-vs-permanent-hiring">
                contract staffing, third-party payroll and permanent hiring
              </SiteLink>{" "}
              sets out the differences.
            </p>
          </Q>
          <Q n={2} q="Which registrations do you hold, and can we see them?">
            <p>
              Ask for the company’s incorporation details, its PF and ESI employer registrations, and its GST
              registration. A legitimate agency will share these without fuss. Check the company name on each matches
              the one on the agreement and the invoices.
            </p>
          </Q>
          <Q n={3} q="Do you need a contract labour licence for this work, and do you hold one?">
            <p>
              Under the Occupational Safety, Health and Working Conditions Code, 2020, the contract labour provisions
              apply to establishments and to manpower supply contractors with 50 or more contract workers on any day
              in the previous twelve months (section 45), and a covered contractor needs a licence (section 47). If
              you engage a contractor who needed a licence and did not have one, the employment is deemed to
              contravene the Code (section 54).
            </p>
            <p>
              A good answer is either a licence you can see, covering enough workers for your deployment, or a clear
              written explanation of why one is not yet required and what will happen as numbers grow. Our{" "}
              <SiteLink href="/insights/contract-labour-compliance-checklist-karnataka">
                Karnataka contract labour checklist
              </SiteLink>{" "}
              explains the rules, including where Karnataka’s own rules stand; other states have their own.
            </p>
          </Q>
          <Q n={4} q="How will you show us every month that wages, PF and ESI have been paid?">
            <p>
              Expect a named list of documents and a date each month: PF return and payment proof, ESI contribution
              proof, payslips or wage register, and wage transfer confirmation. Our guide to{" "}
              <SiteLink href="/insights/pf-esi-responsibility-contract-staff">who pays PF and ESI for contract staff</SiteLink>{" "}
              explains why this matters to you as the principal employer.
            </p>
          </Q>
        </>
      ),
    },
    {
      id: "the-people",
      title: "The people",
      body: (
        <>
          <Q n={5} q="Where will you find people for this role, and how do you screen them?">
            <p>
              Listen for specifics: where candidates come from for this role and area, what is checked at screening,
              and who decides. “We have a large database” is not an answer.
            </p>
          </Q>
          <Q n={6} q="What do you verify before day one, and what don’t you?">
            <p>
              Identity, address and previous employment are common checks; some roles need more. Ask which checks are
              done for your roles, how long they take, and what happens if a check comes back after the person has
              started. The honest part of the answer is what is <em>not</em> checked.
            </p>
          </Q>
          <Q n={7} q="Do you charge candidates anything, at any stage?">
            <p>
              The answer should be no. The OSH Code prohibits a contractor from charging contract workers any fee or
              commission, directly or indirectly (section 49). Ask for it in writing, and ask how a worker could
              report a request for money.
            </p>
          </Q>
          <Q n={8} q="Who is our day-to-day contact, and who covers when they are away?">
            <p>
              You want a named person who knows your site, not a shared inbox. Ask how often they will visit and how
              quickly they respond to an attendance problem at the start of a shift.
            </p>
          </Q>
        </>
      ),
    },
    {
      id: "first-month",
      title: "The first month and beyond",
      body: (
        <>
          <Q n={9} q="What happens in a new worker’s first 30 days?">
            <p>
              The best answers describe a routine: confirmation calls before joining, someone present on day one,
              check-ins in the first weeks, and a way to raise problems. Early exits are expensive for both sides; see{" "}
              <SiteLink href="/insights/reduce-early-attrition-warehouse-hires">why warehouse hires leave early</SiteLink>.
            </p>
          </Q>
          <Q n={10} q="What happens when someone leaves or does not turn up?">
            <p>
              Ask for the replacement terms in writing: what triggers a replacement, how fast it happens, and what is
              excluded. Ask too how short-notice absences on a shift are covered. A term that only exists in a sales
              conversation does not exist.
            </p>
          </Q>
          <Q n={11} q="How will you report attendance and gaps to us?">
            <p>
              Agree the format and frequency now: daily attendance against plan, open positions, joiners and leavers.
              If the agency manages people on site, our{" "}
              <SiteLink href="/workforce-management">workforce management service</SiteLink> page shows the kind of
              reporting to expect.
            </p>
          </Q>
        </>
      ),
    },
    {
      id: "the-exit",
      title: "The exit",
      body: (
        <>
          <Q n={12} q="How does the arrangement end, and what happens to the workers?">
            <p>
              Ask about notice periods on both sides, who settles workers’ final dues and by when, how experience
              certificates are issued (a contractor must issue one on demand under section 56 of the OSH Code), and
              whether you can move good workers onto your own payroll, on what terms.
            </p>
          </Q>
        </>
      ),
    },
    {
      id: "using-the-answers",
      title: "How to use the answers",
      body: (
        <>
          <p>Score each agency on the same sheet. Treat these as warning signs:</p>
          <Checklist
            items={[
              "Answers that stay general after a follow-up question.",
              "Reluctance to show registrations, a licence or a sample of monthly compliance proof.",
              "Promises of numbers or speed before they have asked about the role, shift and location.",
              "Replacement or exit terms that are offered verbally but not written into the agreement.",
              "Any suggestion that candidates pay to be placed.",
            ]}
          />
          <Aside label="Ask us too">
            <p>
              These questions apply to Job Nexus HR as much as anyone. Send them to us before you sign; we put our
              replacement term in every agreement before work starts, and we will answer the rest in writing.
            </p>
          </Aside>
          <p>
            If you are comparing agencies for contract workers, our{" "}
            <SiteLink href="/staffing/contract-staffing">contract staffing services in India</SiteLink> page sets
            out how we work, and{" "}
            <SiteLink href="/employers">how hiring through Job Nexus HR works</SiteLink> walks through the steps from
            the first call.
          </p>
        </>
      ),
    },
  ],
  sources: [
    cite(SRC.oshText, "Sections 45, 47, 49, 54 and 56 (contract labour applicability, licensing, no fees from workers, unlicensed contractors, experience certificates)."),
    cite(SRC.oshCommencement, "The OSH Code came into force on 21 November 2025."),
  ],
};
