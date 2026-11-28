import type { ReactNode } from "react";

/**
 * Shared frame for every deep-page section: the site's `mx-auto px-6 lg:px-10` + 1480px column,
 * `py-14 lg:py-24` rhythm and three surfaces —
 *   light: page off-white · tint: pale green field · dark: the forest/ink closing surface.
 * Use "dark" at most twice per page so stacked sections keep their rhythm.
 */
export type Tone = "light" | "tint" | "dark";

const SURFACE: Record<Tone, string> = {
  light: "bg-off-white text-ink",
  tint: "bg-[#EEF5F1] text-ink",
  dark: "on-dark bg-[#0b1a16] text-off-white",
};

export function Shell({
  tone = "light",
  id,
  labelledBy,
  rule = false,
  compact = false,
  className = "",
  children,
}: {
  tone?: Tone;
  id?: string;
  /** id of the section heading (gives the region an accessible name). */
  labelledBy?: string;
  /** Thin top rule (use between two light sections). */
  rule?: boolean;
  /** Shorter vertical padding (py-12 lg:py-16) for link rows and strips. */
  compact?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative scroll-mt-24 ${compact ? "py-12 lg:py-16" : "py-14 lg:py-24"} ${SURFACE[tone]} ${rule ? "border-t border-rule" : ""} ${className}`}
    >
      <div className="relative mx-auto px-6 lg:px-10" style={{ maxWidth: "1480px" }}>
        {children}
      </div>
    </section>
  );
}

/** Small sentence-case section label in the condensed face (no slashes, no caps). Use only where it adds information. */
export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`mb-3 font-label text-[14px] ${dark ? "text-off-white/60" : "text-muted"}`}>
      {children}
    </p>
  );
}

/** Section H2 in the editorial style. */
export function SectionTitle({
  id,
  children,
  dark = false,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`editorial text-[clamp(2rem,4.2vw,3.75rem)] ${dark ? "text-off-white" : "text-ink"} ${className}`}
    >
      {children}
    </h2>
  );
}

/** Lead paragraph that sits beside or under a section title. */
export function Lead({ children, dark = false, className = "" }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <div className={`max-w-xl text-[16px] leading-relaxed ${dark ? "text-off-white/70" : "text-muted"} ${className}`}>{children}</div>
  );
}
