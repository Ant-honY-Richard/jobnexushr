# 09 — Performance pass (main thread, JS, loader, icons)

Date: 2026-11-17 · Branch `redesign-seo-2026-11` (not committed) · Follows the QA report (`08-qa-report.md` §6, finding 2).

Goal: cut main-thread work without changing how the site looks, and close four small accessibility items.

## 1. Results

All numbers come from local lab runs on the owner's PC. They are not field data. The setup was Lighthouse 12.6.1 with the default mobile preset (simulated slow 4G, 4× CPU) and headless Chromium 1187, run against `next start` on :3500 from `NEXT_DIST_DIR=.next-verify-p`. Each URL was run 3 times in a fresh profile, so the intro loader plays on every run, and the table shows the **median**.

| URL | | Perf | LCP | TBT | CLS | FCP | Lighthouse benchmarkIndex (median) |
|---|---|---|---|---|---|---|---|
| `/` | before | 55 | 4.78 s | 1,756 ms | 0.004 | 2.56 s | 928 |
| | **after** | **75** | **3.77 s** | **516 ms** | 0.000 | 1.67 s | 1,412 |
| `/staffing/contract-staffing` | before | 45 | 5.40 s | 2,315 ms | 0.000 | 2.61 s | 801 |
| | **after** | **77** | **4.04 s** | **288 ms** | 0.000 | 1.99 s | 1,458 |
| `/insights/questions-to-ask-staffing-agency` | before | 66 | 3.81 s | 786 ms | 0.000 | 1.79 s | 935 |
| | **after** | **74** | **3.37 s** | **579 ms** | 0.000 | 2.02 s | 1,105 |

**The machine was noisy.** Single runs went from 197 to 4,620 ms TBT, and benchmarkIndex ranged from 62 to 1,670 because other processes, including the owner's `next dev` on :3000, were competing for the CPU. The "after" runs happened to get a less busy machine (higher benchmarkIndex), which flatters them a little. Comparing only runs with a similar benchmarkIndex still shows a clear gain:

| URL | before run (bench → TBT / Perf) | after run (bench → TBT / Perf) |
|---|---|---|
| `/` | 928 → 1,691 ms / 55 | 758 → 516 ms / 75 (slower machine, still 3× less TBT) |
| `/staffing/contract-staffing` | 801 → 944 ms / 60 | 1,031 → 851 ms / 67 |
| article | 954 → 653 ms / 73 | 1,012 → 316 ms / 83 |

An intermediate build (the loader, motion and icon changes only, without the RSC-payload fixes in §2.6) gave medians of 67 / 4.09 s / 771 ms on `/`, 65 / 4.20 s / 792 ms on the service page and 80 / 3.42 s / 365 ms on the article.

The real check is field data: PageSpeed Insights or CrUX on the deployed site.

### First-load JS and HTML per route

These figures were measured from the `<script src>` tags each page loads (Next 16/Turbopack prints no sizes). The **modern** columns leave out the 110 KB `noModule` polyfill chunk, which current browsers never download. QA's 257–265 KB figures included it.

| Route | Scripts before → after | JS gzip, all (QA method) | **JS gzip, modern** | JS raw, modern | HTML raw | HTML gzip |
|---|---|---|---|---|---|---|
| `/` | 12 → 10 | 265 → 213 KB | **227 → 174 KB (−23%)** | 747 → 585 KB | 272 → 287 KB | 49 → 51 KB |
| `/staffing/contract-staffing` | 12 → 10 | 265 → 213 KB | 227 → 174 KB | 747 → 585 KB | 278 → 296 KB | 49 → 53 KB |
| article | 12 → 10 | 265 → 213 KB | 227 → 174 KB | 747 → 585 KB | 187 → 204 KB | 38 → 42 KB |
| `/contact` | 12 → 10 | 263 → 216 KB | 225 → 177 KB | 742 → 597 KB | 161 → 178 KB | 31 → 32 KB |
| `/jobs` | 12 → 10 | 263 → 211 KB | 225 → 172 KB | 743 → 581 KB | **492 → 346 KB (−30%)** | 48 → 48 KB |
| `/about` | 12 → 9 | 261 → 208 KB | 222 → 169 KB | 735 → 573 KB | 142 → 158 KB | 27 → 30 KB |

HTML grows about 2–4 KB gzip on most pages. That is the price of moving the Navbar's service and industry panels out of the JS bundle (§2.5), plus the loader's inline driver script. It is far smaller than the 53 KB of JS removed.

### Visual regression check

Full-page screenshots at 375 and 1440 were taken before and after for `/`, `/staffing/contract-staffing` and the article, with the loader skipped, cookies declined and the icon loops frozen at one frame. A pixel diff (channel delta > 60) found:

- 0.002–0.004% differing pixels on `/`;
- 0.011–0.014% on the service page (anti-aliasing at the icon accents and the breadcrumb);
- 0% on the article;
- identical page heights everywhere.

Files are in `docs/seo/screens/`:

- `perf-before-{home,contract-staffing,article}-{375,1440}.png`
- `perf-after-{home,contract-staffing,article}-{375,1440}.png`
- `perf-after-jobcard-*.png`, `perf-after-browsejobs-*.png`
- `perf-after-megapanel-1440.png`, `perf-after-menu-open-375.png`
- `perf-after-loader-lift-1440.png`

## 2. What changed and why

### 2.1 Intro loader: no React state per frame

`SiteLoader.tsx`, `SiteLoaderOverlay.tsx`, `LogoAnimation.tsx`, new `intro-driver.ts`, `lib/loader-state.ts`, `globals.css`

- **Before:** `SiteLoaderOverlay` called `setT` on every animation frame for about 1 s, re-rendering the whole logo SVG each frame, and it only started after hydration.
- **The math is now data.** `logoFrame(T)` is a pure, self-contained function that returns every animated value (transforms, clip polygons, opacities, tick ends, mark opacity). `LogoAnimation` renders the SVG once at T = 0 and tags the changing nodes with `data-k`.
- **One rAF loop writes attributes directly.** `introDriver` writes `logoFrame(T)` straight onto those nodes. It is serialised with `toString()` into an inline `<script>` that sits right after the overlay markup, so it starts during HTML parsing instead of waiting for hydration. It also skips frames where `p` has not changed.
- **The counter changes an attribute, not text.** The 000–100 counter is `data-v` plus `::after { content: attr(data-v) }`, so hydration never has to reconcile a moving text node. Moving nodes carry `suppressHydrationWarning`.
- **Overlay stays a client component, but with no state or effects.** This keeps its path data in the cached JS bundle rather than in every page's RSC payload. The inline script is also emitted from that client module, for the same reason.
- **Behaviour is unchanged.** It still plays once per session on the first hard load only, for 750 ms plus a 300 ms lift (waiting for `load`, capped at +250 ms). It never plays on navigation or reload, is skipped for reduced motion, and has the 2.4 s CSS fail-safe.
- **"Ready" signal.** `window.__jnLoaderReady` plus a `jn:loader-ready` event feed `useLoaderReady()`, which no component currently subscribes to.
- **Checked:** the attribute is on from about 300 to 1,070 ms, the counter reaches 100, and the browser's LCP entry is the hero `DIV` under the overlay, painted at about 360 ms, not the loader.
- **Size:** the J/N letterform path is now defined once and drawn twice with `<use>`.

### 2.2 Icon loops: only on screen, only when the tab is visible

New `ViewportObserver.tsx`, `globals.css`, `SiteLoader.tsx`

- **One shared IntersectionObserver** (64 px margin) sets `data-off` on `.jn-icon[data-icon]` while an icon is off screen. CSS then pauses it, and its children, with `animation-play-state: paused`.
- **Hidden tab:** `html[data-jn-hidden]` pauses every loop while the tab is hidden.
- **During load:** the head script sets `html[data-jn-wait]`, which holds the loops while the page loads and hydrates. Before this, every loop on the page restyled each frame during the most expensive second. The observer clears the attribute on its first report, and a 6 s timer clears it if React never runs. Without JavaScript the loops simply run, as before.
- **Re-scanned** after every client-side navigation. Icons that mount later (menus, panels) are never paused; they are on screen while they exist.
- **The loops themselves are unchanged** (owner decision R): same keyframes, same timing, and reduced motion still does not stop them.

### 2.3 `motion` removed from the client bundle (137 KB raw, about 45 KB gzip)

The `motion` chunk loaded on every route, for simple fades. Its uses were:

- **`MotionProvider`:** removed from `layout.tsx`. `motion`'s default is already `reducedMotion="never"`.
- **`Navbar` mega panel, mobile menu, menu items and accordion:** CSS keyframes (`.jn-panel`, `.jn-menu`, `.jn-menu-item` with the same 50 + 40·i ms stagger, and `.jn-accordion`, which animates `grid-template-rows` 0fr→1fr for height auto). The new `lib/use-presence.ts` keeps an element mounted for its exit animation, replacing `AnimatePresence`.
- **`CookieBanner`:** `.jn-banner`, a 16 px rise in (no fade, as before) and a fade plus 24 px drop out.
- **`WhatsAppButton`:** `.jn-pop`. The chooser panel is still only mounted while open.
- **`BrandVisual`:** now a server component with CSS entrances (`.jn-bv-*`):
  - The strokes use `pathLength=1` with a dash offset, as `motion` did.
  - Non-priority visuals carry `data-reveal`, and the observer marks them in view with the same 30% bottom margin.
  - Priority (hero) visuals play from first paint, and their picture is still never faded.
  - The unused `play` prop is gone.
  - The clip-path id is now deterministic (no `useId`).

`SectionHeader`, `SignatureLine`, `RevealText` and `Button` still import `motion` but nothing imports them, so they are not bundled.

### 2.4 Custom cursor only where it shows

New `CursorGate.tsx`. `CustomCursor` is loaded with `next/dynamic` only when `(min-width:1024px) and (hover:hover) and (pointer:fine)` matches. Before, phones downloaded it and ran its requestAnimationFrame loop forever, writing transforms to hidden elements.

### 2.5 Navbar split: static content rendered on the server

The old `Navbar.tsx` was split into:

- `Navbar.tsx`, a server wrapper;
- `NavbarClient.tsx`, which keeps all behaviour;
- `NavPanels.tsx`, server-rendered panels.

The Services and Industries mega panels and the mobile group lists are passed in as props. The service and industry data and the 35-icon `JNIcon` set no longer ship in the shared bundle. Link clicks inside panels close them by event delegation, so the panel links no longer need `onClick` handlers.

`Logo.tsx` is now a `"use client"` component with no hooks. Its path data then ships once in the cached JS instead of two or three times in every page's RSC payload; the footer draws the logo twice. That alone saved about 4 KB gzip of HTML per page.

### 2.6 `/jobs` HTML: 492 → 346 KB

**Cause.** The page repeats `JobCard` 37 times, and every server-rendered element is sent twice: as HTML and again as RSC payload JSON. Long Tailwind class strings and three or four inline `<svg>` icons per card made up most of that. The data itself was small: the summaries are already truncated and the JSON-LD is about 7 KB.

**Fix** (`JobCard.tsx`, `BrowseJobs.tsx`, `globals.css`):

- The same utilities moved into short component classes (`.jc-*`, `.jb-chip`) with `@apply`.
- The facts-row and "Apply" icons became CSS mask icons (`.jc-i`) drawn with the same 24-grid strokes.
- "10 openings" is now one text node.

Visible output and the JSON-LD are unchanged. Gzipped transfer was already well compressed and stays at 48 KB. The win is parse time and memory: 37% fewer HTML bytes and 25% fewer payload bytes.

### 2.7 LCP and images

- **Home hero.** `getImageProps({ priority: true })` produces `fetchpriority="high"` and eager loading. There are separate mobile (1024w source, `sizes="(min-width: 640px) 36rem, 100vw"`) and desktop (`48vw`) sources. No entrance animation hides it; `.jn-rise` is transform-only. No change was needed.
- **Inner-page heroes.** `BrandVisual priority` never fades the picture.
- **Where LCP time goes.** On text-LCP pages the LCP element is painted in the first frame, so the remaining LCP is render delay from main-thread work before that frame (see §4).

### 2.8 Accessibility items

- **Mobile menu focus trap** (`NavbarClient.tsx`): Tab and Shift+Tab cycle through the menu button and the menu's links and buttons. Esc closes the menu and returns focus to "Open menu". Verified: Tab wraps after 17 stops, and Shift+Tab from the button goes to the last menu item.
- **44 px touch targets:**
  - The `/contact` prompt chips are now a 44 px button around the unchanged pill. The toolbar's vertical padding moved into the buttons, so a single row stays the same height.
  - Article breadcrumb links: `min-h-11` with `-my-[9.75px]`, so the line box stays exactly as before (0 px page diff).
  - `Breadcrumbs` (service and job pages): `min-h-11 -my-1.5`.
- **Phone validation** (`lib/phone.ts`): one rule for both forms, allowing digits, spaces, a leading "+" and "-", with 10–15 digits.
  - `ContactForm` uses it as the native `pattern` (plus `title`) on the optional field, so an empty field is still allowed.
  - `QuickEnquiryForm` uses the same rule. It previously allowed 7–20 characters with no digit count.
  - Verified: "98450 12345" and "+91 98450-12345" pass; "12345", "98450x12345" and 16 digits fail.

### 2.9 Checks

- `npx tsc --noEmit` and `npx eslint .` are clean.
- `NEXT_DIST_DIR=.next-verify-p npx next build` succeeds.
- Playwright checks against the production build, with every external request and every POST blocked:
  - **Loader:** plays on a fresh session; does not play on reload, on internal navigation or with reduced motion.
  - **Icons:** off-screen icons paused, on-screen icons running, re-scanned after navigation.
  - **Menus:** mega panel opens on hover and closes on link click; mobile menu, accordion, focus trap and Esc all work.
  - **Cookie banner:** "Reject" leaves `window.dataLayer` undefined.
  - **WhatsApp chooser:** opens, and closes on Esc.
  - **Cursor:** absent on mobile, appears on desktop mouse move.
  - **Console:** no errors.

## 3. Tried and reverted

- **Loader overlay as a server component.** Its SVG paths and the driver script were then sent a third time in each page's RSC payload, adding about 10 KB gzip of HTML per page. Reverted to a stateless client component.
- **Logo as a server prop in `NavbarClient`.** Same problem: a third copy of the logo paths in the payload. Made `Logo` a client component instead.
- **QA's `--force-prefers-reduced-motion` idea.** Not applicable, because the owner keeps the motion.

## 4. Remaining opportunities (expected effect)

1. **First style and layout pass is slow.** In an unthrottled trace of the article, the initial `Layout` takes 375 ms for 763 objects, and the document's first task is about 1 s under 4× throttling. That task is now most of the remaining LCP render delay. Suspects to bisect: first use of seven font faces (IBM Plex Sans 4 weights and Mono 3 weights, each preloaded), the `clamp()` editorial headings, `backdrop-blur` on the header, and the large `:is([data-icon=…])` selectors. Expected: 0.5–1 s off simulated LCP if one cause dominates. A cheap first test is to subset or drop a Plex weight.
2. **The React/Next runtime (about 145 KB gzip) is now most of the JS.** Remaining app chunks: the layout client components, the `process` shim chunk (25 KB raw, about 440 ms observed evaluation on one run, worth finding which import pulls it in) and the page chunks. Expected: 5–15 KB gzip.
3. **`/jobs` pagination or "load more".** Thirty-seven cards are all in the first HTML. Rendering the first 12 and linking the rest would roughly halve the HTML and DOM. This is an SEO and content decision, because hub pages already link every job.
4. **Logo vector in the footer HTML twice** (mobile and desktop copies). One `<symbol>` with `<use>` would save about 4 KB raw per page.
5. **Field data.** Once deployed, check PageSpeed Insights or CrUX. Lab TBT on this PC swings 3–10× between runs.
