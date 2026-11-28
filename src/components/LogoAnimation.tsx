import { JN_LOGO as L } from "@/lib/jn-logo-paths";

/**
 * "The Nexus Connection" — Job Nexus HR logo build animation.
 * Ported from the supplied animation project (jn-scene.jsx). Every animated value is a pure function of
 * `T`, the AUTHORED time in seconds (0 → LOGO_ANIM_END), computed by `logoFrame(T)`.
 *
 * Performance (2026-11-17): React renders the SVG ONCE (at T = 0, in the server HTML). The intro driver
 * (SiteLoader.tsx) then plays it by calling `logoFrame(T)` in a single requestAnimationFrame loop and
 * writing the values straight onto the `data-k` elements — no React state, no re-render per frame.
 * `logoFrame` is serialised into an inline script with `Function.prototype.toString`, so it must stay
 * SELF-CONTAINED: no imports, no module-level constants, no helpers outside its body.
 *
 * Scenes (authored seconds): Paths 0 · JForms 0.9 · NLocks 1.85 · Ribbon 2.8 · Wordmark 3.6 · Lockup 4.4
 */

export const CUES = {
  Paths: 0,
  JForms: 0.9,
  NLocks: 1.85,
  Ribbon: 2.8,
  Wordmark: 3.6,
  Lockup: 4.4,
} as const;

/** Authored time at which the very last motion (the final settle) ends. */
export const LOGO_ANIM_END = CUES.Lockup + 0.85;

const INK = "#15160E";
const GREEN = "#0E956A";
const ID = "jnl-";

/** Every per-frame value of the animation (attribute strings ready to write). */
export type LogoFrameValues = {
  /** transform of the whole lockup (settle + lock) */
  root: string;
  jWipe: string;
  nWipe: string;
  textWipe: string;
  /** ribbon wipe rect: x, y, width, height */
  rib: [number, number, number, number];
  guide: number;
  ribbonT: string;
  ribbonO: number;
  aO: number;
  aT: string;
  bO: number;
  bT: string;
  tickO: number;
  /** tick line ends: x1 of the horizontal tick, y1 of the vertical tick */
  tickX: number;
  tickY: number;
  /** registration marks opacity */
  marks: number;
};

/** The animation as data. SELF-CONTAINED on purpose (see the file header). */
export function logoFrame(T: number): LogoFrameValues {
  const C = { JForms: 0.9, NLocks: 1.85, Ribbon: 2.8, Wordmark: 3.6, Lockup: 4.4 };
  /* easing (the source uses only these three) */
  const enter = (t: number) => 1 - Math.pow(1 - t, 4); // easeOutQuart
  const draw = (t: number) => (t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1); // easeInOutCubic
  const pop = (t: number) => 1 - Math.pow(1 - t, 3); // easeOutCubic
  /** Tween that holds `from` before `start` and `to` after `end`. */
  const tw = (from: number, to: number, start: number, end: number, ease: (t: number) => number) =>
    T <= start ? from : T >= end ? to : from + (to - from) * ease((T - start) / (end - start));
  /** Half-plane polygon: the region where nx*x + ny*y <= S. */
  const half = (nx: number, ny: number, S: number) => {
    const B = 4000;
    const px = nx * S;
    const py = ny * S;
    const dx = -ny;
    const dy = nx;
    const pts = [
      [px + dx * B, py + dy * B],
      [px - dx * B, py - dy * B],
      [px - dx * B - nx * B, py - dy * B - ny * B],
      [px + dx * B - nx * B, py + dy * B - ny * B],
    ];
    return pts.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
  };

  /* 1 — two strokes travel in from opposite sides */
  const aX = tw(-900, 0, 0, C.JForms - 0.1, enter);
  const bX = tw(900, 0, 0.12, C.JForms + 0.05, enter);
  const aFade = tw(1, 0, C.JForms + 0.05, C.JForms + 0.35, draw);
  const bFade = tw(1, 0, C.NLocks + 0.05, C.NLocks + 0.35, draw);
  const bRise = tw(0, -12, C.NLocks - 0.15, C.NLocks + 0.3, draw);
  /* 2 — the J is wiped in along its writing direction (down and to the left) */
  const jS = tw(100, 500, C.JForms, C.NLocks - 0.08, draw);
  /* 3 — the N rises from the bottom of its right stem up into the junction */
  const nS = tw(-420, -168, C.NLocks + 0.05, C.Ribbon - 0.22, draw);
  const lock = tw(1.012, 1, C.Ribbon - 0.22, C.Ribbon + 0.05, pop);
  const tick = tw(1, 0, C.Ribbon - 0.18, C.Ribbon + 0.22, draw);
  const tickLen = tw(0, 54, C.Ribbon - 0.4, C.Ribbon - 0.18, enter);
  /* 4 — the ribbon: a thin line out of the top of the N, then expansion */
  const rx0 = tw(289, 90, C.Ribbon, C.Ribbon + 0.34, enter);
  const rx1 = tw(289, 486, C.Ribbon, C.Ribbon + 0.34, enter);
  const ry0 = tw(168, -12, C.Ribbon + 0.26, C.Wordmark - 0.02, draw);
  const ry1 = tw(176, 300, C.Ribbon + 0.3, C.Wordmark + 0.06, draw);
  const rLift = tw(7, 0, C.Ribbon + 0.3, C.Wordmark + 0.1, pop);
  /* 5 — the wordmark is wiped along the ribbon's own baseline angle */
  const tS = tw(66, 402, C.Wordmark + 0.05, C.Lockup - 0.08, draw);
  /* 6 — one final settling move upward, then still */
  const settle = tw(7, 0, C.Lockup + 0.1, C.Lockup + 0.85, pop);
  const guide = tw(1, 0, C.Ribbon - 0.1, C.Ribbon + 0.5, draw) * tw(0, 1, 0.05, 0.5, draw);
  const marks = tw(0, 1, 0.1, 0.7, draw) * tw(1, 0, C.Wordmark, C.Lockup + 0.4, draw);

  return {
    root: "translate(240 " + (239.5 + settle) + ") scale(" + lock + ") translate(-240 -239.5)",
    jWipe: half(-0.33, 0.944, jS),
    nWipe: half(0, -1, nS),
    textWipe: half(0.9716, -0.2368, tS),
    rib: [rx0, ry0, Math.max(0, rx1 - rx0), Math.max(0, ry1 - ry0)],
    guide: guide * 0.55,
    ribbonT: "translate(0 " + rLift + ")",
    ribbonO: T >= C.Ribbon ? 1 : 0,
    aO: aFade,
    aT: "translate(" + aX + " 0)",
    bO: bFade,
    bT: "translate(" + bX + " " + bRise + ")",
    tickO: tick * 0.8,
    tickX: 196 - tickLen,
    tickY: 266 - tickLen,
    marks: marks * 0.5,
  };
}

/** J owns everything left of x=196 plus the bowl below y=410; N owns the rest.
 *  The regions overlap by 0.8 units so anti-aliasing leaves no hairline seam where they meet. */
const J_REGION = "-60,-60 196.8,-60 196.8,409.2 620,409.2 620,620 -60,620";
const N_REGION = "195.2,-60 620,-60 620,410.8 195.2,410.8";

type Props = {
  /** authored time, 0 → LOGO_ANIM_END (the driver moves it on from here without re-rendering) */
  T?: number;
  /** colour of the J and N letterforms (ink on light backgrounds) */
  ink?: string;
  className?: string;
};

/**
 * The logo at authored time `T`. Elements whose values change carry `data-k` (the driver's hooks) and
 * `suppressHydrationWarning` (the driver may have moved them on before React hydrates).
 */
export function LogoAnimation({ T = 0, ink = INK, className }: Props) {
  const f = logoFrame(T);
  return (
    <svg
      viewBox={`0 0 ${L.viewBox[2]} ${L.viewBox[3]}`}
      className={className}
      style={{ overflow: "visible", display: "block" }}
      aria-hidden="true"
      focusable="false"
    >
      <g data-k="root" transform={f.root} suppressHydrationWarning>
        <defs>
          <clipPath id={`${ID}jRegion`} clipPathUnits="userSpaceOnUse">
            <polygon points={J_REGION} />
          </clipPath>
          <clipPath id={`${ID}nRegion`} clipPathUnits="userSpaceOnUse">
            <polygon points={N_REGION} />
          </clipPath>
          <clipPath id={`${ID}jWipe`} clipPathUnits="userSpaceOnUse">
            <polygon data-k="jWipe" points={f.jWipe} suppressHydrationWarning />
          </clipPath>
          <clipPath id={`${ID}nWipe`} clipPathUnits="userSpaceOnUse">
            <polygon data-k="nWipe" points={f.nWipe} suppressHydrationWarning />
          </clipPath>
          <clipPath id={`${ID}ribbonWipe`} clipPathUnits="userSpaceOnUse">
            <rect data-k="rib" x={f.rib[0]} y={f.rib[1]} width={f.rib[2]} height={f.rib[3]} suppressHydrationWarning />
          </clipPath>
          <clipPath id={`${ID}textWipe`} clipPathUnits="userSpaceOnUse">
            <polygon data-k="textWipe" points={f.textWipe} suppressHydrationWarning />
          </clipPath>
          {/* the J+N letterforms, defined once and drawn twice (J region, N region) */}
          <path id={`${ID}dark`} d={L.dark} />
        </defs>

        {/* construction guides at the junction */}
        <g data-k="guide" opacity={f.guide} stroke="#C9C6BE" strokeWidth="1.2" suppressHydrationWarning>
          <line x1="196" y1="-40" x2="196" y2="520" />
          <line x1="-60" y1="290" x2="560" y2="290" />
        </g>

        {/* the ribbon, under the letterforms */}
        <g
          data-k="ribbon"
          transform={f.ribbonT}
          clipPath={`url(#${ID}ribbonWipe)`}
          opacity={f.ribbonO}
          suppressHydrationWarning
        >
          <path d={L.green} fill={GREEN} />
          <g clipPath={`url(#${ID}textWipe)`}>
            {L.text.map((p, i) => (
              <path key={"t" + i} d={p} fill="#FFFFFF" />
            ))}
            {L.counters.map((p, i) => (
              <path key={"c" + i} d={p} fill={GREEN} />
            ))}
          </g>
        </g>

        {/* the two incoming strokes */}
        <g stroke={ink} strokeWidth="3.5" strokeLinecap="butt">
          <line data-k="a" x1="186" y1="214" x2="152" y2="410" opacity={f.aO} transform={f.aT} suppressHydrationWarning />
          <line data-k="b" x1="307" y1="186" x2="301" y2="392" opacity={f.bO} transform={f.bT} suppressHydrationWarning />
        </g>

        {/* the J */}
        <g clipPath={`url(#${ID}jRegion)`}>
          <g clipPath={`url(#${ID}jWipe)`}>
            <use href={`#${ID}dark`} fill={ink} />
          </g>
        </g>

        {/* the N */}
        <g clipPath={`url(#${ID}nRegion)`}>
          <g clipPath={`url(#${ID}nWipe)`}>
            <use href={`#${ID}dark`} fill={ink} />
          </g>
        </g>

        {/* alignment ticks that meet at the junction, then vanish */}
        <g data-k="tick" opacity={f.tickO} stroke={GREEN} strokeWidth="2" suppressHydrationWarning>
          <line data-k="tickH" x1={f.tickX} y1="266" x2="196" y2="266" suppressHydrationWarning />
          <line data-k="tickV" x1="196" y1={f.tickY} x2="196" y2="266" suppressHydrationWarning />
        </g>
      </g>
    </svg>
  );
}

/** Four corner registration marks (from the source design); fades in, then out as the lockup lands.
 *  One wrapper carries the opacity (`data-k="marks"`) so the driver writes a single value per frame. */
export function RegistrationMarks({ T = 0 }: { T?: number }) {
  const corners = [
    "left-5 top-5 sm:left-8 sm:top-8",
    "right-5 top-5 sm:right-8 sm:top-8",
    "bottom-5 left-5 sm:bottom-8 sm:left-8",
    "bottom-5 right-5 sm:bottom-8 sm:right-8",
  ];
  return (
    <div data-k="marks" className="absolute inset-0" style={{ opacity: logoFrame(T).marks }} suppressHydrationWarning>
      {corners.map((pos) => (
        <svg key={pos} viewBox="-26 -26 52 52" className={`absolute h-9 w-9 sm:h-[52px] sm:w-[52px] ${pos}`} aria-hidden="true">
          <g stroke="#C9C6BE" strokeWidth="1.5" fill="none">
            <line x1="-26" y1="0" x2="26" y2="0" />
            <line x1="0" y1="-26" x2="0" y2="26" />
            <circle cx="0" cy="0" r="9" />
          </g>
        </svg>
      ))}
    </div>
  );
}
