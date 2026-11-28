"use client";

import { LogoAnimation, RegistrationMarks } from "./LogoAnimation";
import { introScript } from "./intro-driver";

const EASE_EXIT = "cubic-bezier(0.76, 0, 0.24, 1)";

/**
 * The intro overlay markup. A client component WITHOUT state or effects: React renders it once and never
 * again. It is a client component only so the logo path data ships in the cached JS bundle instead of every
 * page's RSC payload (a server component's SVG would be sent twice per page: HTML + payload). It is in the server HTML
 * with `.jn-intro`, which is display:none unless SiteLoader's inline script set html[data-jn-intro].
 * The inline driver in SiteLoader.tsx plays it by writing to the `data-k` elements directly.
 * The counter text comes from `data-v` through CSS (`.jn-intro-count::after`), so the driver only changes
 * attributes — React hydration never touches a moving value.
 */
export function SiteLoaderOverlay({ introMs, exitMs, capMs }: { introMs: number; exitMs: number; capMs: number }) {
  return (
    <>
    <div
      id="jn-intro"
      aria-hidden="true"
      className="jn-intro fixed inset-0 z-[9999] overflow-hidden border-b border-green bg-off-white text-ink"
      style={{ transform: "translateY(0)", transition: `transform ${exitMs}ms ${EASE_EXIT}` }}
      suppressHydrationWarning
    >
      <RegistrationMarks />

      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 pt-6 lg:px-12 lg:pt-10">
        <span className="font-label text-[13px] text-muted">Job Nexus HR — Recruitment &amp; Staffing</span>
        <span className="font-label text-[13px] text-muted">Loading</span>
      </div>

      <div className="absolute inset-0 grid place-items-center">
        <LogoAnimation className="w-[min(72vw,340px)] sm:w-[min(52vw,380px)]" />
      </div>

      <div className="absolute inset-x-0 bottom-0 px-6 pb-8 lg:px-12 lg:pb-12">
        <div className="mb-3 flex items-baseline justify-between">
          <span className="hidden font-label text-[13px] text-muted sm:block">Continuity / Responsibility / People</span>
          <span data-k="count" data-v="000" className="jn-intro-count ml-auto font-label text-[28px] font-medium tracking-tight text-ink" suppressHydrationWarning />
        </div>
        <div className="relative h-px w-full overflow-hidden bg-ink/15">
          <div data-k="bar" className="absolute inset-y-0 left-0 bg-green" style={{ width: "0%" }} suppressHydrationWarning />
        </div>
      </div>
    </div>
    {/* Runs during HTML parsing, right after the markup above; React never re-runs it. */}
    <script dangerouslySetInnerHTML={{ __html: introScript({ introMs, exitMs, capMs }) }} suppressHydrationWarning />
    </>
  );
}
