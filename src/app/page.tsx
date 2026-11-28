import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";
import { FactsStrip, QuickEnquiry } from "@/components/sections";
import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { HiringBoard } from "@/components/home/HiringBoard";
import { Industries } from "@/components/home/Industries";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhyPeopleStay } from "@/components/home/WhyPeopleStay";
import { TwoDoors } from "@/components/home/TwoDoors";
import { Clients } from "@/components/home/Clients";
import { LatestInsights } from "@/components/home/LatestInsights";
import { HomeFaq } from "@/components/home/HomeFaq";
import { WhatsAppIcon } from "@/components/home/icons";

// Primary keyword "pan-India staffing / staffing company in India" (title + H1); Bengaluru stays as the head office.
// ISR: the hiring board reads the live job feed.
export const revalidate = 1800;

export const metadata: Metadata = pageMeta({
  title: "Pan-India Staffing & Recruitment Company | Job Nexus HR",
  description:
    "Staffing and recruitment across India from our Bengaluru head office: contract, volume and permanent hiring, payroll and PF/ESI, one account manager.",
  path: "/",
});

/**
 * Home, employer-first (design refresh 2026-11-20): hero → facts → services → live hiring board → industries →
 * how it works → why people stay → employers / job seekers → clients → insights → FAQ → enquiry.
 * Surfaces: light · light · light · DARK (board, the one bold moment) · tint · light · tint · light · light(ruled) · tint · light · tint.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <FactsStrip />
      <Services />
      <HiringBoard />
      <Industries />
      <HowItWorks />
      <WhyPeopleStay />
      <TwoDoors />
      <Clients />
      <LatestInsights />
      <HomeFaq />
      <QuickEnquiry
        page="/"
        intro={
          <>
            Your name, company and phone are all we need to start. Add the roles and rough numbers if you have them.{" "}
            <a
              href={whatsappLink("Hi Job Nexus HR, I'd like to discuss staffing for my business.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline decoration-green/50 underline-offset-4 hover:text-dark-green"
            >
              <WhatsAppIcon className="h-4 w-4 text-dark-green" />
              Or message us on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </>
        }
      />
    </>
  );
}
