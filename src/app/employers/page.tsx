import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { Eyebrow, FaqList, InWriting, Lead, QuickEnquiry, SectionTitle, Shell } from "@/components/sections";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";
import {
  BRIEF_NEEDS,
  EMPLOYER_FAQS,
  EMPLOYERS_H1_TEXT,
  EMPLOYERS_INTRO,
  EMPLOYERS_META,
  ENGAGEMENT,
  IN_WRITING_ITEMS,
  TEAM,
} from "@/content/services/employers";

/**
 * "How to hire through us" — no head keyword. Order: hero → engagement steps (you / us per step) →
 * what we need at the brief → what you get in writing → who you deal with → FAQs → enquiry.
 * Service comparison lives on /staffing; this page links there once (FAQ).
 */
export const metadata = pageMeta(EMPLOYERS_META);

function Engagement() {
  return (
    <Shell tone="dark" id="how-it-works" labelledBy="how-it-works-title">
      <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-7">
          <Eyebrow dark>Step by step</Eyebrow>
          <SectionTitle id="how-it-works-title" dark>
            From the first call to a steady team.
          </SectionTitle>
        </div>
        <Lead dark className="lg:col-span-4 lg:col-start-9 lg:self-end">
          Six steps. At each one, this is what we ask of you and what we do in return.
        </Lead>
      </div>
      <div className="mt-10 hidden grid-cols-12 gap-x-8 border-b border-off-white/40 pb-3 font-label text-[12px] text-off-white/60 md:grid lg:mt-14">
        <span className="col-span-4">Step</span>
        <span className="col-span-4">What you do</span>
        <span className="col-span-4">What we do</span>
      </div>
      <ol className="mt-8 border-t border-off-white/40 md:mt-0 md:border-t-0">
        {ENGAGEMENT.map((s, i) => (
          <li key={s.title} className="grid grid-cols-1 gap-y-3 border-b border-off-white/15 py-7 md:grid-cols-12 md:gap-x-8 lg:py-9">
            <div className="flex items-baseline gap-4 md:col-span-4">
              <span className="editorial text-[clamp(2rem,4vw,3.2rem)] leading-[0.85] tracking-[-0.05em] text-green">{i + 1}</span>
              <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.015em] text-off-white lg:text-[22px]">{s.title}</h3>
            </div>
            <p className="text-[15px] leading-relaxed text-off-white/70 md:col-span-4">
              <span className="mb-1 block font-label text-[12px] text-off-white/50 md:hidden">You</span>
              {s.you}
            </p>
            <p className="text-[15px] leading-relaxed text-off-white/90 md:col-span-4">
              <span className="mb-1 block font-label text-[12px] text-green md:hidden">Us</span>
              {s.us}
            </p>
          </li>
        ))}
      </ol>
    </Shell>
  );
}

function BriefList({ title, items, strong }: { title: string; items: string[]; strong?: boolean }) {
  return (
    <div className={`border bg-white p-6 sm:p-8 ${strong ? "border-green" : "border-rule"}`}>
      <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-ink">{title}</h3>
      <ul className="mt-4 border-t border-rule">
        {items.map((it) => (
          <li key={it} className="flex gap-3 border-b border-rule py-3 text-[15px] leading-snug text-ink/85">
            <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-green" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

function BriefNeeds() {
  return (
    <Shell id="brief" labelledBy="brief-title">
      <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-4">
          <Eyebrow>At the brief</Eyebrow>
          <SectionTitle id="brief-title">
            What we need from you.
          </SectionTitle>
          <Lead className="mt-6">
            Keeping people starts with telling them the truth about the job, and that starts with your brief. Bring what you have; we fill the gaps together.
          </Lead>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:col-span-8">
          <BriefList title="To get started" items={BRIEF_NEEDS.must} strong />
          <BriefList title="Helpful if you have it" items={BRIEF_NEEDS.helpful} />
        </div>
      </div>
    </Shell>
  );
}

function Team() {
  return (
    <Shell id="who-you-deal-with" labelledBy="team-title" rule>
      <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-6">
          <Eyebrow>Who you deal with</Eyebrow>
          <SectionTitle id="team-title">
            One person to call, a team behind them.
          </SectionTitle>
        </div>
        <Lead className="lg:col-span-5 lg:col-start-8 lg:self-end">
          You speak to your account manager. They bring in whoever else is needed, so you never have to explain the same thing twice.
        </Lead>
      </div>
      <ul className="mt-10 grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {TEAM.map((t, i) => (
          <li key={t.title} className={`p-6 lg:p-8 ${i === 0 ? "bg-[#EEF5F1]" : "bg-off-white"}`}>
            <span className="font-label text-[13px] text-dark-green">{i === 0 ? "Your contact" : "Behind them"}</span>
            <h3 className="editorial mt-3 text-[1.5rem] leading-[1.08] tracking-[-0.025em] text-ink">{t.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{t.body}</p>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

export default function EmployersPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ name: EMPLOYERS_H1_TEXT, description: EMPLOYERS_META.description, path: EMPLOYERS_META.path }),
          breadcrumbSchema([
            { name: "Home", path: "" },
            { name: "For employers", path: "/employers" },
          ]),
        ]}
      />
      <PageHero
        index="For employers"
        label="For employers"
        crumbs={[{ label: "For employers" }]}
        title={
          <>
            How to hire through Job Nexus HR.
          </>
        }
        description={EMPLOYERS_INTRO}
        visual={{ asset: "page-employers", icon: "employer", label: "For employers" }}
        cta={{ href: "#enquiry", label: "Tell us what you need" }}
      />
      <Engagement />
      <BriefNeeds />
      <InWriting
        heading={
          <>
            What you get in writing.
          </>
        }
        intro="Before anyone starts, these are set out in a proposal and a contract signed by both sides."
        items={IN_WRITING_ITEMS}
        note="Where people will be on the Job Nexus HR payroll, our company registrations and licence status are shared with you during onboarding."
      />
      <Team />
      <FaqList
        heading={
          <>
            Before you get in touch.
          </>
        }
        items={EMPLOYER_FAQS}
      />
      <QuickEnquiry page="/employers" />
    </>
  );
}
