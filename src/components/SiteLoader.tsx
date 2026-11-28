import { SiteLoaderOverlay } from "./SiteLoaderOverlay";

/* ── Timing — tweak here ────────────────────────────────────────────────────
   The logo animation is authored at ~5.25 s; the overlay plays the WHOLE timeline, just faster.
   The clock counts from navigation start (performance.now()), so a slow page never makes it longer. */
const INTRO_MS = 750; // full animation in 0.75 s
const EXIT_MS = 300; // overlay lifts away → ~1 s total
const READY_CAP_MS = 250; // after the animation, wait at most this long for window `load`
/** sessionStorage key: once set, the intro never plays again in this browser session. */
const SEEN_KEY = "jn-intro-seen";

/**
 * Decides BEFORE first paint whether the intro plays: only on the first hard load of a browser session,
 * never with prefers-reduced-motion, never if storage is blocked. It only sets `html[data-jn-intro]`;
 * the overlay is `display:none` without it (globals.css), so no other load — and no internal
 * navigation — ever shows the loader. Page content is never hidden or delayed by it.
 * It also sets `html[data-jn-wait]`, which holds the icon loops until ViewportObserver knows which icons are on
 * screen (so the loops don't restyle the whole page while it loads); a 6 s timer releases it if React never runs.
 */
const DECIDE = `(function(){var d=document.documentElement;d.setAttribute("data-jn-wait","");setTimeout(function(){d.removeAttribute("data-jn-wait")},6000);try{var s=window.sessionStorage;if(s.getItem("${SEEN_KEY}"))return;s.setItem("${SEEN_KEY}","1");if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;document.documentElement.setAttribute("data-jn-intro","")}catch(e){}})();`;

/** Sitewide logo intro: at most once per browser session, on the first hard load only. No React state: the
 *  overlay renders once and an inline requestAnimationFrame driver (intro-driver.ts) animates it. */
export function SiteLoader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: DECIDE }} />
      {/* overlay markup + its inline driver script (both from the client module, so neither is repeated in the RSC payload) */}
      <SiteLoaderOverlay introMs={INTRO_MS} exitMs={EXIT_MS} capMs={READY_CAP_MS} />
    </>
  );
}
