import Image from "next/image";
import Link from "next/link";
import { NO_FEE } from "@/lib/site";
import { SectionTitle, Shell } from "@/components/sections";

const BTN = "group inline-flex min-h-12 items-center justify-center gap-4 px-6 py-4 text-[15px] font-medium transition-colors duration-500";

/**
 * Two doors: employers → /employers, job seekers → /jobs + /register (with the no-fee line). One sentence
 * and one main button each. Photos (no baked-in text) show from `sm` up; phones get the short version.
 */
export function TwoDoors() {
  return (
    <Shell id="start-here" labelledBy="doors-title">
      <SectionTitle id="doors-title">
        Hiring, or looking for work?
      </SectionTitle>

      <div className="mt-10 grid grid-cols-1 gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-6">
        {/* Employers */}
        <article aria-labelledby="door-employers" className="flex flex-col overflow-hidden border border-rule bg-white sm:grid sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
          <div className="relative hidden min-h-[260px] sm:block">
            <Image
              src="/visuals/door-employers-team.webp"
              alt="A woman pointing at a laptop with three smiling colleagues at a meeting table"
              fill
              sizes="(min-width: 1024px) 22vw, 45vw"
              className="object-cover object-[50%_25%]"
            />
            <span aria-hidden className="absolute left-0 top-0 h-14 w-14 bg-green" style={{ clipPath: "polygon(0 0,100% 0,0 100%)" }} />
          </div>
          <div className="flex flex-col p-6 lg:p-8">
            <p className="font-label text-[12px] text-dark-green">For employers</p>
            <h3 id="door-employers" className="editorial mt-3 text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.05] tracking-[-0.03em] text-ink">
              Explain it once. We handle the rest.
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/75">
              See how a hire runs with us, from the first call to the weeks after people start.
            </p>
            <div className="mt-auto pt-6">
              <Link href="/employers" data-cursor="cta" className={`${BTN} w-full border border-ink bg-ink text-off-white hover:border-green hover:bg-green hover:text-ink sm:w-auto`}>
                Hiring with Job Nexus HR
              </Link>
            </div>
          </div>
        </article>

        {/* Job seekers */}
        <article aria-labelledby="door-candidates" className="on-dark flex flex-col overflow-hidden bg-[#0b1a16] text-off-white sm:grid sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
          <div className="relative hidden min-h-[260px] sm:block">
            <Image
              src="/visuals/door-candidate-laptop.webp"
              alt="A young professional in a grey blazer smiling at her laptop in a bright office"
              fill
              sizes="(min-width: 1024px) 22vw, 45vw"
              className="object-cover object-[54%_30%]"
            />
          </div>
          <div className="flex flex-col p-6 lg:p-8">
            <p className="font-label text-[12px] text-green">For job seekers</p>
            <h3 id="door-candidates" className="editorial mt-3 text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.05] tracking-[-0.03em] text-off-white">
              Be known by name, not by a number.
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-off-white/75">
              Real roles with real employers in cities across India, and a recruiter who calls you back.
            </p>
            <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href="/jobs" data-cursor="cta" className={`${BTN} border border-green bg-green text-ink hover:border-off-white hover:bg-off-white`}>
                Browse open roles
              </Link>
              <Link href="/register" className="inline-flex min-h-11 items-center justify-center text-[14px] font-semibold text-off-white underline decoration-green/60 underline-offset-4 hover:text-green">
                Register for jobs
              </Link>
            </div>
            <p className="mt-4 flex items-center gap-2 text-[13px] text-off-white/70">
              <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
              {NO_FEE}
            </p>
          </div>
        </article>
      </div>
    </Shell>
  );
}
