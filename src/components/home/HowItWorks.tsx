import Link from "next/link";
import { StepsTrack } from "@/components/sections";

/** Same five steps as the contract staffing page, worded so they hold for every service. */
const STEPS = [
  { title: "You brief us", body: "Roles, numbers, shifts, the city and site, and how long you need people. We ask about the work itself, not just the job titles." },
  { title: "We agree the terms in writing", body: "Scope, the replacement term, reporting and who handles what are written into the contract before anyone starts." },
  { title: "We find, screen and verify", body: "Candidates are screened against the actual work and shift, and their documents are checked before they are offered the role." },
  { title: "People start", body: "They arrive briefed on the site, the shift and the supervisor they will work with." },
  { title: "We stay on it", body: "Attendance, replacements and payroll questions go to the same account manager for as long as you work with us." },
];

export function HowItWorks() {
  return (
    <StepsTrack
      id="how-it-works"
      tone="light"
      eyebrow="How it works"
      heading={
        <>
          From brief to first shift, in five steps.
        </>
      }
      intro={
        <>
          One account manager from start to finish, and the terms agreed before the first person is offered the work.{" "}
          <Link href="/employers" className="font-semibold text-ink underline decoration-green/50 underline-offset-4 hover:text-dark-green">
            How hiring through us works
          </Link>
        </>
      }
      steps={STEPS}
    />
  );
}
