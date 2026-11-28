import Link from "next/link";
import { BrandVisual } from "./visual/BrandVisual";
import type { IconName } from "./icons/JNIcon";
import { VISUALS, type Visual, type VisualKey } from "@/lib/visuals";
import { CONTACT } from "@/lib/site";
import { Breadcrumbs, type Crumb } from "./sections/Breadcrumbs";

const words = (s: string) => s.toLowerCase().replace(/[^a-z ]/g, " ").split(/\s+/).filter(Boolean).join(" ");
const sameWords = (a: string, b: string) => words(a) === words(b) || words(a).endsWith(words(b));

type PageHeroProps = {
  index: string;
  label: string;
  /** The page's only H1. */
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Optional hero-style framed visual on the right (photo slot + custom icon fallback). */
  visual?: { asset: VisualKey; icon: IconName; label?: string };
  /** Breadcrumb trail for detail pages; the last item (no href) is the current page. */
  crumbs?: Crumb[];
  /** Soft green swoosh in the bottom-right corner (from the Jobs mockup). */
  swoosh?: boolean;
  /**
   * Optional row under the description: a primary CTA (defaults to "Tell us what you need" → /contact)
   * and, unless `phone: false`, the click-to-call link. Pass `{}` for the defaults.
   */
  cta?: { href?: string; label?: string; phone?: boolean };
};

/**
 * Inner-page hero (server component).
 * Desktop (lg+): text left (7/12), visual right. Phones/tablets: visual FIRST, edge to edge under the
 * navbar, then a compact pill label, headline and description (like the home hero, image leads).
 * The text is in the server HTML at full opacity; the only entrance is a short CSS rise (`.jn-rise`),
 * which never hides the text and is skipped for reduced motion.
 */
export function PageHero({ index, label, title, description, visual, crumbs, swoosh, cta }: PageHeroProps) {
  const composed = visual ? Boolean((VISUALS[visual.asset] as Visual).composed) : false;

  return (
    <section
      className={`relative overflow-hidden bg-off-white pb-10 lg:pb-16 lg:pt-32 ${
        swoosh ? "" : "border-b border-rule"
      } ${visual ? "pt-24" : "pt-28"}`}
    >
      {swoosh && (
        <svg
          aria-hidden
          viewBox="0 0 600 400"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 right-0 h-[46%] w-[85%] max-w-[760px] lg:h-[55%] lg:w-[48%]"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, #000 35%, transparent 100%), linear-gradient(to right, transparent 0%, #000 30%)",
            WebkitMaskComposite: "source-in",
            maskImage: "linear-gradient(to bottom, #000 35%, transparent 100%), linear-gradient(to right, transparent 0%, #000 30%)",
            maskComposite: "intersect",
          }}
        >
          <defs>
            <linearGradient id="ph-swoosh" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#0E956A" stopOpacity="0" />
              <stop offset="1" stopColor="#0E956A" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <path d="M0 400C140 300 300 250 600 230V400z" fill="url(#ph-swoosh)" />
          <path d="M150 400C300 300 430 200 600 110V400z" fill="url(#ph-swoosh)" opacity="0.7" />
        </svg>
      )}
      <div
        className={`relative mx-auto px-6 lg:px-10 ${visual ? "flex flex-col lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-8" : ""}`}
        style={{ maxWidth: "1480px" }}
      >
        {/* Visual — first on phones, right column on desktop */}
        {visual && (
          <div
            className={`order-first lg:order-none lg:row-start-1 ${
              composed
                ? "-mx-6 sm:mx-auto sm:w-full sm:max-w-xl lg:col-span-5 lg:col-start-8 lg:-mr-6 lg:max-w-none xl:-mr-10"
                : "mt-4 sm:mx-auto sm:w-full sm:max-w-md lg:col-span-4 lg:col-start-9 lg:mx-0 lg:mt-0 lg:max-w-none"
            }`}
          >
            <BrandVisual
              asset={visual.asset}
              icon={visual.icon}
              label={visual.label ?? label}
              aspect="aspect-[16/10] lg:aspect-square"
              shape="right"
              priority
              sizes={composed ? "(min-width: 1024px) 42vw, 100vw" : "(min-width: 1024px) 30vw, 100vw"}
              className={composed ? "" : "mx-3 sm:mx-5 lg:mx-0"}
              imgClassName="mx-auto block h-auto w-auto max-w-full max-h-[440px] sm:max-h-[520px] lg:max-h-[600px]"
            />
          </div>
        )}

        {/* Copy */}
        <div className={visual ? `lg:col-span-7 lg:col-start-1 lg:row-start-1 ${composed ? "mt-4 lg:pr-4" : "mt-10"} lg:mt-0` : ""}>
          <div className="jn-rise">
            {crumbs ? (
              /* Breadcrumb trail (detail pages) — replaces the label on every size */
              <Breadcrumbs crumbs={crumbs} />
            ) : (
              <>
                {/* Phones: compact pill */}
                <span className="inline-flex items-center gap-2 rounded-full bg-green/10 px-3 py-1.5 text-[15px] font-medium text-dark-green lg:hidden">
                  <span className="h-1.5 w-1.5 rounded-full bg-green" />
                  {label}
                </span>
                {/* Desktop: index · rule · label */}
                <span className="hidden items-center gap-3 lg:flex">
                  <span className="font-label text-[13px] text-muted">{index}</span>
                  {/* Only show the label when it adds something the index doesn't already say */}
                  {!sameWords(index, label) && (
                    <>
                      <span className="h-px w-12 bg-rule" />
                      <span className="font-label text-[13px] text-muted">{label}</span>
                    </>
                  )}
                </span>
              </>
            )}
          </div>

          <h1
            className={`jn-rise editorial mt-4 max-w-5xl leading-[0.98] tracking-[-0.04em] text-ink lg:mt-7 lg:leading-[0.95] ${
              visual
                ? "text-[clamp(2.1rem,8.6vw,3.25rem)] lg:text-[clamp(3rem,5.4vw,5.5rem)]"
                : "text-[clamp(2.1rem,8.6vw,3.5rem)] lg:text-[clamp(3.5rem,6.4vw,6.5rem)]"
            }`}
            style={{ animationDelay: "60ms" }}
          >
            {title}
          </h1>

          {description && (
            <div
              className="jn-rise mt-4 max-w-2xl text-[15px] leading-relaxed text-muted lg:mt-7 lg:text-[16px]"
              style={{ animationDelay: "140ms" }}
            >
              {description}
            </div>
          )}

          {cta && (
            <div className="jn-rise mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6 lg:mt-9" style={{ animationDelay: "200ms" }}>
              <Link
                href={cta.href ?? "/contact"}
                data-cursor="cta"
                className="group inline-flex min-h-12 items-center justify-center gap-4 border border-ink bg-ink px-6 py-4 text-[15px] font-medium text-off-white transition-colors duration-500 hover:border-green hover:bg-green hover:text-ink"
              >
                {cta.label ?? "Tell us what you need"} <span className="btn-arrow">→</span>
              </Link>
              {cta.phone !== false && (
                <a
                  href={`tel:${CONTACT.tel}`}
                  className="group inline-flex min-h-11 items-center justify-center gap-3 text-[15px] font-medium text-ink transition-colors hover:text-green sm:justify-start"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-green/10 text-dark-green transition-colors group-hover:bg-green group-hover:text-white">
                    <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M6.6 3.5h2.6l1.3 3.6-1.8 1.2a11 11 0 0 0 5 5l1.2-1.8 3.6 1.3v2.6a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
                    </svg>
                  </span>
                  <span>
                    <span className="sr-only">Call </span>
                    {CONTACT.phone}
                  </span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
