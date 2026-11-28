# Job Nexus HR — Website Spec & Change Log

> **Read this file first** when asked to change anything. It maps every page, component,
> token and behaviour, so you don't need to open every source file.
> **After every change:** add a row to the [Change Log](#7-change-log), update the relevant
> section, and add/adjust the matching row in [`PRICING.md`](PRICING.md).

Last updated: 2026-11-17 (full redesign + SEO programme — see §7 #176–195 and `docs/seo/`)

---

## 1. Overview

Marketing + lead-capture site for **Job Nexus HR** (recruitment & staffing, India).
Tagline: *"Better Talent. Brighter Futures."* (written `Better Talent · Brighter Futures` in mono
labels; replaced *"The same people, every time."* on 2026-09-29 — continuity is still the core promise
in the body copy). Editorial, monochrome-plus-green look; mono labels, large tight headlines, thin
rules, animated reveals, custom JN line icons and hero-style chamfer-framed visuals.

| | |
|---|---|
| Framework | Next.js 16.2.6 (App Router, Turbopack), React 19.2, TypeScript 5.9 |
| Styling | Tailwind CSS 4.1 (`@theme inline` in `globals.css`) + a few custom classes |
| Animation | `motion` 13 (`motion/react`) |
| Database | PostgreSQL via Drizzle ORM (`drizzle-orm`, `pg`) — contact + jobs only |
| SEO files | `robots.ts`, `sitemap.ts` (lastmod), `llms.txt` + `llms-full.txt`, `manifest.ts`, `/.well-known/security.txt`; plan and status in `docs/seo/11` |
| Fonts | IBM Plex Sans (text + headlines) + IBM Plex Sans Condensed (labels, figures, hiring board), self-hosted via `next/font` in `layout.tsx`. Plex Mono removed 2026-11-20 |
| Package manager | pnpm (lockfile present) — `npm`/`npx` also work |

### Commands
```bash
pnpm dev          # dev server
pnpm build        # production build (works WITHOUT a database now)
pnpm start        # serve the build
pnpm lint         # eslint (currently 0 errors, 0 warnings)
pnpm typecheck    # tsc --noEmit (currently clean)
npx drizzle-kit push        # create tables from src/db/schema.ts
npx tsx scripts/seed.ts     # insert 4 sample jobs (needs DATABASE_URL)
```

### Environment variables (see `.env.example`)
| Var | Needed for | Notes |
|---|---|---|
| `DATABASE_URL` | `/contact` (save alongside email), `/api/health`, seed | Not needed to build or to view pages. Jobs now come from Valiro, not the DB |
| `NEXT_PUBLIC_SITE_URL` | canonical/OG URLs, `sitemap.xml`, `robots.txt`, JSON-LD | Defaults to `https://www.jobnexushr.com` (was the placeholder `jobnexus.example` until #130) |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 tag | Defaults to `GTM-WWJ87LXS` (GA4 property "Job Nexus HR Website", stream 16333979074, owner anthonyrichard@jobnexushr.com). Set to empty to turn analytics off |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Optional Search Console meta-tag token | Not needed — Search Console is verified by the file `public/google57be15b428bba9bc.html` (**never delete it**) |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | Emailing form submissions to anthonyrichard@jobnexushr.com | Public by design; lock the domain in EmailJS. Without them forms only save to the DB. See `EMAILJS-SETUP.md` |

> `drizzle.config.json` has a hard-coded local DB URL (`postgres:postgres@127.0.0.1/app_db`) — for
> dev only. Change it (or make it env-driven) before pushing schema to a real database.

---

## 2. Routes

| Route | File | Type | Notes |
|---|---|---|---|
| `/` | `src/app/page.tsx` | ISR 30 min | 12 home sections, all server-rendered (see §4.2); the hiring board reads the live job feed. Primary keyword "pan-India staffing / staffing company in India" |
| `/about` | `src/app/about/page.tsx` | static | 4-step story timeline + 4 principles |
| `/staffing` | `src/app/staffing/page.tsx` | static | Services hub, primary keyword "manpower consultancy in Bangalore"; copy in `content/services/staffing-hub.tsx` |
| `/staffing/contract-staffing`, `/staffing/volume-staffing`, `/staffing/permanent-recruitment`, `/staffing/compliance` | `src/app/staffing/<slug>/page.tsx` | static | Deep service pages: `<DeepPage content={…}/>` with copy in `src/content/services/<slug>.tsx` (§4.3). Contract staffing also covers temporary + seasonal staffing |
| `/staffing/[slug]` | `src/app/staffing/[slug]/page.tsx` | — | Only retired slugs: `bgv` → **308** `/staffing` (BGV is now a step inside hiring, owner 2026-11-17); anything else 404 |
| `/industries` | `src/app/industries/page.tsx` | static | Hub: the 3 industry pages + "other sectors we recruit for" list, FAQs, enquiry |
| `/industries/warehousing-logistics`, `/industries/ecommerce-quick-commerce`, `/industries/retail` | `src/app/industries/<slug>/page.tsx` | ISR 30 min | Deep industry pages (copy in `src/content/industries/`), each with up to 4 live openings from Valiro matched by `lib/industries.ts`; block hidden when none |
| `/workforce-management` | `src/app/workforce-management/page.tsx` | static | Deep page, "manpower outsourcing", carries the retention positioning |
| `/payroll` | `src/app/payroll/page.tsx` | static | Deep page: managed payroll + third-party payroll section (`#third-party-payroll`) + monthly cycle |
| `/employers` | `src/app/employers/page.tsx` | static | "How to hire through us", no head keyword |
| `/insights`, `/insights/[slug]` | `src/app/insights/…` | static | Article hub + 6 launch articles (data in `lib/insights.ts`, bodies in `components/insights/articles/`); each ends with QuickEnquiry |
| `/jobs/[slug]`, `/jobs/in/[city]`, `/jobs/role/[role]`, `/jobs/role/[role]/[city]` | `src/app/jobs/…` | ISR 30 min (via `generateStaticParams`) | Live Valiro job pages + SEO landing pages. Role+city hubs need ≥ 2 listings, else 404 |
| `/jobs/search` | `src/app/jobs/search/page.tsx` | dynamic, noindex | `/jobs?q=…` etc. are rewritten here (`next.config.ts`) so plain `/jobs` stays cached |
| `/llms.txt` | `src/app/llms.txt/route.ts` | ISR 30 min | AI-assistant summary + current openings |
| `/register` | `src/app/register/page.tsx` | static | Candidate registration (30s form via EmailJS, no-fee promise, WhatsApp alternative) |
| `/candidates` | `src/app/candidates/page.tsx` | static | Job-search form (GET → `/jobs`, filters from `lib/job-filters.ts`) + "After you apply" + 6 candidate services |
| `/jobs` | `src/app/jobs/page.tsx` | ISR 30 min | Live Valiro listing; filtered requests go to `/jobs/search` |
| `/contact` | `src/app/contact/page.tsx` | dynamic | Custom hero (no PageHero): sticky left column (contact cards + office photo card), form card (server action), "What happens next" progress track |
| `/privacy`, `/terms`, `/cookies` | `src/app/{privacy,terms,cookies}/page.tsx` | static | Full legal pages (DPDP-style privacy notice with Grievance Officer, terms under Indian law, cookie table) through `LegalPage`; owner facts come from `LEGAL` in `lib/site.ts` |
| `/api/health` | `src/app/api/health/route.ts` | dynamic | `{ok:true}` / 500 if DB unreachable |
| `/robots.txt`, `/sitemap.xml` | `src/app/robots.ts`, `sitemap.ts` | generated | Uses `SITE_URL`; robots explicitly allows AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…) |
| `/google57be15b428bba9bc.html` | `public/` | static | Google Search Console ownership file — do not remove |
| `/83e5ba4f9017c85bf254ea3da93277da.txt` | `public/` | static | IndexNow key file — keep; used by `scripts/indexnow.mjs` |
| 404 | `src/app/not-found.tsx` | — | Custom; one `noindex`, no canonical (`NOT_FOUND_META` in `lib/seo.ts`) |

**Sitemap:** services, industry pages and insights are generated from `lib/services.ts`, `lib/industries.ts`
and `lib/insights.ts` — add the data entry and the URL appears. Other static pages: `ROUTES` in `src/app/sitemap.ts`.

**SEO docs:** research, plan, roadmap and QA live in `docs/seo/` (01 audit → 08 QA). Read `05-master-plan.md`
before changing page targeting; it records the owner decisions and one-keyword-per-page map.

---

## 3. Design tokens & global CSS (`src/app/globals.css`)

| Token | Value | Tailwind |
|---|---|---|
| Green (brand) | `#0E956A` | `text-green`, `bg-green`, `border-green` |
| Ink (green-black, 2026-11-20; was `#15160E`) | `#10221C` | `text-ink`, `bg-ink` |
| Dark green | `#0A6E4F` | `text-dark-green` |
| Forest (header CTA) | `#042E27` | `bg-forest`, `border-forest` |
| Off-white (page bg) | `#FAF9F7` | `bg-off-white`, `text-off-white` |
| Muted text | `#5B5D54` | `text-muted` |
| Rules | `rgba(16,34,28,.12)` / `.24` | `border-rule`, `border-rule-strong` |
| Signal amber (hiring board "live" mark only) | `#E9A23B` | inline |

**Layout convention:** every section is `mx-auto px-6 lg:px-10` with `style={{maxWidth:"1480px"}}`;
vertical padding **`py-14 lg:py-24`** (tightened 2026-11-05 from `py-24 lg:py-40`); heading → content gap
`mt-10 lg:mt-14`; side paragraphs next to a heading `lg:pt-16`. Don't reintroduce the old large values.

**Custom classes:** `.editorial` (headline style: Plex Sans 500, −0.032em, line-height 1.02, balanced wrap),
`.font-label` (labels and figures: Plex Sans Condensed 500, tabular numbers, **sentence case, never uppercase or
tracked**; `.font-mono` is a legacy alias), `.field-input` (underline form field; 16px font on
<768px to stop iOS zoom), `.link-underline`, `.btn-arrow`, `.no-scrollbar`, `.marquee-track`,
`.workforce-strip`, `.orbit-rotate`, `.cursor-dot/.cursor-ring` (hidden on touch and <1024px).

**Animated icons (2026-11-07):** keyframes `jn-draw / jn-swing / jn-glint / jn-search / jn-drop / jn-pulse / jn-twinkle / jn-spin / jn-ride / jn-breathe / jn-heartbeat / jn-bob / jn-scan / jn-ring / jn-speed / jn-stretch`, selected per icon via `[data-icon="…"]`. New icons: add `pathLength={1}` to the accent and pick a loop.

**Brand icon/visual classes (2026-09-29):** `.jn-icon .jn-accent` / `.jn-accent-fill` (green accent
inside every custom icon), `.jn-icon-on-green` (accent turns off-white on a solid green shape),
`.jn-badge` / `.jn-badge-shape` (chamfer icon tile; turns green on `.group:hover` or `data-active`,
dark variant via `data-tone="dark"`).

**Brand chamfer:** top-left + bottom-right corners cut — `CHAMFER` in `icons/JNIcon.tsx`
(`polygon(24% 0,100% 0,100% 76%,76% 100%,0 100%,0 24%)`). Reuse it for any green accent shape.

**Global:** `html { overflow-x: clip }` (guards against horizontal scroll), `:focus-visible` green outline,
`.skip-link`, `.prose-jn` (legal long-form).

**Accessibility rules (2026-11-06):** small text in green must be `text-dark-green` (or `font-mono text-green`,
which the CSS maps to dark green on light surfaces); `#0E956A` is for headlines/large text on light backgrounds
and anything on dark. Reduced motion is honoured: loops stop in CSS and motion entrances are skipped by
`MotionProvider`. Don't put a `data-cursor-label` on something that isn't a link or button.

**Design refresh rules (2026-11-20, #210):** no "/ " slash eyebrows, no mono uppercase labels, no one-phrase green
accent inside headlines (headlines are one colour), no "→" appended to link or button text, no middle-dot meta strings
in new work. Eyebrows (`Eyebrow` in `sections/Shell.tsx`) only where they add information; the home page has none.
Numbered markers only for real sequences (How it works). One dark section per page where possible.

**Button patterns (copy these, don't invent new ones):**
- Primary: `bg-ink text-off-white border border-ink hover:bg-green hover:text-ink hover:border-green px-6 py-4 text-[15px] font-medium`
- Ghost: `border border-ink/15 hover:border-green hover:text-green`
- On dark: `border border-off-white/30 hover:bg-green hover:border-green hover:text-ink`
- Arrows: none on new buttons and links (2026-11-20).

---

## 4. Components

### 4.1 Shared (`src/components/`)
| File | Purpose / key facts |
|---|---|
| `Logo.tsx` | **Inline SVG** from `src/lib/jn-logo-vector.ts` (ribbon `#0E956A`, white Geist SemiBold banner text, JN ink or off-white with `color="light"`). Size via the parent's height: `<div className="h-14"><Logo/></div>`. Regenerate the vector with the scratch script described in change #71 if the artwork changes |
| `Navbar.tsx` | Floating rounded bar (fixed, inset 12–16px). Logo `h-11/12` + "Job Nexus HR" wordmark (hidden 1280–1535px). **Full nav from `xl` (≥1280px)**: Home · About · Services · Industries · Employers · Candidates, phone link + CTA, with a **Services mega panel** (photo + intro card, six services in two columns from `lib/services.ts`, partner card → /contact; photo on ≥1536px); below `xl` a burger opens a full-screen menu with an expandable Services list and Jobs. CTA "Tell us what you need" from `md`. Esc/outside click/navigation close menus |
| `Footer.tsx` | Dark green footer (2026-11-09 redesign): brand block + CTA, Quick links, Our services, Get in touch (from `CONTACT`), faded office photo on desktop, brand bar with legal links, copyright row. Year is computed at build time |
| `SiteLoader.tsx` | **Logo loading animation** (replaces the old `LoadingScreen` + `PageTransition`). Plays on every hard page load (**1.8 s**) and whenever an internal link is clicked (**1.1 s**), then lifts away (**0.4 s**). Finishes only when the animation has fully played AND the page is ready (window `load` on first load / new route rendered on navigation), capped at +2.5 s. Timing constants are at the top of the file |
| `LogoAnimation.tsx` | The animation itself: pure function of authored time `T` (0 → `LOGO_ANIM_END` 5.25 s), ported from the supplied "Job Nexus HR Logo Animation" project. Scenes: Paths → JForms → NLocks → Ribbon → Wordmark → Lockup. Also exports `RegistrationMarks` (corner crosses) |
| `CustomCursor.tsx` | Desktop mouse-only dot/ring; hidden on touch (`hover:none`/`pointer:coarse`) and <1024px; appears on first mouse move |
| `PageHero.tsx` | Inner-page hero (`index`, `label`, `title`, `description`, optional `visual={{asset, icon, label}}`). With `visual`, desktop becomes 7/12 text + 4/12 framed `BrandVisual` on the right (4:5); phones show it under the text (4:3). Used on every inner page; `crumbs` renders a breadcrumb trail instead of the label (service + job detail pages). Its entrance waits for the loader to lift (`useLoaderReady`) |
| `icons/JNIcon.tsx` | **Custom Job Nexus HR icon set** (35 icons, 32×32 grid, 1.5 stroke, one green accent each): services (`recruit volume payroll compliance verify workforce`), brand (`continuity nexus talent growth`), process (`requirement understand match deploy attendance support`), audiences (`employer candidate message mail story check cross`), industries (`tech bfsi healthcare pharma manufacturing retail ecommerce logistics hospitality telecom construction bpo`). Exports `JNIcon`, `IconBadge` (icon in the chamfer tile; `size sm/md/lg`, `tone light/dark`, `active`), `CHAMFER`, `IconName`. Drawing rules are in the file header — follow them for new icons |
| `visual/BrandVisual.tsx` | The hero's visual language, reusable: photo in a rounded-chamfer SVG mask + green chamfer shape behind + thin green outline strokes that draw in. Props: `asset` (slot in `src/lib/visuals.ts`), `icon` (fallback art), `label`, `aspect`, `tone`, `shape left/right`, `frame chamfer/full` (`full` = whole image, rounded, for posters with text), `play` (override in-view trigger). Without a photo it renders `BrandArt` (tinted dot-grid field, rotating orbit rings, the icon on a chamfer tile, tagline label) — also exported and used by `Team` |
| `ServiceFinder.tsx` | "Start from your situation" list: plain-language need → service (from `lib/services.ts`); whole row links. Optional `exclude` slug |
| `jobs/JobCard.tsx`, `jobs/BrowseJobs.tsx`, `jobs/JobHub.tsx` | Valiro job card (Apply on Valiro), browse-by city/role links, landing-page layout |
| `SuggestInput.tsx` | Text field with type-ahead suggestions (ARIA combobox); used for /jobs title + location |
| `FilterSelect.tsx` | Styled dropdown for search toolbars (ARIA listbox + hidden input); used on /jobs |
| `LegalPage.tsx` | Long-form layout for legal pages: "Last updated" date, contents list, numbered sections (01, 02…), `.prose-jn`, note callout, sibling links |
| `CookieBanner.tsx` | Cookie consent card (Accept / Reject equal), shown until a choice; re-opened by `openConsent()` |
| `CookieSettingsButton.tsx` | "Cookie settings" button (footer, Cookie Policy) that re-opens the banner |
| `ConsentCheckbox.tsx` | Required unticked consent box for forms + `consentRecord()` (timestamp + policy version sent with the submission) |
| `MotionProvider.tsx` | `<MotionConfig reducedMotion="user">` around the app (in `layout.tsx`) |
| `SectionHeader.tsx` | Reveal-on-scroll section title (`index`, `label`, `title`, `description`) |
| `CTASection.tsx` | Closing CTA (`title`, `subtitle`, `primaryHref/Label`, optional secondary, `tone` dark/light — use light when the section before it is dark) |
| `SignatureLine.tsx` | Animated thin green line |
| `RevealText.tsx`, `Button.tsx` | Helpers — **currently unused** by any page (kept for reuse) |
| `ContactForm.tsx` | Client form → server action; progress bar, inquiry choice cards (radios), floating-label icon fields, type-aware prompt chips, success/error states |
| `JobApplicationForm.tsx` | Client form → server action; success/error states |

### 4.2 Home sections (`src/components/home/`), in page order (redesigned 2026-11-17, refreshed 2026-11-20)
`Hero` → `FactsStrip` (head office Bengaluru · hiring across India · CIN · no fee) → `Services` (ruled index of the 6
services → service pages) → `HiringBoard` (the page's one dark section: open roles by city from the live job feed,
openings per city, top 3 roles, rows link to `/jobs/in/<city>`; renders nothing if the feed is empty) → `Industries`
(3 photo cards using the menu's people photos + one line to /industries) → `HowItWorks` (5 steps, `StepsTrack`) →
`WhyPeopleStay` (light tint timeline of 5 process checkpoints — the retention positioning, no percentages) → `TwoDoors` (employers → /employers; job seekers → /jobs + /register, no-fee
line) → `Clients` (Pronto, Elastic Run — open item E) → `LatestInsights` (3 newest articles) → `HomeFaq` (6 Qs,
FAQPage schema) → `QuickEnquiry`. All are server components; metadata is set in `app/page.tsx`.

**Hero:** server component. H1 "Staffing across India, built so people stay." (pan-India from 2026-11-20; Bengaluru is
the head office in the sub-copy), no eyebrow pill, "Tell us what you
need" → /contact, phone link, quiet "Browse open roles" + no-fee line. The team photo uses the original layout (full-bleed left column on desktop; first and edge to edge on
phones, with the green corner triangle — restored 2026-11-18, #205). Text is in the server HTML; the entrance is a transform-only `.jn-rise`.

**Removed 2026-11-17:** Audience, TheIdea, Comparison, Marquee, Payroll mock, Proof, CTA, Process, Team,
WorkforceLifecycle, the industry ticker and SystemFlow (files deleted; recover from git history if needed).

### 4.3 Deep pages: content model + section kit (2026-11-17)
Service and industry pages are data: a `DeepPageContent` object (`src/lib/page-content.ts`) in
`src/content/services/*.tsx` or `src/content/industries/*.tsx`, rendered by `<DeepPage>`. Fields: `meta`, `h1`,
`intro`, `visual`, `problem`, `included`, `variants?`, `steps` (`rail` | `ladder`), `suits` (links to industry pages),
`inWriting` + `clientKeeps?`, `faqs` (give `text` when the answer is JSX, for the FAQ schema), `related`, `articles`,
`enquiryService`. A page may pass its own `steps`/`children` to `DeepPage` for a distinct layout (volume = phases,
compliance = ledger, payroll = monthly cycle, workforce = rhythm board).

Section kit (`src/components/sections/`, server components except the form; each takes `tone` light/tint/dark + `id`):
`Shell`/`Eyebrow`/`SectionTitle`/`Lead`, `FactsStrip`, `ProblemBlock`, `IncludedGrid`, `VariantCards`, `StepsTrack`,
`SuitsList`, `InWriting`, `FaqList` (native `<details>`, answers always in the HTML, optional FAQPage schema),
`RelatedLinks`, `QuickEnquiry` (short employer form: name, company, phone, optional email/service/headcount/message,
consent; same delivery path as ContactForm via `lib/submit-enquiry.ts` + `app/actions/contact.ts`), `Breadcrumbs`.

**Copy rules for deep pages (owner, 2026-11-17):** no prices or fee ranges; never state or imply a contract labour
(CLRA) licence is held — "registrations and licence details are shared during onboarding"; replacement term is
"agreed in the contract before work starts"; no statistics, client names, timelines or guarantees; legal-adjacent
copy carries "general information, not legal advice". One head keyword per page — see `docs/seo/05-master-plan.md` §3.

**Loader (2026-11-17):** plays once per browser session on the first hard load only (~1 s), never on internal
navigation, skipped for reduced motion; decided by an inline script before first paint (`SiteLoader.tsx`, overlay in
`SiteLoaderOverlay.tsx`); CSS lifts it after 2.4 s if JS never runs. Supersedes the loader notes in §6 and open item J.

**Copy approach (updated 2026-11-06):** plain, confident English a business owner or a candidate understands
on first read. One idea per headline (2 short lines, green on the key words only), 1–3 line descriptions,
eyebrow → headline → copy → CTA. Fixed terms: "account manager", "Services", "open roles"; CTAs "Tell us what you
need" (employers), "Browse open roles" / "Find your next role" (candidates); sentence case for labels and buttons.
Avoid jargon ("engagement model", "deployment", "operating model", "named ownership", "SLA"). Pain → relief for
employers, belonging/hope for candidates, no invented statistics, client results or guarantees — see open item S.

---

## 5. Data & server actions

Tables (`src/db/schema.ts`): `jobs`, `contact_submissions`, `job_applications`.

- `src/db/index.ts` — **lazy** Drizzle/pg pool (created on first query; throws `DATABASE_URL is required` only then).
- **Contact action** (`contact/page.tsx`): trims + length-caps every field, requires name/email/message and a valid email, else throws (form shows error).
- **Jobs** (`lib/valiro.ts`): read-only from Valiro's public pages (no credentials); description HTML passes an allow-list sanitiser before `dangerouslySetInnerHTML`; expired/unknown jobs → 404; Valiro unreachable → empty state. Applying happens on Valiro. The `jobs`/`job_applications` tables and `JobApplicationForm.tsx` are kept unused until DB job posts are built.
- Submissions are **emailed via EmailJS** and also saved to the DB when it exists (`deliver()`).

---

## 6. Assets

| File | Use |
|---|---|
| `public/logo.svg`, `public/logo-light.svg` | **Vector logo** (2026-10-27), 996×1000 viewBox — use these for print/partners |
| `public/logo.png` | Transparent PNG rendered from the vector (996×1000) — used for the Open Graph image. Original source was the user-supplied Cloudinary PNG |
| `public/hero-desktop.webp` (890×712), `public/hero-mobile.webp` (1024×690) | Hero team photo, cut out (background keyed to transparent) from the two design mockups — **placeholder-quality, see open item P** |
| `public/logo-light.png` | Same, with "JN" off-white for dark backgrounds |
| `src/app/icon.png` (512), `apple-icon.png` (180), `favicon.ico` (16–64) | Favicon set from the user's green "JN" tile; the corner sparkle watermark was painted out. Next.js wires these automatically |

**Photo slots (2026-09-29):** `src/lib/visuals.ts` lists 22 slots (4 home, 5 team, 13 inner-page
heroes). **Inner pages filled 2026-11-05** with composed artwork (About, Staffing, Industries, Workforce,
Employers, Candidates, Payroll → `page-*-hero.webp`, `composed` flag — the frame is baked in, unlike
the plain-photo slots). **Filled (2026-09-30): the 4 home slots** (`public/visuals/audience-employers.webp`,
`idea-poster.webp`; renamed 2026-09-30 → `audience-hiring-team.webp`, `audience-candidate-lead.webp`, `cta-planning.webp`; 1536×1024, idea 1280×1600 shown whole). The other 18 are
`src: null` → each renders designed `BrandArt`. Per slot, `focus` (object-position) and `zoom` tune the
crop inside the frame.
The supplied photos have a thin green wave line baked in; it sits well with the frame's own outline
strokes, so keep that style for the remaining photos. To add a photo, save
`public/visuals/<key>.webp` and set its `src`. Sizes, priorities and a detailed AI/photographer prompt
for every slot: **[`ASSET-BRIEF.md`](ASSET-BRIEF.md)**. Icons need no files (drawn in code).

To swap the logo: replace `public/logo.png` and regenerate `logo-light.png` (recolour dark pixels → `#FAF9F7`),
update `width/height` in `Logo.tsx` if the aspect ratio changes.


### Loader internals (read before changing it)
> **Superseded 2026-11-17 (#189, #198).** The loader now plays once per session (~1 s), is decided by an inline
> script before first paint, and is animated by `intro-driver.ts` writing to the SVG directly (no React state per
> frame). `Navbar` is a server component wrapping `NavbarClient`; `motion` is no longer used by the shared layout and
> `MotionProvider` is gone. The notes below describe the older version and are kept for history.

- **Speed model:** the animation is authored at 5.25 s. `SiteLoader` doesn't cut it, it plays the whole timeline by scaling the clock (`T = progress × LOGO_ANIM_END`). Change `INTRO_MS` / `NAV_MS` / `EXIT_MS` / `READY_CAP_MS` in `SiteLoader.tsx` to speed up or slow down.
- **Click detection:** one capture-phase `click` listener on `document` starts the loader for same-origin `<a>` links to a *different pathname* (ignores modified clicks, new-tab links, downloads, `#hash` and `?query`-only changes). Browser back/forward and form GETs don't trigger the nav loader.
- **Sync with the page:** `src/lib/loader-state.ts` holds a shared `ready` flag (`useLoaderReady()`). It is `false` while the loader covers the page and flips to `true` when the loader starts lifting. `Hero` and `PageHero` wait for it so their entrance animations are actually seen. Other sections animate on scroll and are unaffected.
- **Look:** light `off-white` overlay with the real brand colours (ink J/N, green ribbon), green bottom progress line, corner registration marks; the first-load version also shows the "Est. Operations / Loading" labels and a 000–100 counter.
- **Reduced motion:** the loader plays even when the OS "reduce motion" flag is on (the old loader did too; it is short and has no parallax). Change in `SiteLoader.tsx` if you want it skipped.
- **Path data:** `src/lib/jn-logo-paths.ts` — since 2026-10-27 generated from the clean vector logo (`jn-logo-vector.ts`, see change #73), don't hand-edit. If the logo artwork changes, regenerate both files.

---

## 7. Change Log

Newest first. One row per change; keep entries short and name the files.

### 2026-11-20 — Design refresh + pan-India positioning (not committed)
Owner request: "more high standard, professional, clean, meaningful content" and "we provide pan-India service, not just
Bangalore". Bengaluru stays the registered head office.

| # | Change | Files |
|---|---|---|
| 210 | **Type and label system refreshed site-wide:** Plex Mono → Plex Sans Condensed (`.font-label`, sentence case); 126 mono-uppercase labels in 66 files converted by script; "/ " eyebrow slashes removed; one-phrase green accents in headlines unwrapped (headlines one colour); buttons 15px medium sentence case; ink retinted to green-black `#10221C`; `.editorial` line-height 1.02 + balanced wrap; `Eyebrow` quieter (14px, mb-3), `SectionTitle` no top margin | `globals.css`, `layout.tsx`, `Button.tsx`, `sections/Shell.tsx`, 66 `.tsx` files |
| 211 | **Home refreshed + pan-India:** H1 "Staffing across India, built so people stay."; title "Pan-India Staffing & Recruitment Company"; facts strip (head office / where we hire / registered / no fee); services as a ruled index; **new `HiringBoard`** (live openings by city from the job feed, the one dark section; home now ISR 30 min); industries as photo cards; Why people stay moved to a light surface; arrows and slash eyebrows removed; FAQ "Do you hire outside Bengaluru?" | `app/page.tsx`, `home/{Hero,Services,HiringBoard,Industries,HowItWorks,WhyPeopleStay,TwoDoors,Clients,LatestInsights,HomeFaq}.tsx`, `sections/FactsStrip.tsx` |
| 212 | **Pan-India repositioning, inner pages:** every service, hub and industry page retargeted from "… in Bangalore" to "… in India" (titles ≤ 60, H1s, descriptions, FAQs); `organizationSchema.areaServed` → Country India (address stays Bengaluru); industry `BengaluruBlock` → `ReachBlock` (`bengaluru` → `reach`, `#across-india`), Bengaluru place lists removed; insights cluster "Bengaluru" → "Peak planning"; Karnataka checklist framed as one state's rules; site-visit promises softened to "learns the site … can visit or walk through it with you on a call"; `CONTACT.serviceArea` "Bengaluru head office, serving all of India" (contact badge, footer); NavPanels "Staffing for the work India runs on."; llms.txt pan-India. Also: nav CTA and mobile-menu arrows removed; `ProblemBlock` drops 01/02 numbers (not a sequence) for a green rule | `lib/{seo,site,llms-static,insights,visuals}.ts`, `content/services/*`, `content/industries/*`, `app/industries/_components/*`, `app/{staffing,industries,about,candidates,contact,register,jobs,insights}/…`, `NavPanels.tsx`, `NavbarClient.tsx`, `Footer.tsx`, `RegisterForm.tsx`, `sections/ProblemBlock.tsx`, 5 insight articles |
| 213 | **Daily Valiro job check:** `scripts/check-new-jobs.mjs` reads Valiro with the site's own reader (`lib/valiro.ts`), compares with yesterday's snapshot (`scripts/.valiro-snapshot.json`, gitignored) and reports new / closed / changed posts, then checks every current listing has a 200 job page on the site (`--site` to point elsewhere, `--no-save` to report only). Desktop-app scheduled task `valiro-daily-job-check` runs it every day at 8 am and reports; it never edits, commits or deploys. Baseline 20 Nov 2026: 37 listings, 557 openings | `scripts/check-new-jobs.mjs`, `.gitignore` |
| 214 | **SEO / GEO / AEO pass (pan-India):** production-build audit of all 90 sitemap URLs (0 issues: titles, descriptions, canonicals, H1, OG, alt text, JSON-LD). Added: `<html lang="en-IN">` + hreflang `en-IN`/`x-default` in `pageMeta`; sitemap `lastmod` for static pages (`PAGES_UPDATED`, legal pages excluded); Organization schema gets the registered street address + postcode, CIN `identifier`, a customer-support contact point, Valiro in `sameAs` (`SOCIAL.valiro`) and pan-India `knowsAbout`; JobPosting education mapped only to Google's categories (`credentialCategory`); new `/llms-full.txt` (every page's FAQ text word for word + articles + openings by city; `HOME_FAQS` exported); `/llms.txt` steps now match the site's five; `robots.ts` names more AI agents; `manifest.ts`; `/.well-known/security.txt`; About page "Job Nexus HR at a glance" facts list + AboutPage and breadcrumb JSON-LD. Owner plan for Business Profile, citations, reviews, links and AI-visibility tracking in `docs/seo/11-pan-india-seo-geo-aeo.md` | `lib/{seo,site,llms-static}.ts`, `app/{layout,sitemap,robots,manifest}.ts(x)`, `app/llms-full.txt/route.ts`, `app/.well-known/security.txt/route.ts`, `app/about/page.tsx`, `home/HomeFaq.tsx`, `docs/seo/11-*.md` |
| 215 | **Home "Hiring, or looking for work?" photos replaced** (owner images 2026-11-20): employers card → team at a laptop (`door-employers-team.webp`, 600×688, 44 KB); job seekers card → woman in a grey blazer at her laptop (`door-candidate-laptop.webp`, 1400 wide, 49 KB). Alt text describes the photo only (stock, not staff). Old `audience-*-m.webp` files are now unused | `home/TwoDoors.tsx`, `public/visuals/door-*.webp` |
| 216 | **Home industry card photos replaced** (owner images 2026-11-20): warehouse team with forklift → Warehousing & Logistics, dark-store staff packing orders → E-commerce & Quick-commerce, store associate stocking shelves → Retail. Home-only `PHOTO` map (src, alt, focus) in `home/Industries.tsx`; the Industries menu keeps its people photos from `lib/industries.ts`. Files 64–117 KB | `home/Industries.tsx`, `public/visuals/home-industry-{warehouse,darkstore,retail}.webp` |
| 217 | **Fix: invisible FAQ minus + hover colours that never applied.** The open FAQ icon showed a green minus on a green circle because `.bg-ink/.bg-off-white/.text-green/.text-ink/.text-muted/.border-rule(-strong)` in `globals.css` were unlayered, so they beat every `hover:`/`group-hover:`/`group-open:`/`focus-visible:` colour on the same element (33 elements affected, e.g. service-row names, menu pills, primary buttons' hover text). Moved into `@layer utilities`; resting colours unchanged; open FAQ icon is now a white minus on green (`group-open:text-white`) | `globals.css`, `sections/FaqList.tsx` |
| 218 | **Industries menu left-card photo replaced** (owner image 2026-11-20): account lead with a tablet, site team in hi-vis and a warehouse with a forklift. The supplied cut-out has a transparent curved right edge; the opaque left 826×1024 is used (edge pixels flattened on white), focus `72% 24%` as the banner below 1536 px and `70% center` as the left panel above. `menu-industries-team.webp` is now unused | `NavPanels.tsx`, `public/visuals/menu-industries-lead.webp` |
| 219 | **Industries menu left card rebuilt like the Services card** (owner request: same cut-out shape): composed artwork `menu-industries-cutout.webp` (1280×800, 54 KB) = the owner's curved cut-out (left 250 px trimmed, curve ends at 57% width) on the Services artwork's mint field; it fills the card from 1536 px (`hidden 2xl:block object-cover object-right`) with the text on the mint side (`2xl:w-[43%]`). Below 1536 px the card is text only, as Services is. `menu-industries-lead.webp` and `menu-industries-team.webp` now unused | `NavPanels.tsx`, `public/visuals/menu-industries-cutout.webp` |
| 220 | **Paytm added to home client logos** (owner logo 2026-11-21): `public/clients/paytm.webp` (transparent, 640×201, 13 KB), shown after Pronto and Elastic Run with the same "direct client" caption; grey until hover on mouse devices like the others | `home/Clients.tsx`, `public/clients/paytm.webp` |
| 221 | **Search Console "Not found (404)" (alert 2026-11-26) checked and fixed for the new version.** Live site 2026-11-28: sitemap 101 URLs, 34 return 404 (26 closed job postings no longer on Valiro + 8 job hubs with no jobs left), so the live sitemap advertises dead pages. Cause found in the shared reader: Valiro answers HTTP 429 to bursts and a refused listing silently dropped out of that read, so routes disagreed about which jobs exist. Fix in `lib/valiro.ts`: `fetchText` retries 429/5xx with backoff (Retry-After honoured, max 4 tries); listing reads 3 at a time (was 6); `getJobBySlug` checks the single listing on Valiro before returning 404, so an open job never 404s because of a refused request. Verified on a cold production build: 0 dropped listings (was 9), sitemap 93 URLs all 200, the 34 live 404 URLs correctly 404 (all closed). The live site keeps reporting these until this branch is deployed | `lib/valiro.ts` |
| 222 | **Deployed to production 2026-11-28** (owner approved "push to main"): `main` fast-forwarded 9baca61 → 6b66e8b, Vercel production live within a minute. Verified on www.jobnexushr.com: sitemap 93 URLs all 200; the 34 previously dead URLs 404 (closed); `/staffing/bgv` 308; apex 308 → www; robots, llms.txt, llms-full.txt, manifest, security.txt 200; no noindex. **Search Console:** sitemap resubmitted (was last read Nov 25 with 101 URLs); Pages report had 27 × Not found (404), all closed jobs or empty hubs, so "Validate fix" deliberately not started (it would fail: those URLs should stay 404 and drop out on their own); 7 × Crawled – not indexed are mostly font files/favicon (harmless) plus one closed and one open job; indexing requested for /, /staffing, /staffing/contract-staffing, /industries/warehousing-logistics, /insights | — |

### 2026-11-17 — Redesign + SEO programme (branch `redesign-seo-2026-11`, not committed)
Source: research in `docs/seo/01–04`, plan `05`, calendar `06`, roadmap `07`, QA `08`. Owner decisions: keep green;
BGV folded into hiring; workers on our payroll with CLRA licence pending; replacement "agreed per contract"; no pricing.

| # | Change | Files |
|---|---|---|
| 176 | **Research + strategy docs**: live-site baseline audit, competitor gap analysis, keyword database (102 rows) + page map, SEO/local/AI-search standards, master plan, 90-day content calendar, 30/60/90 roadmap + monthly KPIs | `docs/seo/01…07` |
| 177 | **`pageMeta()`** gives every page its own title, description, canonical, Open Graph + Twitter tags and image (58 pages had inherited the home preview); `keywords` meta removed; new home title "Staffing Company in Bangalore \| Job Nexus HR" | `lib/seo.ts`, `layout.tsx`, all `page.tsx` |
| 178 | **404** returns a single `noindex`, no canonical, own title (`NOT_FOUND_META`) | `not-found.tsx`, `lib/seo.ts` |
| 179 | **Job pages cached**: root cause was no `generateStaticParams` (Next 16 made them dynamic, `private, no-store`); now ISR 30 min. Filtered `/jobs` rewritten to dynamic noindex `/jobs/search` so plain `/jobs` caches; sitemap gets an s-maxage header | `app/jobs/**`, `jobs/search/page.tsx`, `components/jobs/JobsListing.tsx`, `next.config.ts` |
| 180 | **Job hubs**: role↔city↔role+city cross-links (no orphans); role+city hubs need ≥ 2 listings else 404 (doorway guard); FAQPage boilerplate removed from hubs | `lib/valiro.ts`, hub pages, `JobHub.tsx`, `BrowseJobs.tsx` |
| 181 | **Job data**: 6 near-identical WFH HR Recruiter postings merged into one (old slugs 308); "Madurai, Chennai" fixed by PIN-code check; self-check script (14 cases) | `lib/valiro.ts`, `jobs/[slug]`, `scripts/check-valiro.mjs` |
| 182 | **Schema builders** `faqSchema`, `articleSchema`, `webPageSchema`; breadcrumb Home = site root; remote JobPostings drop `jobLocation`; Organization no longer lists BGV | `lib/seo.ts` |
| 183 | **IndexNow** key file + `scripts/indexnow.mjs` (run after a deploy; **not run yet**); robots `host:` line removed | `public/83e5…txt`, `scripts/indexnow.mjs`, `robots.ts` |
| 184 | **Configurable build dir** `NEXT_DIST_DIR` so verification builds never touch the dev server's `.next` | `next.config.ts`, `.gitignore`, `eslint.config.mjs` |
| 185 | **Services model**: 6 services, contract staffing first; **BGV retired** — `/staffing/bgv` 308 → `/staffing`; verification described as a hiring step | `lib/services.ts`, `staffing/[slug]`, `llms-static.ts`, nav/footer consumers |
| 186 | **Deep-page content model + section kit + `DeepPage`** (§4.3) | `lib/page-content.ts`, `components/sections/*` |
| 187 | **QuickEnquiry** short employer form on every service/industry page, home and articles; delivery shared with ContactForm; `/contact?service=` pre-selects the need; analytics events carry `service`, never typed values | `sections/QuickEnquiry*.tsx`, `lib/submit-enquiry.ts`, `lib/enquiry-options.ts`, `app/actions/contact.ts`, `ContactForm.tsx`, `contact/page.tsx` |
| 188 | **Navigation**: Services + Industries panels, Insights link; header visible without JS; footer gets industries + insights, 44 px targets | `Navbar.tsx`, `Footer.tsx` |
| 189 | **Loader** once per session (~1 s), never on navigation; hero/PageHero text in server HTML; priority images no longer held at opacity 0 (main LCP cost) | `SiteLoader.tsx`, `SiteLoaderOverlay.tsx`, `PageHero.tsx`, `BrandVisual.tsx`, `globals.css` |
| 190 | **New page `/staffing/contract-staffing`** (+ temporary and seasonal sections) | `app/staffing/contract-staffing`, `content/services/contract-staffing.tsx` |
| 191 | **Service pages rebuilt** on the content model, each with its own head keyword and layout: volume staffing (bulk hiring), permanent recruitment, statutory compliance, payroll (+ third-party payroll), workforce management (manpower outsourcing), `/staffing` hub (manpower consultancy), `/employers` (how to hire through us) | `app/staffing/*`, `app/payroll`, `app/workforce-management`, `app/employers`, `content/services/*` |
| 192 | **Industry pages** warehousing & logistics, e-commerce & quick-commerce, retail (ISR, up to 4 live openings each) + rewritten `/industries` hub; own visual slots | `app/industries/**`, `content/industries/*`, `lib/industries.ts`, `lib/visuals.ts` |
| 193 | **Insights**: hub + 6 launch articles (In-brief answer, dated primary sources, legal note, Article + Breadcrumb schema, QuickEnquiry); `.article-jn` typography | `app/insights/**`, `components/insights/**`, `lib/insights.ts`, `globals.css` |
| 194 | **Home redesigned** (§4.2): 11 server-rendered sections; 10 old home components deleted; page ~28% shorter on mobile | `app/page.tsx`, `components/home/*` |
| 195 | **Sitemap** generated from services, industries and insights data | `sitemap.ts` |
| 196 | **Independent QA** (`docs/seo/08-qa-report.md`): 95 URLs, 0 broken links, 0 orphans, titles ≤ 60, one H1 each, all JSON-LD valid, no prices/stats/awards in copy. Fixes: compliance FAQ no longer reads as "yes, we hold a licence"; active nav item contrast; Esc returns focus to the menu button; contact form label contrast; About heading skip (H1→H3) | `content/services/compliance.tsx`, `Navbar.tsx`, `ContactForm.tsx`, `about/page.tsx` |
| 198 | **Loader without per-frame React state**: drawn once, animated by an inline requestAnimationFrame script during load (`intro-driver.ts`); same timing and rules. Mobile lab TBT 1,756 → 516 ms on home (`docs/seo/09-performance.md`) | `SiteLoader.tsx`, `SiteLoaderOverlay.tsx`, `LogoAnimation.tsx`, `intro-driver.ts`, `lib/loader-state.ts`, `globals.css` |
| 199 | **Icon loops pause** off screen, in hidden tabs and during load (one shared observer) | `ViewportObserver.tsx`, `layout.tsx`, `globals.css` |
| 200 | **`motion` replaced by CSS** in nav, cookie banner, WhatsApp chooser and BrandVisual (now a server component); `MotionProvider` removed from layout | `NavbarClient.tsx`, `CookieBanner.tsx`, `WhatsAppButton.tsx`, `visual/BrandVisual.tsx`, `lib/use-presence.ts` |
| 201 | **Navbar split** into server `Navbar` + `NavbarClient` + server-rendered `NavPanels`; custom cursor loads only on desktop mouse screens (`CursorGate`). First-load JS 227 → 174 KB gzip | `Navbar.tsx`, `NavbarClient.tsx`, `NavPanels.tsx`, `Logo.tsx`, `CursorGate.tsx` |
| 202 | **/jobs HTML −30%** (492 → 346 KB raw) via card classes and CSS-drawn icons | `jobs/JobCard.tsx`, `jobs/BrowseJobs.tsx`, `globals.css` |
| 203 | **A11y**: mobile menu focus trap; 44 px contact chips and breadcrumbs; one phone rule (10–15 digits) for both forms | `NavbarClient.tsx`, `ContactForm.tsx`, `ArticleLayout.tsx`, `Breadcrumbs.tsx`, `QuickEnquiryForm.tsx`, `lib/phone.ts` |
| 204 | **Hydration warning fixed**: SiteLoader's head script sets `html[data-jn-wait]` before React hydrates, so `<html>` now has `suppressHydrationWarning` (covers only that element's attributes) | `layout.tsx` |
| 205 | **Home hero image restored to the live-site layout** (owner request 2026-11-18): photo first and edge to edge on phones (38vh cap on tablets) with the green corner triangle; full-bleed left column on desktop (`1.02fr / 1fr`, full-height row). New H1, copy and CTAs kept; copy stays first in the DOM | `home/Hero.tsx` |
| 206 | **Industries menu with photos** (owner artwork 2026-11-18): left card shows the team photo like the Services panel (photo left of the heading on ≥1536 px, banner above it below that); the three industry cards show photos instead of icons (truck → warehousing & logistics, parcel cart → e-commerce, store aisle → retail); new "Also recruiting for" row (IT, Manufacturing, Healthcare, Banking & finance) linking to `/industries#other-sectors`. Mobile menu uses round photo thumbnails for industries (services keep icons). Images cropped from the supplied artwork into `public/visuals/menu-industries-team.webp` + `industry-*.webp` (5–84 KB) | `NavPanels.tsx`, `lib/industries.ts` (`image`, `OTHER_SECTORS`), `public/visuals/` |
| 207 | **Industries menu photos replaced** with the owner's people photos (second artwork, 2026-11-18): warehouse supervisor in hi-vis → Warehousing & Logistics, delivery rider → E-commerce & Quick-commerce, supermarket shopper → Retail. Cropped above the mockup's label pills; old truck/cart/shelves crops deleted. Other-sector chips unchanged | `lib/industries.ts`, `public/visuals/industry-{warehouse-supervisor,quick-commerce-rider,retail-shopper}.webp` |
| 208 | **Industries menu photos: logo-free versions** (owner's third artwork, 2026-11-18) — same three people with the "JN" marks removed from the rider's bag/shirt and the supervisor's vest. New file names so no cache serves the old ones; the logo versions are deleted | `lib/industries.ts`, `public/visuals/industry-{supervisor,rider,shopper}.webp` |
| 209 | **Modern-web legacy scan** (2026-11-20, `modern-web-guidance` plugin, `legacy-scan src`; needs Node ≥ 22, run via `npx -p node@22`): 1 finding of 52 rules — `mergeJobs` now sorts with `live.toSorted(...)` instead of `[...live].sort(...)`. Same behaviour; server-only code (Node 20+) | `lib/valiro.ts` |
| 197 | **Copy safety**: "licence details are shared" → "licence status is shared" on all 11 mentions (licence is pending); every response promise aligned to the existing "reply within one business day" (was "call you"/"come back"); "hundreds of shift workers" size claim removed from llms.txt | `content/**`, `employers/page.tsx`, `sections/QuickEnquiry*.tsx`, `insights/page.tsx`, `lib/llms-static.ts` |

### 2026-11-13 (evening) — Website audit fixes (not committed — local only)
Source: "Job Nexus HR — Complete website audit" (13 Nov 2026) + PageSpeed run (mobile 79 / LCP 4.3 s). DB still deferred.

| # | Change | Files |
|---|---|---|
| 153 | **Sample jobs for testing without a DB**: 8 labelled sample listings shown only when `DEMO_JOBS=1` (set in `.env.local`, never production); amber "Test mode" note + "Sample listing" badges; sample detail pages are `noindex` and get **no JobPosting JSON-LD**; applying to a sample job sends the email only | `lib/demo-jobs.ts` (new), `jobs/page.tsx`, `jobs/[id]/page.tsx`, `.env.example` |
| 154 | **Register vs apply** made explicit: jobs list "Apply to a role below, or register once for future roles"; register form "This registers you for future roles — saw a specific job? Apply on that job's page" | `jobs/page.tsx`, `register/page.tsx` |
| 155 | **Legal text spacing**: "Private Limited(“we”)", "info@…comor", "Private Limitedto" fixed with explicit `{" "}` (JSX dropped the space next to entity-bearing text); built-HTML scan finds no glued words | `privacy`, `terms` |
| 156 | **Cookie Policy** explains cookie lifetime (2 years) vs Analytics data retention (≤14 months); font line updated | `cookies/page.tsx` |
| 157 | **Mobile speed**: Google Fonts stylesheet (render-blocking, third-party) replaced by self-hosted `next/font` (IBM Plex Sans/Mono, Caveat) — Lighthouse: render-blocking savings now 0 ms; cookie banner shows immediately without fade (it had become the late LCP element) | `layout.tsx`, `globals.css`, `CookieBanner.tsx` |
| 158 | **Contrast**: active industry name `text-green` → `text-dark-green` (3.6:1 → AA); Lighthouse accessibility 100 | `home/Industries.tsx` |
| 159 | **Security headers** (all routes): CSP (self + Google tag/Analytics + EmailJS only, `frame-ancestors 'none'`, `object-src 'none'`), HSTS (2 y, no preload), nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy; `X-Powered-By` removed. Verified GA4 still loads/collects after consent | `next.config.ts` |
| 160 | **Form hardening** (no server yet): 3 s minimum fill time (bot submits dropped), 30 s cooldown per browser, `maxLength` on every field, phone pattern on applications; EmailJS template uses escaped `{{ }}` only | `lib/form-guard.ts` (new), 3 forms |
| 161 | **GA4 events** (no personal data): `phone_click`, `email_click`, `whatsapp_click`, `employer_cta_click`, `candidate_cta_click` (by destination + link text), `contact_form_start`, `employer_form_start`, `employer_form_submit`/`contact_form_submit`, `candidate_register_start/submit`, `job_apply_start/submit`, `generate_lead` (only after a real send), `job_search` (filters used, never typed text) | `lib/track.ts` (new), `Analytics.tsx`, forms |
| 162 | **Employer lead qualification**: optional "Hiring need" + "Needed by" selects when "I'm hiring" is chosen (sent in the email) | `ContactForm.tsx` |
| 163 | **Partner route**: footer "Partner with us" → `/contact?type=partnership` (pre-selects Partnership) | `Footer.tsx`, `ContactForm.tsx`, `contact/page.tsx` (Suspense) |
| 164 | **Payroll vs Workforce Management** wording: payroll = the money side (salaries, PF/ESI/PT, F&F); workforce = the people side (attendance, shift gaps, replacements, grievances) — each page points to the other | `home/Services.tsx`, `lib/services.ts`, `payroll`, `workforce-management` |
| 165 | **Claims & a11y**: contact strip "Trusted by businesses across India" → "Bengaluru-based team" / "Reply within one business day"; hero ticker copies `aria-hidden` (screen readers read the 12 sectors once) | `contact/page.tsx`, `home/Hero.tsx` |
| 166 | **Start-here closing blocks aligned**: both halves' "Build a team / Real opportunities" blocks pinned to the column bottom (`lg:mt-auto`) so headings and buttons line up; same rows on both sides (icon, heading, text, pill, button) — left pill "The same team stays after they join."; no-fee pill on its own line; both buttons `rounded-xl`, `border-2`, min-width 19rem | `home/Audience.tsx` |
| 167 | **Jobs search toolbar**: (1) no double focus box — the global `:focus-visible` outline is suppressed inside `.field-shell` wrappers, which draw one green ring; (2) Industry/Type are a new `FilterSelect` (styled ARIA listbox: rounded popover, selected option ticked, hover/keyboard highlight, ↑/↓/Home/End/Enter/Esc + type-ahead, outside-click close, hidden input so the GET search still works; list scrolls to the selected item; fits 375 px) | `FilterSelect.tsx` (new), `jobs/page.tsx`, `globals.css` |
| 168 | **Search suggestions while typing** on /jobs Job title + Location (`SuggestInput`, ARIA combobox): popular roles/places when empty, ranked matches while typing (starts-with > word > contains) with the typed part in bold, "Open now" tag on suggestions that match a listed job, clear (×) button, ↑/↓/Enter/Esc (Enter picks, second Enter searches), free text still allowed. Sources: live job titles/locations + `POPULAR_TITLES` / `POPULAR_LOCATIONS`. **Place aliases**: Bengaluru↔Bangalore (also Mysuru/Mysore, Mangaluru/Mangalore, Hubballi/Hubli, Gurugram/Gurgaon, Mumbai/Bombay) in suggestions and in the search itself (`locationVariants`, DB `or(ilike…)` + sample filter) — "Bengaluru" previously returned 0 Bangalore jobs | `SuggestInput.tsx` (new), `lib/job-filters.ts`, `jobs/page.tsx`, `lib/demo-jobs.ts` |
| 169 | **Live jobs from Valiro (no DB)**: `lib/valiro.ts` reads Job Nexus HR's public Valiro company page (`valiro.in/companies/jobnexus/`) + each job's schema.org JobPosting (server-side `fetch`, cached 30 min, 6 parallel), normalises (role, company, city, area, salary, openings, education, dates), sanitises description HTML, drops expired (`validThrough`), merges duplicate postings (summing openings). 50 Valiro postings → 42 listings / 413 openings on 16 Nov 2026. Sample/demo jobs and `DEMO_JOBS` removed | `lib/valiro.ts` (new), `lib/demo-jobs.ts` (deleted), `.env*` |
| 170 | **/jobs rebuilt on Valiro data**: `JobCard` (title → our job page; **Apply on Valiro ↗** → the Valiro job with UTM tags), filters Job title / Location (type-ahead) / Role / Company (from live data), result count, "Browse jobs" city/role/combination links, ItemList + Breadcrumb JSON-LD, dynamic title/description with live counts | `jobs/page.tsx`, `components/jobs/JobCard.tsx`, `components/jobs/BrowseJobs.tsx` |
| 171 | **Job pages `/jobs/[slug]`** (replaces DB `/jobs/[id]`): keyword URL (`picker-job-btm-layout-bengaluru-elastic-run-533`), title "{Role} Job in {Area}, {City} – {Company} \| ₹{pay}/month", full description, work address, how-to-apply steps, details card, Apply on Valiro (×2) + Ask on WhatsApp, similar jobs; **JobPosting JSON-LD** (salary, openings, address, validThrough, TELECOMMUTE for WFH, `directApply:false`) + Breadcrumb; expired/unknown → 404; old slug → 308 to current | `jobs/[slug]/page.tsx`, `lib/seo.ts` |
| 172 | **SEO landing pages** from live data (404 when empty): `/jobs/in/[city]`, `/jobs/role/[role]`, `/jobs/role/[role]/[city]` — factual intro (openings, companies, areas, pay range), job cards, FAQ (+ FAQPage JSON-LD), ItemList + Breadcrumb. Keyword research (Google India SERPs): "{role} jobs in {city}", "{employer} jobs {area}", "work from home hr recruiter jobs", salary/freshers/10th pass modifiers | `jobs/in/[city]`, `jobs/role/[role]`, `jobs/role/[role]/[city]`, `components/jobs/JobHub.tsx` |
| 173 | **Sitemap** now async: static pages + every job page + every landing page (101 URLs), revalidated every 30 min. **AI search**: `/llms.txt` is a route — company facts + live openings grouped by city with links (`lib/llms-static.ts`; `public/llms.txt` removed). GA4 `job_apply_click` (job id, role, city) on Valiro links. Candidates page search trimmed to title + location | `sitemap.ts`, `llms.txt/route.ts`, `lib/llms-static.ts`, `Analytics.tsx`, `candidates/page.tsx` |
| 174 | **Jobs search made forgiving** (found by a 42-case filter test): ignores spaces/hyphens/punctuation ("dmart" = D-Mart, "elasticrun" = Elastic Run); every word must match ("picker mumbai", "dmart supervisor"); short terms (≤3 chars, e.g. "hr", "10th") match only at a word start; per-role everyday keywords (`ROLE_KEYWORDS`: warehouse, cleaning, driver, telecaller, WFH…) so "warehouse" finds Pickers/Loaders/Station Associates. All 42 cases pass (role/company/location alone and combined, aliases, states, remote, empty) | `lib/valiro.ts` |
| 175 | **Pre-release cross-check**: `/register` had no canonical (inherited "/" — Google would treat it as the home page) → `canonical: /register`. Spec routes/security notes updated for Valiro jobs. Checked: production build + TypeScript OK; all 101 sitemap URLs 200 with description, one H1, valid JSON-LD, JobPosting on job pages, CSP headers, no duplicate titles; consent banner, forms, Apply links, filters (42 cases) and no horizontal scroll at 375 px on key pages | `register/page.tsx`, `spec.md` |

Checked: `tsc` + `eslint` clean; production build OK; on the build at 375 px — 8 sample jobs, filter works, sample detail noindex + no JobPosting, consent box present; all security headers present; GTM + GA collect requests succeed under CSP after Accept; partnership pre-select + employer events fire. Local Lighthouse (noisy Windows CPU): accessibility 100, contrast pass, render-blocking 0 ms.

**Owner decisions (not changed):** BGV — audit says it may no longer be offered; still on the site until confirmed. Intro logo loader holds the page ~2 s (main remaining mobile-LCP cost). Pronto/Elastic Run logo permission. EmailJS dashboard: restrict to jobnexushr.com + set a rate limit. CERT-In 6-hour incident reporting / 180-day logs, MFA on Vercel/GoDaddy/Cloudflare/Google/EmailJS.

### 2026-11-13 (later) — Legal compliance (legal-checker skill)
| # | Change | Files |
|---|---|---|
| 146 | **New project skill `legal-checker`** — reusable legal/compliance checklist (India DPDP Act 2023 + Rules 2025, IT Act/SPDI Rules, Companies Act disclosures, recruitment licences, cookies, forms, terms; GDPR/CCPA add-ons) and audit procedure. Report for this site in `LEGAL-CHECK.md` | `.claude/skills/legal-checker/{SKILL.md,checklist.md}`, `LEGAL-CHECK.md` |
| 147 | **Cookie consent**: banner with equal Accept/Reject; Google tag loads only after Accept (consent mode: ads always denied); choice in localStorage `jn-cookie-consent`; "Cookie settings" in the footer legal row (phones: 2×2 pills) re-opens it; withdrawing clears `_ga` cookies and reloads | `CookieBanner.tsx`, `CookieSettingsButton.tsx`, `lib/consent.ts`, `Analytics.tsx`, `layout.tsx`, `Footer.tsx` |
| 148 | **Form consent**: required unticked "I agree…" box with Privacy Policy link on contact, register and job-application forms; the email includes `Consent: Yes — <timestamp> — privacy policy <version>` | `ConsentCheckbox.tsx`, `ContactForm.tsx`, `RegisterForm.tsx`, `JobApplicationForm.tsx` |
| 149 | **Legal pages rewritten**: Privacy (who we are, data per audience, purposes, consent, named processors, transfers abroad, retention, security/breach, rights, Grievance Officer, children, changes), Terms (no-fee + anti-fraud, no job guarantee, employers, equal opportunity, acceptable use, IP, links, liability, Indian law / Bengaluru courts), Cookies (per-cookie table + settings button). "Last updated" date on all three | `app/privacy`, `app/terms`, `app/cookies`, `LegalPage.tsx` |
| 150 | **`LEGAL` config** in `lib/site.ts` (entity name, registered address, CIN, GSTIN, licences, Grievance Officer, retention, policy date/version) — empty values are hidden, never shown as placeholders; footer shows legal name + registration line once filled | `lib/site.ts`, `Footer.tsx` |
| 151 | **Company disclosures filled from the incorporation certificate**: legal name Job Nexus HR Private Limited, registered office (#686, 22nd Cross, L R Nagar, Bengaluru 560047) and CIN U78300KA2026PTC227835 — now in the footer and Privacy Policy (Companies (Incorporation) Rules r.26). GSTIN/PAN/TAN deliberately not published (not required) | `lib/site.ts`, `LEGAL-CHECK.md` |
| 152 | **Grievance Officer named**: R Aglin Arul Maria (Privacy Policy) | `lib/site.ts` |

Checked: `tsc` + `eslint` clean; production build OK; on the build at 375 px — banner shows on first visit, no Google script before Accept, loads after Accept, persists on reload, footer link re-opens, Reject removes the tag with no `_ga` cookies; forms refuse to submit without the consent box; no horizontal scroll on legal/contact pages.

### 2026-11-13 — SEO, structured data, GA4 + Search Console
| # | Change | Files |
|---|---|---|
| 138 | **Placeholder domain fixed**: `SITE_URL` now defaults to `https://www.jobnexushr.com` — sitemap, robots, canonical and OG URLs no longer point at `jobnexus.example` (production had no `NEXT_PUBLIC_SITE_URL`). Added `SOCIAL` (LinkedIn, Instagram), `GA_ID`, `GSC_VERIFICATION` | `lib/site.ts`, `.env.example` |
| 139 | **Metadata rewrite for search**: keyword-led titles ("Recruitment & Staffing Agency in Bangalore", "Hire Staff in Bangalore & India", "Payroll Outsourcing & PF/ESI…", service pages "… Services in Bangalore & India"), longer descriptions, a self-referencing `canonical` on every page (incl. service + job pages), robots max-snippet/large image preview, `en_IN` locale, Twitter card | `layout.tsx`, every `page.tsx`, `staffing/[slug]/page.tsx`, `jobs/[id]/page.tsx` |
| 140 | **Structured data (JSON-LD)**: site-wide `Organization` + `EmploymentAgency` (name, legal name, logo, slogan, founded 2026, phone, email, Bengaluru/Karnataka/India area served, sameAs LinkedIn/Instagram, offer catalog of the 6 services) and `WebSite`; `Service` + `BreadcrumbList` on each service page; `JobPosting` on job pages (Google for Jobs). New `JsonLd` component and `lib/seo.ts` builders | `components/JsonLd.tsx`, `lib/seo.ts`, `layout.tsx`, `staffing/[slug]/page.tsx`, `jobs/[id]/page.tsx` |
| 141 | **New share image** `public/og.png` (1200×630, logo + tagline + services) replaces the square logo for link previews | `public/og.png`, `layout.tsx` |
| 142 | **AI search readiness**: `public/llms.txt` company summary; robots.txt lists AI crawlers explicitly; sitemap gets `lastModified` | `public/llms.txt`, `robots.ts`, `sitemap.ts` |
| 143 | **Google Analytics 4** installed (`Analytics` client component, loads after hydration): page views plus `contact_click` (tel/mailto/WhatsApp links) and `generate_lead` (any POST form — contact, job application). Supports the 2026 `GTM-…` Google tag snippet and classic `G-…`. Cookies page now names Google Analytics 4 (resolves §8 D) | `components/Analytics.tsx`, `layout.tsx`, `cookies/page.tsx` |
| 144 | **Search Console** ownership file `public/google57be15b428bba9bc.html` (URL-prefix property `https://www.jobnexushr.com/`, owner anthonyrichard@jobnexushr.com). Verify in Search Console after deploy, then submit `sitemap.xml` | `public/google57be15b428bba9bc.html` |
| 145 | **GTM start event**: with a `GTM-…` ID the init script now pushes `{'gtm.start', event:'gtm.js'}` (as in Google's standard snippet) so the container's All-Pages / page-view tags fire | `Analytics.tsx` |

Checked: `tsc` + `eslint` clean; `next build` OK; production server: canonical, title, `og.png`, two JSON-LD blocks (valid JSON), GA tag, robots/sitemap on jobnexushr.com, `/llms.txt` and the verification file return 200.

### 2026-11-12 — UI/UX & psychology audit fixes (non-database items)
Source: "Job Nexus HR – UI/UX & Psychology Audit" (12 Nov 2026). Job posting/DB items deferred by the owner.

| # | Change | Files |
|---|---|---|
| 130 | **Candidate path no longer ends at "0 roles"**: every "Browse open roles" / "Find your next role" CTA now says **Register for jobs** → new **`/register`** page (30-second form: name, phone, city, job type, experience, optional email / CV link / note) emailed via EmailJS as "candidate registration"; fallback message offers WhatsApp/phone if sending fails. On `/jobs`, the filters are hidden while no roles exist (shown again when roles exist or a search is active); the empty state offers Register + WhatsApp + "How we help candidates" | `app/register/page.tsx` (new), `RegisterForm.tsx` (new), `jobs/page.tsx`, `home/Hero.tsx`, `home/Audience.tsx`, `home/CTA.tsx`, `candidates/page.tsx`, `sitemap.ts` |
| 131 | **Candidate safety line** "We never charge candidates any fee." (`NO_FEE` in `lib/site.ts`) near candidate CTAs (home hero, Start-here candidate half, jobs, candidates, register — with an anti-fraud note) and in the footer | `lib/site.ts`, several pages |
| 132 | **Floating WhatsApp button** on every page with a chooser ("I'm hiring" / "I'm looking for work") and prefilled messages; `CONTACT.whatsapp` = 919606197196 (assumed same as the business number) | `WhatsAppButton.tsx` (new), `layout.tsx`, `lib/site.ts` |
| 133 | **Home hero**: candidate CTA is now a full outlined button equal to the employer one (both full-width on phones); no-fee microcopy under them; tablet photo capped at 38vh so the headline and CTAs appear sooner; tag changed from "People / Process / Progress" to concrete "Find / Verify / Support" (shown from 1280px) | `home/Hero.tsx` |
| 134 | **Shorter home page** (~16% shorter): removed the repeated value marquee and the two extra process explanations (Workforce lifecycle stages, 6-step Process) — "How it works" in the hero remains; full detail lives on Workforce/Services/Employers pages. Payroll renumbered /07. Components kept for reuse | `app/page.tsx`, `home/Payroll.tsx` |
| 135 | **No blank screens while scrolling**: every scroll reveal now triggers 30% before the section enters the screen (`useInView … margin: "0px 0px 30% 0px"`) | all components using `useInView` |
| 136 | **Consistency**: hero ticker, home Industries explorer and job filters use the same 12 sectors (IT & Technology, BFSI, Healthcare, Pharma, Manufacturing, Retail, E-commerce, Logistics, Hospitality, Telecom, Construction, BPO/KPO); loader no longer says "Est." without a year | `home/Hero.tsx`, `lib/job-filters.ts`, `SiteLoader.tsx` |
| 137 | **Navbar**: "Services" is a real link to /staffing (the chevron/hover opens the menu); full nav now from 1024px (burger below); phone number from 1280px; Services panel drops the partner card at 1024–1279px | `Navbar.tsx` |

**Not done — needs facts only the owner has** (listed in §8 V): testimonials, a case study with numbers, licences/registrations (CLRA, GST, PF/ESI), founding year, turnaround promises (shortlist/deploy times), real site/team photos, Hindi/regional pages, analytics funnel. Reduced-motion was left as the owner decided (§8 R).

Checked: `tsc` + `eslint` clean; production build OK (23 routes incl. /register); home at 375/800/1024/1440, jobs and register at 375/1440 — no horizontal scroll at phone/tablet widths; register form fallback tested.

### 2026-11-07 (later) — Contact page redesign
| # | Change | Files |
|---|---|---|
| 106 | **/contact rebuilt to the supplied mockup** (no `PageHero`): mint-white gradient section with a soft diagonal panel; left — "— Contact us", bold "How can / we help?", short copy, three white info cards (Our headquarters · Reach us: email + phone, stacked on phones · Our location: Bangalore, India) and the handwritten line "Let's build a stronger workforce together." with a green swoosh (Caveat, `.font-script`); middle (≥1280px) — the office-building image cut from the mockup (`public/visuals/contact-office.webp`, edges faded with a CSS mask) tucked under the form; right — white rounded form card with a green corner accent, mail icon circle, "Send us a message". Bottom pill "Trusted by businesses across India · People. Process. Progress." with a line + dot; "What happens next" kept below as three cards | `contact/page.tsx`, `public/visuals/contact-office.webp` |
| 107 | **Contact form restyled**: labels above rounded bordered fields with line icons (person, mail, phone, building, question, chat), green focus ring, custom select chevron, full-width forest "Send message" button with send icon, "Your information is safe with us · Privacy" line; success state is a centred card with a check. Field names/ids and the server action are unchanged | `ContactForm.tsx` |
| 108 | `CONTACT.city` = "Bangalore, India" (from the mockup) — also shown in the footer headquarters block. Caveat added to the Google Fonts link | `lib/site.ts`, `Footer.tsx`, `layout.tsx`, `globals.css` |
| 109 | **Contact form made interactive**: a progress bar (inquiry type, name, valid email, message → "Ready to send"); three numbered steps — **01** "I'm getting in touch because…" as four icon choice cards (radio group `name="subject"`, selected card turns green with a check), **02** "How do we reach you?" floating-label fields with icons (company label adapts: Company / Current company / Organisation), **03** "What do you need?" message box whose placeholder and **quick-prompt chips** ("+ Roles", "+ Number of people"… or "+ Role I want", "+ Experience"…) follow the chosen type — a chip adds a labelled line and focuses the box; character counter /5000; send button with a paper-plane nudge on hover. Same field names → server action unchanged | `ContactForm.tsx` |
| 110 | **Rest of /contact matched to the form's style**: two-column layout (left column sticky on desktop while the taller form scrolls); "Contact us" pill with a live dot; contact details as white rounded **cards with icon circles** like the form's choice cards — Email us (mailto) and Call us (tel) are whole-card links with an arrow and hover lift, Our location (Bangalore, India), plus a green-tint "Reply within one business day" card; the office photo now sits in a rounded card beside them with a green corner and a "Bangalore, India" chip (hidden on phones); "What happens next" rebuilt as numbered badges on a green progress track (01 We read it · 02 We reply · 03 We talk it through) with white cards, and the trust line moved there as two small pills | `contact/page.tsx` |
| 111 | Contact photo card now shows the supplied **pencil sketch of the office building** (`public/visuals/contact-office-sketch.webp`, 1500×2000) instead of the mockup cut-out; dark bottom gradient removed so the line drawing stays clean. `contact-office.webp` is no longer used | `contact/page.tsx`, `public/visuals/contact-office-sketch.webp` |
| 112 | Services menu: the intro card now uses the supplied artwork (`public/visuals/menu-services-team.webp`, 1774×887 — photo with its own curve on the left, mint on the right) as the full card background on ≥1536px, anchored right so the photo always ends before the text; text sits in the right 43%. Replaces `menu-team-clean.webp` (now unused) | `Navbar.tsx`, `public/visuals/menu-services-team.webp` |
| 113 | **Animated icon set** (inspired by the supplied animated weather icons): every `JNIcon` now renders `data-icon`, stroke accents carry `pathLength={1}`, and `globals.css` "Animated icons" gives each icon a small loop that fits its meaning — briefcase swings from its handle with a glinting clasp (I'm hiring); magnifier searches while the person draws in (I'm looking for work, BGV); checks, charts, code, mail flap, headset, payroll lines draw themselves; location pin drops and its dot pulses; sparkle twinkles; nexus diamond turns; continuity diamond rides the loop; message dots / match overlap breathe; healthcare cross heartbeats; hotel bell rings; truck bobs with speed lines; volume underline stretches. Applies everywhere the icons are used (pills, badges, menus, cards). The **ping "pop" ring on the two audience pills was removed** | `icons/JNIcon.tsx`, `globals.css`, `home/Audience.tsx` |
| 114 | **Home hero CTA "Tell us what you need"** restyled after the supplied "learn more" button: a forest-green circle with a white chevron; on hover/keyboard focus the circle grows into a full pill (turns brand green), the arrow's line appears and slides right, and the label turns white (0.45s, `cubic-bezier(0.65,0,0.076,1)`). Label is semibold sans uppercase. 280px wide on phones, 312px on desktop | `home/Hero.tsx` |
| 115 | **Hero images for three service pages**, cut from the supplied mockups like the other inner-page heroes (scratch `compose2.py`: crop clear of the headline, background matched to #FAF9F7, edges feathered; headline fragments inside the crop painted out): Permanent Recruitment (850×782 — handshake, "Top Talent Access" + checklist card), Volume Staffing (855×763 — handshake with a line of new starters, "Hire at Scale / Fast Turnaround / Quality Talent"), Statutory Compliance (908×680 — specialist reviewing paperwork, "Labour Law / PF & ESI / Tax Compliance" cards, "100% Compliant · Hassle-Free" chip). Added as `composed` slots, so desktop and the phone layout work as on the other pages. The mockups' extra buttons ("Explore …", "Watch how it works") were not added — there is no video | `lib/visuals.ts`, `public/visuals/page-{permanent-recruitment,volume-staffing,compliance}-hero.webp` |
| 116 | **Background Verification hero image** cut from the supplied mockup (809×734 — specialist reviewing documents, "Verified & Trusted" badge, checklist card, ID card with tick) as a `composed` slot. Note: its checklist shows "No Criminal Record", but the BGV scope on the site does not list criminal-record checks — confirm or supply a version without it | `lib/visuals.ts`, `public/visuals/page-bgv-hero.webp` |
| 117 | **Home hero on phones**: the CTA row now stacks (button, candidate link, then the tag); "People · Process · Progress" shows as one horizontal row with the green rule, instead of being pushed off-screen by the wider CTA | `home/Hero.tsx` |
| 118 | **Navbar**: items are now Home · About · Services (mega menu) · Industries · Employers · Candidates — Workforce Management and Payroll removed from the bar (both stay in the Services menu and footer); Home is active only on `/`. Phone number `+91 96061 97196` (tel link, green phone icon) sits beside "Tell us what you need" from 1024px; the phone menu gets a "Call +91 96061 97196" button. With the shorter list the "Job Nexus HR" wordmark now shows at every width | `Navbar.tsx` |
| 119 | **About page closing strip** no longer repeats the footer tagline: "Ready to meet your account manager?" + one line of copy, same "Tell us what you need" button | `about/page.tsx` |
| 120 | **Footer redesigned to the supplied mockups**: deep green-black gradient with green swoosh lines; brand block (light logo · divider · "Better Talent. / Brighter Futures." — the mockup showed only "Brighter Futures.", corrected to the full tagline), short paragraph and outlined pill "Tell us what you need"; columns **Quick links** (Home, About us, Services, Industries, Employers, Candidates, Open roles, Contact), **Our services** (all six) with chevrons, **Get in touch** (email, phone, Bangalore with green icon circles; email/phone are links); the office building from the mockup fades in on the right on ≥1024px (`public/visuals/footer-building.webp`); brand bar with small logo + tagline and Privacy Policy · Terms & Conditions · Cookies; copyright row with a glowing line + dot and a green corner. Social icons from the mockup were **not** added — no profile links exist yet (add URLs and they can be switched on). Phones: quick links in two columns, everything stacked | `Footer.tsx`, `public/visuals/footer-building.webp` |
| 121 | Fix: phone icon in the navbar (and the footer contact icons) vanished on hover — the circle turned green but the glyph stayed green, because the global unlayered `.text-green` rule beats Tailwind's `group-hover:text-white`. Those icons now use `text-[#0E956A]` (a layered utility) so the hover colour wins. **Rule:** don't combine `text-green` with a `hover:`/`group-hover:` text colour — use `text-[#0E956A]` instead | `Navbar.tsx`, `Footer.tsx` |
| 122 | **EmailJS: every form submission is emailed to anthonyrichard@jobnexushr.com** — Contact form (inquiry type, name, email, phone, company, message) and job application (role, name, email, phone, experience, note). `src/lib/emailjs.ts` calls the EmailJS REST endpoint (no new package), sets Reply-To to the visitor, and sends a ready-made `{{details}}` block plus each field as its own variable. `deliver()` emails and saves to the database side by side — the visitor sees success if **either** works, so a missing DB or a temporary EmailJS error does not lose an enquiry. Hidden honeypot field drops simple bots. Keys come from `NEXT_PUBLIC_EMAILJS_SERVICE_ID / _TEMPLATE_ID / _PUBLIC_KEY`; template setup in **`EMAILJS-SETUP.md`**. Verified with dummy keys and an intercepted request (nothing sent): payload addressed correctly, success state shown | `lib/emailjs.ts` (new), `ContactForm.tsx`, `JobApplicationForm.tsx`, `jobs/[id]/page.tsx`, `.env.example`, `EMAILJS-SETUP.md` (new) |
| 123 | Footer on phones: Privacy Policy · Terms & Conditions · Cookies wrapped onto two lines with a stray divider at the start of the second; below 640px they are now three equal outlined pills on one row (dividers only from 640px up). Also added `emailjs-template.html` (branded EmailJS email template) and linked it from `EMAILJS-SETUP.md` | `Footer.tsx`, `emailjs-template.html`, `EMAILJS-SETUP.md` |
| 124 | **Jobs page redesigned to the supplied mockup**: hero image card cut from the mockup (`public/visuals/page-jobs-hero.webp`, 990×548 — "Open roles" label, matched-candidate icon, recruiter + colleague at a laptop) as a `composed` slot (image first on phones, right on desktop); new `swoosh` prop on `PageHero` adds the soft green corner wave (used on Jobs). Below: search filters in a white rounded card with icon-led rounded fields (search, pin, building, clock) and a forest "Search" button — same style as the contact form; empty state is a rounded card with an icon circle and rounded buttons. Filters/GET behaviour unchanged | `jobs/page.tsx`, `PageHero.tsx`, `lib/visuals.ts`, `public/visuals/page-jobs-hero.webp` |
| 125 | **Smoother section transitions**: (a) Footer starts with a soft green glow hairline and a faint green wash; its curve lines fade in from the top (CSS mask) and the office photo fades into the dark at the top, so nothing is cut off by the edge. (b) Dark closing bands (`CTASection` dark tone, home `CTA`) now use the footer's green-black gradient instead of grey-black `bg-ink`, so CTA + footer read as one surface (no two-darks seam); they carry `.on-dark` so small green labels stay bright. (c) Jobs hero: the image's blended margin is now transparent (`page-jobs-hero-v2.webp`) so no pale box sits over the green wave; with `swoosh` the hero drops its bottom rule and the wave dissolves to the bottom/left. (d) Contact hero gradient ends on the page colour so "What happens next" continues seamlessly | `Footer.tsx`, `CTASection.tsx`, `home/CTA.tsx`, `PageHero.tsx`, `contact/page.tsx`, `lib/visuals.ts`, `public/visuals/page-jobs-hero-v2.webp` |
| 126 | **Clients changed**: Swiggy and Blinkit removed; **Pronto** and **Elastic Run** shown as *Direct client* cards (white rounded cards, green corner, "Direct client" pill, hover lift). Each card has a logo slot — `CLIENTS` in `home/Proof.tsx` takes `logo: { src: "/clients/<file>", width, height }`; until a file is supplied the company name shows as a wordmark. `public/clients/` created for the files | `home/Proof.tsx`, `public/clients/` |
| 127 | **Client logos added**: cut from the supplied image with transparent backgrounds — `public/clients/elastic-run.webp` (1140×300) and `public/clients/pronto.webp` (684×252, rounded-rectangle mask) — and wired into the `CLIENTS` list; shown up to 72px tall in the cards | `home/Proof.tsx`, `public/clients/*` |
| 128 | **Official logos + clients section redesign**: Elastic Run now uses the supplied official SVG (`public/clients/elasticrun.svg`); Pronto uses the supplied official square tile, shown as a rounded tile (`public/clients/pronto-tile.webp`). Earlier screenshot cut-outs removed. Section rebuilt as one connected showcase: soft green wash behind, a white rounded panel with a live "Direct clients" label, two large logo tiles (gradient, green corner, hover lift/scale) with a footer row "Name · ✓ Active relationship", then the three trust points as matching rounded cards with icon circles. Copy tightened ("No inflated numbers, no anonymous five-star quotes…") | `home/Proof.tsx`, `public/clients/*` |
| 129 | **Clients shown as a logo row (supplied "exceptional brands" reference)**: centred "Our clients" pill + heading "We are fortunate to work with **exceptional brands.**" + one line of copy; the two logos sit in a centred row with small captions ("Pronto · direct client"). On hover-capable screens logos are grey/semi-transparent, the hovered one turns full colour and lifts 0.3rem while the others blur 2px (`.client-logos` in `globals.css`); touch screens show full colour. Trust cards follow below a fading divider. `SectionHeader` no longer used here | `home/Proof.tsx`, `globals.css` |

Checked: `tsc` + `eslint` clean; production build OK; /contact at 1672, 1280 and 375 — no horizontal scroll. The building image comes from the mockup (~420px wide source, shown up to ~400px), so it is slightly soft; supply the original for a sharper version.

### 2026-11-07 — Contact details, animations restored, home refinements
| # | Change | Files |
|---|---|---|
| 100 | **Real contact details**: `info@jobnexushr.com` and `+91 96061 97196` (tel link) via one constant `CONTACT` in `lib/site.ts` — Contact page ("Reach us"), footer, form error message, Privacy page. Placeholder `hello@jobnexus.example` removed everywhere | `lib/site.ts`, `contact/page.tsx`, `Footer.tsx`, `ContactForm.tsx`, `privacy/page.tsx` |
| 101 | **Animations restored on desktop**: #79 made the site honour the OS "reduce motion" flag; Windows PCs with *Animation effects* off report that flag, so marquees/strips/orbits and motion entrances froze on desktop while phones kept animating. Back to the owner's earlier decision (§8 R): animations always play; only smooth scrolling is turned off for that flag. `MotionProvider` now uses `reducedMotion="never"`. Verified on a fresh build with the flag on. **Note:** the running `pnpm dev` server kept serving the old CSS — restart it (stop, delete `.next`, `pnpm dev`) to see the change locally | `globals.css`, `MotionProvider.tsx` |
| 102 | **Services menu photo**: the green wave line baked into the photo was removed (inpainted copy `public/visuals/menu-team-clean.webp`, right 56px cropped) and the extra green arc overlay deleted. The original `cta-planning.webp` (used by the home CTA) is unchanged | `Navbar.tsx`, `public/visuals/menu-team-clean.webp` |
| 103 | **"I'm hiring" / "I'm looking for work" labels** are now prominent pills: green icon circle with a soft pulse ring, 15–17px semibold label, number; white with shadow on the light half, green-tinted glow on the dark half. Both closing blocks now open with the same icon circle + line (the candidate side had only a line) | `home/Audience.tsx` |
| 104 | **Home payroll example rebuilt for phones**: modules become a scrolling chip row, the four tiles a 2×2 grid, the monthly steps stacked rows with a number badge and a status chip; rounded cards on phones, unchanged layout on desktop | `home/Payroll.tsx` |
| 105 | **Team section removed from the home page** (Proof renumbered /10). `home/Team.tsx` is kept but unused | `app/page.tsx`, `home/Proof.tsx` |

Checked: `tsc` + `eslint` clean; production build OK; phone (375) and desktop (1440) checked for the audience labels and payroll example; loops confirmed running with reduce-motion on.

### 2026-11-06 (latest) — Mega-menu navbar
| # | Change | Files |
|---|---|---|
| 97 | **Navbar redesigned to the supplied reference**: floating rounded white bar (inset 12–16px, blur, soft shadow), sentence-case 15px nav with a green bar under the active item, rounded forest CTA "Tell us what you need →". **Services** is now a dropdown (hover with 160ms close delay, click/tap, Esc, outside click, closes on navigation; `aria-expanded`/`aria-controls`) opening a **mega panel**: intro ("Six services. One account manager." + "Explore all services"), the six services with icon circles and subtitles, and on ≥1536px the `cta-planning` photo with a "One contact for every service" note. "HR Consulting" from the reference was **not** added — it isn't an offered service. "Workforce Management" shows in full from 1536px ("Workforce" 1280–1535px) | `Navbar.tsx`, `lib/services.ts` (`short` subtitles) |
| 98 | **Mobile/tablet menu**: same floating bar; full-screen list with an **expandable Services** section (icons + subtitles + "Explore all services"), current page in green, rounded CTA. Inner-page heroes start 16px lower on phones (`pt-24`) to clear the floating bar | `Navbar.tsx`, `PageHero.tsx` |
| 99 | **Services mega panel restyled to the second reference**: three cards — left: team photo with a curved right edge + green arc, "— Our services / Building a stronger workforce together." and an outlined "Explore all services" pill; middle: the six services in two columns of three with a divider, 48px icon circles, bold names + subtitles; right: light-green partner card with growth-chart icon, "Your partner in people success", "Hire, pay and support your workforce — with one account manager." and a dark "Talk to us →" pill (→ /contact), diagonal linework and a green edge sweep. Photo hidden 1280–1535px (text-only card). "HR Consulting" again not added | `Navbar.tsx` |

Checked: `tsc` + `eslint` clean; production build OK; panel verified at 1600 (with photo) and 1280 (without), phone menu + Services accordion at 375.

### 2026-11-06 (later) — Site-wide copy rewrite
Voice rules now in §4.2 "Copy approach". Terminology fixed: **"account manager"** (not named owner / account
owner / engagement owner), **"Services"** in nav for `/staffing`, CTA labels **"Tell us what you need"** (employers)
and **"Browse open roles" / "Find your next role"** (candidates), sentence case everywhere. No new claims,
numbers or capabilities were added; several unverifiable ones were removed.

| # | Change | Files |
|---|---|---|
| 92 | **Home hero**: headline "The right people, in the right roles. Supported long after day one."; sub-copy in plain English; CTA "Tell us what you need"; meaningless "001 / 026" counter removed; strip label "Industries we hire for" + "All industries →" link (was a non-working "Scroll · Explore"); fake "Operations System · Live / JN Connected" panel becomes "How it works": You brief us → We understand the role → We find the people → They start work → We stay with you | `home/Hero.tsx` |
| 93 | **Home sections rewritten** — Start here ("Explain it once. We handle the rest.", "Build a team that stays.", candidate button now "Find your next role" → /jobs, was "Tell us what you need"); The Idea (removed invented "still here in year three" claim, plain codes "For employers / For candidates / Our team", removed "Active" hover tag); Why us ("Anyone can send CVs. We stay for what comes after.", "Typical agency" toggle); marquee; Industries; Services (removed "criminal record checks", which no page offers); Workforce lifecycle; Payroll ("Your people. Our payroll.", fake `PR-2025-09` rows replaced by the 4 monthly steps — resolves §8 I); Process (Brief / Understand / Match / Start / Support / Continue); Team (role titles in plain English); Proof (removed the "Service stories" card — no stories exist — replaced by "Honest scope"); closing CTA | `home/*.tsx` |
| 94 | **Navigation + footer**: nav "Services" and "Workforce" (shorter, plainer), footer labels match the nav, "Open roles"; CTA casing unified; meta description rewritten | `Navbar.tsx`, `Footer.tsx`, `CTASection.tsx`, `layout.tsx` |
| 95 | **Inner pages rewritten**: Services ("Six services. One account manager."), service pages (plain scope lists, e.g. "agreed cut-off times" instead of "cut-off SLAs"), Industries ("Roles we fill", "A note on experience"), Workforce ("Support that starts on day one."), Payroll ("Payroll handled. Every month."), Employers ("Hiring made simple. Support that stays.", "What you can expect from us"), Candidates ("Your next job, with someone on your side."), Jobs ("Open roles, real recruiters."), Contact ("How can we help?", inquiry types "I'm hiring / I'm looking for work / Partnership / Something else", "Send message"), About (story and principles in plain English), 404 page. Legal text untouched | `app/**/page.tsx`, `lib/services.ts`, `ContactForm.tsx`, `not-found.tsx` |
| 96 | `PageHero` hides the desktop label when it repeats the index (was "/ For Employers — FOR EMPLOYERS"); `/staffing` index + breadcrumbs say "Services" to match the nav | `PageHero.tsx`, `staffing/page.tsx`, `staffing/[slug]/page.tsx` |

Checked: `tsc` + `eslint` clean; production build OK; home + 4 inner pages captured at 1440 and 375 — headlines
wrap cleanly, no horizontal scroll.

### 2026-11-06 — Premium design audit & refinement
Audit findings (before): 10–11px green labels at 3.6:1 contrast (fails AA); OS reduced-motion ignored (§8 R);
no skip link; filler labels with no meaning ("Recorded", "Stage", "Principle", "JN Operated", "Capabilities");
non-link cards showing an "Open"/"Read" cursor label; four service pages that were the same template; 24
identical industry cards; a mislabeled button on Employers ("Talk to Our Team" → /staffing) and a heading
duplicated in its label; job filters without visible labels and different industry lists on /jobs and
/candidates; no breadcrumbs on detail pages; legal pages without structure; two dark bands stacked before
the dark footer. Home was **not** restyled — it is built to the supplied mockups.

| # | Change | Files |
|---|---|---|
| 79 | **Accessibility foundation**: small green mono text uses `--dark-green` on light surfaces (AA), green kept on dark (`.bg-ink`, `.bg-forest`, `footer`, `.on-dark`); **reduced motion honoured** — marquees/strips/orbits stop, transitions ~0, motion entrances skipped via `<MotionConfig reducedMotion="user">`; skip link + focusable `<main id="main">` | `globals.css`, `MotionProvider.tsx` (new), `layout.tsx` |
| 80 | Navbar: active state also for nested routes (`/staffing/bgv` → Staffing), `aria-current="page"`, mobile menu is a labelled modal dialog and highlights the current page | `Navbar.tsx` |
| 81 | **Single service source** `lib/services.ts` (code, slug, href, name, icon, head, body, plain-language `need`, scope) and `lib/job-filters.ts` (industries/types shared by /jobs and /candidates) | `lib/services.ts`, `lib/job-filters.ts` (new) |
| 82 | `PageHero` gets `crumbs` (breadcrumb trail replaces the label on detail pages); `CTASection` gets `tone="light"` for pages whose last section is already dark | `PageHero.tsx`, `CTASection.tsx` |
| 83 | New `ServiceFinder` ("Start from your situation"): six plain-language needs → the matching service, whole row is the link. Used on Employers | `ServiceFinder.tsx` (new), `employers/page.tsx` |
| 84 | **/staffing** rebuilt as an editorial index: jump chips, one full-width linked row per service (icon, name, promise, summary, scope), "Six services. One named owner." statement band, CTA "Not sure which service fits?" | `staffing/page.tsx` |
| 85 | **Service pages no longer share one template**: breadcrumbs, pull-quote promise, then a layout per service — Permanent = 6-step process track, Volume = Intake/Scale/Sustain phases with scale bars, Compliance = obligations ledger on ink, BGV = four checks feeding a "final report" panel; "Other services" links; per-page `<title>`; CTA "Let's talk about …" (replaces the awkward "Tell us about hiring that doesn't…") | `staffing/[slug]/page.tsx` |
| 86 | **/industries**: 24 sectors grouped into 5 operating groups (Technology & services, Health & life sciences, Industrial & engineering, Consumer/retail/distribution, Hospitality & travel) with jump nav, sticky group header + icon, rows with role lists; fake "Open" cursor removed | `industries/page.tsx` |
| 87 | **/workforce-management** lifecycle is one connected 6-node track (vertical on phones) with "continuity feeds the next requirement"; light CTA after the dark modules. **/payroll** adds a dark "every month" 4-step cycle (attendance → payroll run → statutory → reconcile) above the scope table | `workforce-management/page.tsx`, `payroll/page.tsx` |
| 88 | **/employers**: service finder added; duplicated label fixed ("/ Our commitments"); redundant buttons incl. mislabeled "Talk to Our Team → /staffing" removed; light CTA. **/candidates**: "Find a role." search panel (shared filters, full-width button on phones), new "After you apply" 3 steps. **/about**: filler labels removed, large ghost step numbers, tighter story spacing | `employers`, `candidates`, `about` pages |
| 89 | **/jobs**: visible filter labels, `role="search"`, result count (`aria-live`), "Clear filters", job rows with title/company + location/industry/experience + type tag + "View & apply"; empty state no longer claims "new roles weekly". **/jobs/[id]**: breadcrumbs, facts as a definition list. **/contact**: "What happens next" steps; forms show required markers, a clearer error (with the email fallback) and `role="status"` success | `jobs/page.tsx`, `jobs/[id]/page.tsx`, `contact/page.tsx`, `ContactForm.tsx`, `JobApplicationForm.tsx` |
| 90 | **Legal pages** use a shared `LegalPage` layout: contents list (sticky on desktop), numbered sections at a 68ch measure, `.prose-jn` typography, note callout, links to the sibling policies. **Text unchanged** | `LegalPage.tsx` (new), `privacy`, `terms`, `cookies` pages, `globals.css` |
| 91 | **/industries reverted to the previous 3-column card grid** at your request (grouped layout from #86 removed). The darker small-label green from #79 still applies to its "Capabilities" labels | `industries/page.tsx` |

Checked: `tsc` + `eslint` clean; production build OK (all 22 routes); 14 changed pages captured at 1440×900 and
375×812; no horizontal scroll at 375; skip link + keyboard focus checked; no console errors; `/jobs` filters,
"Clear filters" and `/staffing/<unknown>` 404 verified.

### 2026-11-05 (later) — Less empty space; mobile hero redesign
| # | Change | Files |
|---|---|---|
| 76 | **Spacing tightened site-wide** (54 class changes in 26 files): sections `py-24 lg:py-40`→`py-14 lg:py-24`, `py-24 lg:py-32`→`py-14 lg:py-20`, home CTA `py-32 lg:py-48`→`py-20 lg:py-28`, heading→content gaps `mt-20 lg:mt-28`→`mt-10 lg:mt-14` (and the other `mt-16/24` pairs), side-paragraph offset `lg:pt-24`→`lg:pt-16`, marquee and footer padding. Home page height 18,066 → ~16,100 px at 1440 wide. Home hero itself unchanged | all section components + inner pages |
| 77 | **Inner-page hero (`PageHero`) redesigned** — phones/tablets (<1024px): the visual comes **first**, directly under the navbar (composed art edge to edge, code-drawn art as a 16:10 card), then a compact **green pill label** (replaces the wrapping index/label row), smaller headline (`clamp(2.1rem,8.6vw,3.25rem)`) and description. Desktop: same two-column layout with less padding (`lg:pt-32 lg:pb-16`, was `lg:pt-44 lg:pb-20`), tall artwork capped at 600px, code-drawn art square instead of 4:5. Grid rows are pinned (`row-start-1`) because the visual is first in the DOM | `PageHero.tsx`, `visual/BrandVisual.tsx` (`imgClassName` prop) |
| 78 | Home *Workforce lifecycle*: alternating cards now overlap vertically on desktop (`lg:-mt-14`), removing the empty half beside each card; same-side cards keep clearance even when expanded | `home/WorkforceLifecycle.tsx` |

Checked: `tsc` + `eslint` clean; 11 inner pages at 1440×900 and 375×812, home at 1440 — no horizontal scroll.

### 2026-11-05 — Inner-page hero compositions
| # | Change | Files |
|---|---|---|
| 74 | **Designed hero visuals on 7 inner pages**, cut from the supplied mockups (frame, green shapes, outlines, icon badges and cards are part of the artwork): About (lead + team), Staffing (handshake, icon ring, *Right Talent. Right Fit.*), Industries (5 sector workers + industry icons), Workforce Management (5 module cards), Employers (handshake, HR office), Candidates (*Applied Successfully!*, profile card), Payroll (payroll summary, checklist, payslip). Each crop's background is colour-remapped to exactly `#FAF9F7` and its outer 5% feathered into it, so it sits on the page with no visible rectangle | `public/visuals/page-{about,staffing,industries,workforce,employers,candidates,payroll}-hero.webp` (new), `src/lib/visuals.ts` |
| 75 | New `composed` option on photo slots: `BrandVisual` shows composed artwork as-is (fade + rise entrance, no code-drawn frame); `PageHero` gives it a wider column (5/12, bleeding into the right margin) on desktop and runs it **edge to edge on phones** so the cards stay legible. Slots without a composed image (Jobs, Contact, the 4 service pages) keep the code-drawn frame + icon art | `visual/BrandVisual.tsx`, `PageHero.tsx`, `src/lib/visuals.ts` |

Checked: `tsc` + `eslint` clean; all 7 pages at 1440×900 and 375×812 — no horizontal scroll.

### 2026-10-27 — Vector logo
| # | Change | Files |
|---|---|---|
| 71 | **Logo vectorized** (the banner text "Job Nexus HR" was pixelated). Ribbon and "JN" traced from `logo.png` at 4× sub-pixel accuracy (OpenCV); the raster banner text replaced by **real glyph outlines in Geist SemiBold** (wght 680, OFL licence; IBM Plex could not be downloaded — no network in the build sandbox), same angle (−14.6°) and centre, ~6% larger for small-size legibility. `Logo` now renders an **inline SVG** (no image request, sharp at every size and on retina); `color="light"` swaps JN to off-white. Static copies `public/logo.svg` / `logo-light.svg` (6 KB each) and the PNGs re-rendered from the vector (53 KB, was 340/280 KB; still used for the Open Graph image) | `src/components/Logo.tsx`, `src/lib/jn-logo-vector.ts` (new, generated), `public/logo.svg`, `public/logo-light.svg`, `public/logo.png`, `public/logo-light.png` |
| 72 | `.claude/launch.json` added (`dev` → `pnpm dev`, port 3000) for the preview pane | `.claude/launch.json` |
| 73 | **Loading animation fixed** (its pixel-stepped "Job Nexus HR" text was the one the user saw): `jn-logo-paths.ts` regenerated from the clean vector (same 480×479 space: ×0.4918, offset −5.75/−6.3, so every wipe/clip coordinate still lines up) — ribbon, JN and Geist SemiBold wordmark; `counters` now empty (glyph outlines carry their own holes). Animation colours set to the exact brand values (`#15160E`, `#0E956A`, were `#14140E`/`#0F9B6C`). J/N clip regions overlap by 0.8 units, removing a faint hairline seam where the J and N halves met | `src/lib/jn-logo-paths.ts`, `src/components/LogoAnimation.tsx` |

### 2026-09-30 — Homepage photos
| # | Change | Files |
|---|---|---|
| 62 | Supplied photos wired into the 4 homepage slots: `audience-employers` (3 people over a laptop + report), `audience-candidates` (welcoming team of 4), `idea` (portrait, account lead + client with tablet), `cta` (operations lead, warehouse team behind) | `public/visuals/*.webp` (new), `src/lib/visuals.ts` |
| 63 | Photo slots gain optional `focus` (object-position, also the zoom origin) and `zoom` — the supplied photos keep empty space on the left for text, so the frames crop in on the people | `src/lib/visuals.ts`, `visual/BrandVisual.tsx` |

| 64 | `idea` photo replaced with the supplied "Fill the requirement" poster, **cropped to 960×1200 (right/bottom 60 %) so the baked-in headline text is removed** (it would compete with the section headline and isn't readable by search/screen readers); zoom removed. New file name `idea-consultation.webp` because the dev image optimiser kept serving the cached old `idea.webp`. **Rule: when replacing a photo, use a new file name.** | `public/visuals/idea-consultation.webp` (old `idea.webp` removed), `src/lib/visuals.ts` |
| 65 | **Idea section redesigned** (per request: show the complete poster incl. its text). Left: headline, one lead line and a 3-step "chain" whose steps 01–02 are the poster's own words (*Fill the requirement.* → *Build the workforce.*) and 03 *Grow together.*, with icon badges and a green line that draws in. Right (6/12): the **whole poster uncropped** (`idea-poster.webp`, 1280×1600) in a new `frame="full"` BrandVisual (rounded, soft shadow, green shape + outline strokes around it, nothing clipped), caption *"Continuity isn't a slogan here — it's how the work is run"*. Replaces #64's text-free crop (`idea-consultation.webp` deleted) | `home/TheIdea.tsx`, `visual/BrandVisual.tsx`, `src/lib/visuals.ts`, `public/visuals/idea-poster.webp` |
| 66 | **"Start here" (`Audience`) rebuilt to the supplied mockup**: intro header kept; below it two **full-bleed halves** (no card borders) — left light gradient, right forest-green gradient; `01`/`02` pill + mono label; bolder headlines (weight 600); left: 4-step journey (*Share Requirements → One Named Owner → Shortlist & Interview → Shift Roster Ready*, icons in mint circles, green arrows); right: 4 promises (*Real People / Not Bots, Genuine Roles / Not Fake Listings, Dedicated Recruiter / Who Calls You Back, Ongoing Support / From Start to Finish*, icons in solid green circles, divided columns); large rounded photos (left with a mint shape, right with chamfered corners + green ribbon), floating white notes that drift (*Faster Hiring / Higher Productivity*, *Your Next / Opportunity Awaits*). Each photo is a link (`/employers`, `/jobs`) — the separate CTA buttons were removed to match the mockup | `home/Audience.tsx` |
| 67 | Photos re-assigned: hiring ← team-of-4 photo (`audience-hiring-team.webp`), candidates ← woman-with-tablet photo (`audience-candidate-lead.webp`, stand-in — the mockup's smiling-woman-at-laptop photo was not supplied), CTA ← planning photo (`cta-planning.webp`). Old files deleted; new names avoid the image cache | `public/visuals/*`, `src/lib/visuals.ts` |
| 68 | **"Start here" photos cut straight from the mockup** (photo + frame + mint shape / green ribbon + note card, exactly as drawn): desktop `audience-hiring-cutout.webp` 942×426, `audience-candidate-cutout.webp` 902×431; phones get tight crops without the card (`*-cutout-m.webp`) plus a live `FloatNote` (card text would be ~6px). Served with `<picture>` + `getImageProps`. Halves now use the mockup's flat colours (`#FDFCFA` / `#072522`) so the cut-outs sit seamlessly; labels switched to sans uppercase, headlines weight 700, body 21px to match. Removed the `audience-employers` / `audience-candidates` photo slots from `visuals.ts` and their files | `home/Audience.tsx`, `src/lib/visuals.ts`, `public/visuals/audience-*-cutout*.webp` |
| 69 | **"Start here" phone layout built to the supplied mobile reference** (<640px): 4 journey steps in one row with arrows; portrait team photo (`audience-hiring-portrait-m.webp`, 976×964, cropped from the original team photo) with a green corner triangle and the *Faster Hiring* card overlapping the bottom centre; 2×2 candidate promises with cross dividers; candidate photo with chamfered bottom-right, green ribbon and the *Your Next Opportunity Awaits* card overlapping bottom-left (live `NoteCard`s, readable). From 640px up the desktop cut-outs are unchanged | `home/Audience.tsx`, `public/visuals/audience-hiring-portrait-m.webp` (new; `audience-hiring-cutout-m.webp` removed) |
| 70 | **Buttons restored in both halves (all screen sizes)** as the reference's closing block: employers — icon + rule, *Build great teams, faster.*, *Put the right people in the right roles — without the back and forth.*, solid forest rounded button **Tell us what you need →** `/contact`; candidates — green rule, *Real opportunities. Real support.*, *Whether you're starting out or ready for what's next…*, outlined green rounded button **Tell us what you need →** `/candidates`. Buttons are full-width on phones, auto width from 640px. Note: these rounded sans buttons are specific to this section (reference design); the rest of the site keeps the square mono buttons in §3 | `home/Audience.tsx` |

Checked: `tsc` + `eslint` clean; home at 1440×900 and 375×812, no horizontal scroll.

### 2026-09-29 — New tagline, custom icons, brand visuals, copy rewrite
| # | Change | Files |
|---|---|---|
| 53 | Tagline changed to **"Better Talent. Brighter Futures."** everywhere the old one appeared: metadata/OG, hero label, TheIdea headline, marquee, footer headline, mobile menu, About CTA strip + description, Staffing CTA | `layout.tsx`, `home/Hero.tsx`, `home/TheIdea.tsx`, `home/Marquee.tsx`, `Footer.tsx`, `Navbar.tsx`, `about/page.tsx`, `staffing/page.tsx` |
| 54 | **Custom JN icon set** (35 line icons with one green accent) + `IconBadge` chamfer tile, CSS states for hover/active/dark | `src/components/icons/JNIcon.tsx` (new), `globals.css` |
| 55 | **`BrandVisual`** — hero-style framed visual (chamfer mask, green shape, drawn outline) with designed fallback art; photo-slot manifest | `src/components/visual/BrandVisual.tsx` (new), `src/lib/visuals.ts` (new) |
| 56 | New home section **`Audience`** ("Start here": employer / candidate doors with visuals, icon benefits, CTAs); home sections renumbered to page order (/02–/11) | `home/Audience.tsx` (new), `app/page.tsx`, all `home/*` index labels |
| 57 | Icons added to: hero system flow, TheIdea cards, Comparison (check/cross + principle card), Industries (list, orbit centre tile, roles panel), Services rows, Lifecycle stages, Process steps, Proof columns | `home/*.tsx` |
| 58 | Framed visuals added to TheIdea, CTA, Team cards (photo slot / BrandArt instead of numerals) and every main inner-page hero (`PageHero` `visual` prop: about, staffing, 4 service pages, industries, workforce, payroll, employers, candidates, jobs, contact) | `PageHero.tsx`, `home/TheIdea.tsx`, `home/CTA.tsx`, `home/Team.tsx`, 10 `app/*/page.tsx` |
| 59 | Copy rewrite (conversion/psychology): hero sub-copy + candidate link, TheIdea story, Comparison pain/relief lines, Industries, Services, Lifecycle, Process steps, Team, Proof, CTA reassurance + "A real person replies" line, Footer paragraph, metadata description | `home/*.tsx`, `Footer.tsx`, `layout.tsx` |
| 60 | Fix during build-out: inner-hero visual collapsed to 0 width on desktop (`sm:mx-auto` on a grid item) → `lg:mx-0` | `PageHero.tsx` |
| 61 | **`ASSET-BRIEF.md`** — every photo slot, ratio/size, priority, shared style guide and a detailed prompt per image (plus hero replacement) | `ASSET-BRIEF.md` (new) |

Checked: `tsc` + `eslint` clean, `next build` OK (run with `--webpack` in a copy of the project so the running dev server's `.next` was not touched); home at 1440×900 and 375×812, `/about`,
`/staffing/volume-staffing`, `/employers` — no horizontal scroll.

### 2026-09-21 (final) — Homepage desktop fixes
| # | Severity | Issue → fix | Files |
|---|---|---|---|
| 45 | **High** | Marquees, industries strip and orbit did not move on desktop: a blanket `prefers-reduced-motion` rule disabled every CSS animation/transition on PCs with Windows "reduce motion" on (phones don't have it on, hence "works on mobile"). Rule removed; only smooth-scroll is switched off for that setting | `globals.css` |
| 46 | **High** | Home *Services* list: the six rows had no full-width span at `lg`, so they sat side by side and overlapped; the "+" cell also spilled into an implicit 13th column → rows now `lg:col-span-12`, "+" fits column 12 | `home/Services.tsx` |
| 47 | Medium | *Workforce lifecycle*: the centre vertical line ran through the section heading and intro text → line now lives only inside the stages block | `home/WorkforceLifecycle.tsx` |
| 48 | Medium | *Process*: connecting line struck through the step titles and numbers → moved to the dot row; numbers masked | `home/Process.tsx` |
| 49 | Medium | *Comparison* heading's first line ("Staffing is easy to sell.") was invisible (dark text on dark) on every screen size → `SectionHeader` gets a `dark` prop | `SectionHeader.tsx`, `home/Comparison.tsx` |
| 50 | Low | Process (home) and journey (Employers) step titles collided at 1024px → smaller type between `lg` and `xl` | `home/Process.tsx`, `employers/page.tsx` |
| 52 | **High** | Strip/marquee still frozen on the user's laptop after #45: their running `pnpm dev` server was serving stale CSS (still contained the old reduced-motion rule) because a `next build` had run against the shared `.next` folder. Dev server restarted with a clean `.next`; verified `animation-name` is `slide-strip`/`marquee` and transforms change over time at 1366×768 with reduce-motion on. See CLAUDE.md "Dev-server gotcha" | (process, no code) |
| 51 | Low | Industries strip had doubled rules (header rule + border + signature line) → single bordered band | `home/Hero.tsx` |

### 2026-09-21 (later still) — Homepage hero redesign
| # | Change | Files |
|---|---|---|
| 40 | Hero rebuilt to match the supplied desktop + mobile mockups: full-bleed masked team photo, `001 / 026` label, new headline layout, new sub-copy, circle-arrow "Let's work together" CTA, vertical People/Process/Progress tag, phone corner triangle | `home/Hero.tsx` |
| 41 | Hero photo cut out of the mockups (background keyed to transparent) into `hero-desktop.webp` / `hero-mobile.webp`, served via `<picture>` + `getImageProps` | `public/*` |
| 42 | Header: wordmark "Job Nexus HR" next to the logo, forest-green CTA (`--forest #042E27`), header rule on lg+ | `Navbar.tsx`, `globals.css` |
| 43 | Removed from the hero (per mockup): the "JN / 2026 — Operations Brief" meta bar, old sub-headline and the "Explore Our Services" button. Kept and moved directly below the hero: the industries strip and the Operations System grid | `home/Hero.tsx` |
| 44 | Headline lines no longer clip descenders (q, p) | `home/Hero.tsx` |

### 2026-09-21 (later) — Logo loading animation
| # | Change | Files |
|---|---|---|
| 35 | Added the supplied "Nexus Connection" logo animation as the site loader: plays on first load (1.8 s) and on every internal link click (1.1 s), full animation always completed, exit wipe 0.4 s | `src/components/SiteLoader.tsx`, `LogoAnimation.tsx`, `src/lib/jn-logo-paths.ts` |
| 36 | Time sync: loader ends when animation is done AND page is ready (load event / new route rendered), max +2.5 s wait; never longer than necessary | `SiteLoader.tsx` |
| 37 | Shared loader flag so hero/title entrances start as the loader lifts (they previously animated invisibly behind the loading screen); hero delays shortened to be relative to that moment | `src/lib/loader-state.ts`, `home/Hero.tsx`, `PageHero.tsx` |
| 38 | Removed old `LoadingScreen` and `PageTransition` (replaced by `SiteLoader`); layout now renders `<SiteLoader />` | `layout.tsx` (files deleted) |
| 39 | `.jn-loader-fade` keyframes for the click-started loader | `globals.css` |

### 2026-09-21 — Logo/favicon swap, full audit, mobile pass

**Branding**
| # | Change | Files |
|---|---|---|
| 1 | Replaced hand-drawn SVG logo with the official transparent PNG; trimmed empty padding; added light variant for dark backgrounds | `public/logo.png`, `public/logo-light.png`, `src/components/Logo.tsx` |
| 2 | `Logo` API simplified: removed `variant` prop (`mark`/`horizontal`/`full` were all replaced by one image); callers updated | `Logo.tsx`, `Navbar.tsx`, `Footer.tsx`, `LoadingScreen.tsx` |
| 3 | Navbar logo enlarged (`h-9`→`h-14`, scrolled `h-7`→`h-12`; header `h-14`→`h-16` when scrolled) so the ribbon is legible; footer logo `h-10 w-32`→`h-24`; loading-screen logo now height-driven | `Navbar.tsx`, `Footer.tsx`, `LoadingScreen.tsx` |
| 4 | Added favicon set (was missing entirely): `icon.png`, `apple-icon.png`, `favicon.ico` | `src/app/*` |
| 5 | OG image now `/logo.png`; added `viewport` + `themeColor`; `metadataBase` reads `NEXT_PUBLIC_SITE_URL` | `layout.tsx`, `src/lib/site.ts` |

**Bugs fixed**
| # | Severity | Issue → fix | Files |
|---|---|---|---|
| 6 | **High** | `next build` crashed ("DATABASE_URL is required") because the DB module threw at import → pool now created lazily | `src/db/index.ts` |
| 7 | **High** | `/jobs` search form did nothing (params ignored) → real filtering + sticky values + "no matches" state; inactive jobs hidden | `jobs/page.tsx` |
| 8 | **High** | Candidates page "Search Jobs" was a `<Link>` inside the form, so filters were dropped → real submit button | `candidates/page.tsx` |
| 9 | **High** | Home "Explore Service" links pointed to non-existent `/services/01…06` (404) → real service URLs | `home/Services.tsx` |
| 10 | **High (mobile)** | Home service/idea/lifecycle panels were hover-only, so unreachable on phones → tap support | `home/Services.tsx`, `TheIdea.tsx`, `WorkforceLifecycle.tsx` |
| 11 | Medium | Server actions trusted raw `FormData` (`String(null)` → `"null"`, no limits) → trim, cap, validate | `contact/page.tsx`, `jobs/[id]/page.tsx` |
| 12 | Medium | Job application form swallowed errors silently → shows error message | `JobApplicationForm.tsx` |
| 13 | Medium | `/jobs/[id]` threw on non-numeric/huge ids or DB error, and showed inactive jobs → validated, 404s | `jobs/[id]/page.tsx` |
| 14 | Medium | Applications could be stored for non-existent/inactive jobs → checked in action | `jobs/[id]/page.tsx` |
| 15 | Medium | Form labels weren't linked to inputs (a11y) → `htmlFor`/`id` | `ContactForm.tsx`, `JobApplicationForm.tsx`, `candidates/page.tsx` |
| 16 | Low | Full-page reloads on internal links (`<a>`) → `next/link` | `home/Industries.tsx`, `home/Team.tsx`, `home/Services.tsx` |
| 17 | Low | Hero said "Drag · Scroll · Explore" but strip isn't draggable → "Scroll · Explore" | `home/Hero.tsx` |
| 18 | Low | Hero headline block lacked the 1480px max-width used by every other row | `home/Hero.tsx` |
| 19 | Low | `applyAction` was exported from a page file → now module-private | `jobs/[id]/page.tsx` |

**Lint / code health** (before: 5 errors, 2 warnings → now 0/0)
| # | Change | Files |
|---|---|---|
| 20 | Removed `setState`-in-effect patterns (cursor mount flag, menu close on route, page transition) | `CustomCursor.tsx`, `Navbar.tsx`, `PageTransition.tsx` |
| 21 | Escaped apostrophes (`react/no-unescaped-entities`) | `candidates`, `terms`, `TheIdea`, `Proof`, `jobs` |
| 22 | Font `<link>` rule justified with an eslint-disable comment (it's site-wide, not per-page) | `layout.tsx` |
| 23 | Removed unused `Link` import; typed `JobApplicationForm` action as `Promise<unknown>` (no `any`) | `candidates/page.tsx`, `JobApplicationForm.tsx` |

**Mobile optimisation** (checked at 375px: no horizontal scroll on any of 16 routes)
| # | Change | Files |
|---|---|---|
| 24 | Desktop nav moved from `lg` (1024) to `xl` (1280): it overflowed between 1024–1279px. Burger covers the range | `Navbar.tsx` |
| 25 | Mobile menu scrolls on short screens (`overflow-y-auto`, `my-auto`), text `3xl` on phones, Esc to close, `aria-expanded`, Jobs link added | `Navbar.tsx` |
| 26 | Form fields 16px on <768px (no iOS focus-zoom); `html overflow-x: clip`; `-webkit-text-size-adjust` | `globals.css` |
| 27 | Payroll scope rows stack on phones (name column was 59px wide) | `payroll/page.tsx` |
| 28 | Hero 5-step system grid: smaller step labels on phones so "REQUIREMENT" fits | `home/Hero.tsx` |
| 29 | `/staffing` card header wraps instead of overflowing | `staffing/page.tsx` |
| 30 | Bigger tap targets (footer links, "Explore Service" links, burger 44px) | `Footer.tsx`, `staffing/page.tsx`, `home/Services.tsx`, `Navbar.tsx` |
| 31 | Custom cursor hidden on any touch/`pointer:coarse` device (iPad landscape showed a stray dot); appears only after first mouse move | `CustomCursor.tsx`, `globals.css` |
| 32 | Team cards: tap to reveal overlay | `home/Team.tsx` |

**Added**
| # | What | Files |
|---|---|---|
| 33 | `robots.txt` + `sitemap.xml` (17 URLs) | `src/app/robots.ts`, `sitemap.ts` |
| 34 | `.env.example`, `spec.md`, `PRICING.md`, `CLAUDE.md` | root |

---

## 8. Known issues / open items (NOT fixed — need a decision or content)

| # | Item | Why it's open |
|---|---|---|
| A | ~~Placeholder contact email~~ | **Resolved 2026-11-07 (#100)** — `info@jobnexushr.com`, set in `lib/site.ts` |
| B | **Form emails are built (EmailJS, #122) but need your keys** — until the three `NEXT_PUBLIC_EMAILJS_*` values are set, submissions are not emailed | Follow `EMAILJS-SETUP.md` (≈10 min), then send a test from /contact |
| C | **No admin UI** to add/close jobs or read submissions; jobs come from `scripts/seed.ts` or SQL | Product decision |
| D | ~~Cookies page mentions analytics cookies but no analytics is installed~~ | **Resolved 2026-11-13 (#135)** — GA4 installed and named on the Cookies page |
| E | **Client names "Pronto", "Elastic Run" and "Paytm" (added 2026-11-21, #220)** shown as direct clients (`home/Proof.tsx`, replaced Swiggy/Blinkit 2026-11-11). Official logos in place (Elastic Run SVG, Pronto tile) | Confirm you may display their names and logos |
| F | Legal pages are generic summaries (Privacy states "not legal advice") | Needs review by counsel |
| G | Headquarters shows "Bangalore, India" (#108); no street address yet | Needs the address |
| H | Basic spam protection only (hidden honeypot field, #122) — no rate limit or captcha | Add a captcha/rate limit if spam gets through |
| I | ~~Hero/payroll mock data shows "PR-2025-09" as static strings~~ | **Resolved 2026-11-06 (#93)** — the payroll mock now shows the monthly steps, no dates |
| J | ~~Loader on every hard load~~ **Resolved 2026-11-17 (#189)** — once per session, never on navigation. Original note: The intro loader plays on **every hard load** (1.8 s + exit), including the Jobs/Candidates search forms, which are plain GET form submits (full reload). It also starts only once JS has loaded, so on a slow connection there is a blank moment before it begins | Option: play the intro once per session, or make the search forms client-side |
| K | `Footer` year is fixed at build time | Rebuild each January, or make dynamic |
| L | `drizzle.config.json` has a hard-coded local DB URL | Switch to env before using with a real DB |
| M | `RevealText.tsx` and `Button.tsx` are unused | Harmless; delete if you want a leaner repo |
| N2 | The loader's real-time behaviour was verified with headless Chrome (desktop 1280×720 and phone 390×844); not tested on real iOS/Android devices | Test on a phone; tune `INTRO_MS`/`NAV_MS` if it feels long or short |
| N | Not tested with a live database in this audit (none available) — validation/filters were verified by build, types and the empty/error paths only | Run `drizzle-kit push` + seed and test forms end-to-end |
| R | **Reduced motion is deliberately NOT honoured for the site's animations** (see #45). People who enable the OS "reduce motion" setting still get marquees/strips and hover transitions (the logo loader also plays). To respect the setting, re-add a `@media (prefers-reduced-motion: reduce)` block in `globals.css` that stops `.marquee-track`, `.workforce-strip`, `.orbit-*` and sets short transition durations | Was resolved in #79, **reverted 2026-11-07 (#101)** at the owner's request — honouring the flag froze desktop animations on Windows |
| P | **Hero photo is cut from the design mockups** (likely AI-generated, ~890 px wide, ragged near-white edges). Fine as a stand-in; for launch replace with a licensed/original photo. Provide a large transparent PNG/WebP of the same composition, or the raw photo and I'll rebuild the mask + green shapes in CSS/SVG | Needs your photo or a licence decision |
| Q | Hero copy changed to the mockup text ("001 / 026", new sub-copy). The homepage no longer has an "Explore Our Services" button in the hero (Services section is directly below) | Say if you want it back |
| S | **New copy makes service promises** — incl. the mockup's *Faster Hiring / Higher Productivity*, *Not Bots*, *Not Fake Listings*, and e.g. "background checks arranged before day one", "payroll, PF / ESI and compliance handled for you", "a real person replies — not a ticket", "one recruiter who stays your contact". They describe services already listed on the site, but the owner should confirm each is true in practice | Owner review |
| T | **6 photo slots still show designed fallback art**: 5 team cards (Team section is currently off the home page) and Contact (uses its own sketch instead) — none are visible on the site today. Images cut from mockups are sharp on standard screens, slightly soft on retina | Nothing visible needs an image now |
| U | **"Start here" images are cut from the mockup** (~900 px wide, likely AI-generated, note cards baked in so their text isn't live). Fine on screens up to ~1440 px at 1×; slightly soft on retina/very wide screens. For launch, supply the two original photos at ≥1800 px and the frames/cards can be rebuilt in code (the previous live-card version is in change #66) | Needs originals if you want sharper images |
| O | ~~Logo PNGs are ~340 KB / ~280 KB~~ — resolved 2026-10-27: logo is now an inline SVG; PNGs 53 KB | Done |
| V | **Audit items that need the owner's facts** (from the 12 Nov 2026 UI/UX audit): 2–3 named testimonials, one case study with real numbers, compliance strip (CLRA licence, GST, PF/ESI registration, ISO if any), real founding year, employer turnaround promises (shortlist / first deployment — only if true), real photos of sites/teams/recruiters, Hindi/regional candidate pages, analytics funnel. Also confirm: the WhatsApp number (assumed +91 96061 97196) and the "We never charge candidates any fee" policy | Send the facts/photos; each slot is a small addition |
| X | **Claims added 2026-11-17 for the owner to confirm** (service/industry copy): identity and documents checked before placement; workers paid by bank transfer; LWF has employee + employer shares; managed payroll files under the client's registrations and the client approves each run; workers can raise pay queries with us directly; account manager visits sites, on-site coordinator depends on team size; sourcing via referrals, local networks, job boards and our jobs page; permanent roles include supervisors, store managers, accounts/HR/admin; "no fixed minimum" headcount; Bengaluru area names used as general geography on industry pages; "reply/call within one business day" (pre-existing, now also in QuickEnquiry) | Owner review; edit the content files in `src/content/` |
| AA | **Pan-India claims to confirm (2026-11-20, #211–212):** we hire for sites anywhere in India ("we recruit wherever your sites are"); out-of-state accounts are run by an account manager at the Bengaluru head office; the account manager "can visit or walk through the site with you on a call" (are visits outside Bengaluru real?); industry pages still sort Bengaluru openings first (`inBengaluru` in `lib/industries.ts`); festive article URL still ends `-bengaluru` (rename needs a 301); SEO head terms moved from "… in Bangalore" to "… in India" (more competition; Bengaluru local search now relies on the head office, Business Profile and `/jobs/in/bengaluru`) | Owner review |
| Y | **Legal articles need adviser review** — the two compliance articles state the Labour Codes position as checked on 2026-11-17 and say plainly where it is unsettled (Karnataka rules still draft; EPF/ESI scheme carry-over ending; Social Security Code partly in force) | Review before launch, re-check quarterly |
| Z | **No photos yet** for contract staffing and the three industry pages (designed fallback art shows) | Supply photos; slots in `lib/visuals.ts` |
| W | **Legal facts the owner must add** (see `LEGAL-CHECK.md`): CLRA / Shops & Establishments licence numbers; confirm 24-month retention, 72 h acknowledgement / 30-day resolution, founding year in JSON-LD; lawyer review of policy text | Fill `LEGAL` in `src/lib/site.ts` |
