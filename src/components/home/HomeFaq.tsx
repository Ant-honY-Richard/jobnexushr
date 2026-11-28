import Link from "next/link";
import type { FaqItem } from "@/lib/page-content";
import { CONTACT } from "@/lib/site";
import { FaqList } from "@/components/sections";

/**
 * The questions an employer asks before calling. Visible <details>, FAQPage JSON-LD from the same text.
 * Rules: no timelines (how quickly → "agreed at the brief"), replacement term = "agreed in the contract
 * before work starts", never imply a contract labour licence is held.
 */
export const HOME_FAQS: FaqItem[] = [
  {
    q: "What does Job Nexus HR do?",
    a: "We are a staffing and recruitment company serving employers across India from our head office in Bengaluru. We provide contract, temporary and seasonal staff on our payroll, volume hiring for sites and shifts, permanent recruitment, managed payroll, statutory compliance and day-to-day workforce management, all through one account manager.",
  },
  {
    q: "Do you hire outside Bengaluru?",
    a: "Yes. We hire for employers across India, and our current job listings show the cities we are recruiting in today. Our team works from our Bengaluru head office. Tell us your locations at the brief and we plan sourcing for each one.",
  },
  {
    q: "Who employs the contract workers you place?",
    a: "Job Nexus HR. Contract workers are employed on our payroll: we issue their appointment, pay their salaries and pay their PF, ESI and professional tax. They work at your site under your supervision. People hired through permanent recruitment join your own payroll.",
  },
  {
    q: "What happens if someone leaves or isn't right for the role?",
    a: "Your account manager arranges a replacement under the replacement term in your contract. That term is agreed and written down before work starts, so you know what to expect.",
  },
  {
    q: "Do job seekers pay you anything?",
    text: `No. We never charge candidates any fee, at any stage. If anyone asks you for money in the name of Job Nexus HR, do not pay and tell us on ${CONTACT.phone}.`,
    a: (
      <>
        No. We never charge candidates any fee, at any stage. If anyone asks you for money in the name of Job Nexus HR, do
        not pay and tell us on{" "}
        <a href={`tel:${CONTACT.tel}`} className="font-medium text-dark-green underline underline-offset-2">
          {CONTACT.phone}
        </a>
        . You can{" "}
        <Link href="/jobs" className="font-medium text-dark-green underline underline-offset-2">
          browse open roles
        </Link>{" "}
        for free.
      </>
    ),
  },
  {
    q: "How quickly can you start?",
    a: "It depends on the roles, the numbers, the shifts and the location. We agree the start plan with you at the brief, and it is written into the terms before anyone is offered the work.",
  },
];

export function HomeFaq() {
  return <FaqList items={HOME_FAQS} />;
}
