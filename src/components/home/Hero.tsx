import Link from "next/link";
import { getImageProps } from "next/image";
import { CONTACT, NO_FEE } from "@/lib/site";
import { PhoneIcon } from "./icons";

/**
 * Team photo: separate crops for phone and desktop (transparent WebP cut-outs in /public, rounded mask and
 * green shape baked in). The desktop crop bleeds off its left edge, so it sits in the left column, full-bleed.
 */
function HeroPhoto() {
  const alt = "A Job Nexus HR recruiter holding a tablet, with colleagues talking behind her in a bright office";
  const desktop = getImageProps({ src: "/hero-desktop.webp", width: 890, height: 712, alt, priority: true });
  const mobile = getImageProps({ src: "/hero-mobile.webp", width: 1024, height: 690, alt, priority: true });
  const { srcSet: mobileSrcSet, ...img } = mobile.props;
  // Same treatment as the original hero: full width on phones (capped at 38vh on tablets), full-bleed left column on desktop.
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={desktop.props.srcSet} sizes="50vw" />
      <source srcSet={mobileSrcSet} sizes="100vw" />
      <img
        {...img}
        alt={alt}
        fetchPriority="high"
        className="block h-auto w-full select-none md:h-[38vh] md:object-cover md:object-[50%_30%] lg:h-auto lg:object-fill"
        draggable={false}
      />
    </picture>
  );
}

/**
 * Home hero. Server component: the H1, sub-copy and CTAs are in the HTML at full opacity; the only entrance
 * is `.jn-rise` (a transform, skipped for reduced motion). Text comes first in the DOM and on phones; on
 * desktop the photo moves to the left column. Sized so the H1, copy and primary CTA sit above the fold at
 * 1440×900, and on a 375×812 phone the H1 and primary CTA are visible before the photo.
 */
export function Hero() {
  return (
    <section aria-labelledby="home-title" className="relative overflow-hidden bg-off-white pt-20 lg:pt-24">
      {/* Original hero image layout: photo first on phones, full-bleed left column on desktop. The copy stays first in the DOM. */}
      <div className="flex flex-col lg:grid lg:min-h-[calc(100svh-6rem)] lg:grid-cols-[1.02fr_1fr] lg:items-center">
        {/* Copy */}
        <div className="relative order-2 px-6 pb-20 pt-8 lg:px-10 lg:pb-24 lg:pl-6 lg:pt-0 xl:pl-10 2xl:pr-[max(2.5rem,calc((100vw-1480px)/2+2.5rem))]">
          <h1
            id="home-title"
            className="jn-rise editorial max-w-[14ch] text-[clamp(2.35rem,10.4vw,3.6rem)] leading-[0.98] tracking-[-0.04em] text-ink lg:text-[clamp(3.2rem,4.9vw,5.4rem)] lg:leading-[0.95]"
            style={{ animationDelay: "60ms" }}
          >
            Staffing across India, built so people stay.
          </h1>

          <p
            className="jn-rise mt-5 max-w-xl text-[16px] leading-relaxed text-muted lg:mt-7 lg:text-[17px]"
            style={{ animationDelay: "140ms" }}
          >
            Contract, volume and permanent hiring for sites anywhere in India, with payroll and PF/ESI compliance handled
            for you. One account manager runs your account from our Bengaluru head office.{" "}
            <span className="text-ink">We know who we&apos;re sending, which is why they stay.</span>
          </p>

          <div className="jn-rise mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6 lg:mt-9" style={{ animationDelay: "200ms" }}>
            <Link
              href="/contact"
              data-cursor="cta"
              className="group inline-flex min-h-12 items-center justify-center gap-4 border border-ink bg-ink px-6 py-4 text-[15px] font-medium text-off-white transition-colors duration-500 hover:border-green hover:bg-green hover:text-ink"
            >
              Tell us what you need
            </Link>
            <a
              href={`tel:${CONTACT.tel}`}
              className="group inline-flex min-h-11 items-center justify-center gap-3 text-[15px] font-medium text-ink transition-colors hover:text-green sm:justify-start"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-green/10 text-dark-green transition-colors group-hover:bg-green group-hover:text-white">
                <PhoneIcon className="h-[17px] w-[17px]" />
              </span>
              <span>
                <span className="sr-only">Call us on </span>
                {CONTACT.phone}
              </span>
            </a>
          </div>

          {/* Quiet candidate path */}
          <p className="jn-rise mt-7 max-w-xl border-t border-rule pt-4 text-[14px] leading-relaxed text-muted lg:mt-9" style={{ animationDelay: "260ms" }}>
            Looking for work?{" "}
            <Link href="/jobs" className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-green/50 underline-offset-4 transition-colors hover:text-dark-green sm:min-h-0">
              Browse open roles
            </Link>{" "}
            <span className="block sm:inline">{NO_FEE}</span>
          </p>
        </div>

        {/* Photo — edge to edge above the copy on phones, full-bleed to the left edge on desktop */}
        <div className="jn-rise relative order-1">
          <HeroPhoto />
        </div>
      </div>

      {/* Phone-only green corner accent (from the original hero) */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 h-14 w-40 bg-green lg:hidden"
        style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0)" }}
      />
    </section>
  );
}
