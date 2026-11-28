import { LOGO_ANIM_END, logoFrame, type LogoFrameValues } from "./LogoAnimation";

/*
 * Inline script that plays the intro overlay (imported by the client SiteLoaderOverlay, so the script text
 * ships in the cached JS bundle and the server HTML, but not a third time in every page's RSC payload).
 */

type DriverConfig = { introMs: number; exitMs: number; capMs: number; end: number };

/**
 * Plays the overlay: ONE requestAnimationFrame loop that writes `logoFrame(T)` straight onto the SVG
 * (no React state, so nothing re-renders). Runs as an inline script right after the overlay markup, so it
 * starts at first paint and does not wait for hydration. Serialised with toString — keep it
 * SELF-CONTAINED (no imports or outer variables). Signals "ready" (lib/loader-state.ts) via
 * `window.__jnLoaderReady` + a `jn:loader-ready` event when the overlay starts lifting, or at once when
 * there is no intro.
 */
function introDriver(frame: (T: number) => LogoFrameValues, c: DriverConfig) {
  const w = window as unknown as { __jnLoaderReady?: boolean };
  const root = document.documentElement;
  const ov = document.getElementById("jn-intro");
  const ready = () => {
    w.__jnLoaderReady = true;
    window.dispatchEvent(new Event("jn:loader-ready"));
  };
  if (!ov || !root.hasAttribute("data-jn-intro")) return ready();

  const el = (k: string) => ov.querySelector('[data-k="' + k + '"]') as SVGElement & HTMLElement;
  const n = {
    root: el("root"), jWipe: el("jWipe"), nWipe: el("nWipe"), textWipe: el("textWipe"), rib: el("rib"),
    guide: el("guide"), ribbon: el("ribbon"), a: el("a"), b: el("b"), tick: el("tick"), tickH: el("tickH"),
    tickV: el("tickV"), marks: el("marks"), count: el("count"), bar: el("bar"),
  };
  const set = (e: Element, a: string, v: string | number) => e.setAttribute(a, String(v));
  let loaded = document.readyState === "complete";
  window.addEventListener("load", () => (loaded = true), { once: true });
  let doneAt = 0;
  let last = -1;

  const tick = () => {
    const now = performance.now(); // ms since navigation start — the overlay has been visible since first paint
    const p = Math.min(1, now / c.introMs);
    if (p !== last) {
      last = p;
      const f = frame(p * c.end);
      set(n.root, "transform", f.root);
      set(n.jWipe, "points", f.jWipe);
      set(n.nWipe, "points", f.nWipe);
      set(n.textWipe, "points", f.textWipe);
      set(n.rib, "x", f.rib[0]);
      set(n.rib, "y", f.rib[1]);
      set(n.rib, "width", f.rib[2]);
      set(n.rib, "height", f.rib[3]);
      set(n.guide, "opacity", f.guide);
      set(n.ribbon, "transform", f.ribbonT);
      set(n.ribbon, "opacity", f.ribbonO);
      set(n.a, "opacity", f.aO);
      set(n.a, "transform", f.aT);
      set(n.b, "opacity", f.bO);
      set(n.b, "transform", f.bT);
      set(n.tick, "opacity", f.tickO);
      set(n.tickH, "x1", f.tickX);
      set(n.tickV, "y1", f.tickY);
      n.marks.style.opacity = String(f.marks);
      const pct = Math.min(100, Math.floor(p * 100));
      set(n.count, "data-v", String(pct).padStart(3, "0"));
      n.bar.style.width = pct + "%";
    }
    if (p >= 1) {
      doneAt = doneAt || now;
      if (loaded || now - doneAt > c.capMs) {
        ready();
        ov.style.transform = "translateY(-100%)";
        ov.style.pointerEvents = "none";
        window.setTimeout(() => root.removeAttribute("data-jn-intro"), c.exitMs);
        return;
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/** The inline script: introDriver(logoFrame, config), both serialised with toString. */
export function introScript(c: Omit<DriverConfig, "end">) {
  const cfg: DriverConfig = { ...c, end: LOGO_ANIM_END };
  return `(${introDriver.toString()})(${logoFrame.toString()},${JSON.stringify(cfg)});`;
}
