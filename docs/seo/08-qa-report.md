# Job Nexus HR: independent QA and SEO audit

Date: 2026-11-17 · Branch: `redesign-seo-2026-11` · Auditor: independent QA pass (I did not build these pages).
Target: a production build (`NEXT_DIST_DIR=.next-verify-qa`) served by `next start -p 3400`. The owner's dev server on :3000 was not touched.
Scope: all 90 URLs in `/sitemap.xml`, plus `/staffing/bgv`, `/staffing/nonsense`, `/this-page-does-not-exist-qa`, `/jobs?q=picker` and `/contact?service=contract-staffing`.

## 1. Summary of findings

| # | Severity | Finding | Status |
|---|---|---|---|
| 1 | **High** | The `/staffing/compliance` FAQ asks "Do you hold a contract labour licence?" and answered "Our company registrations and licence details are shared…". Under that question, the answer implies a licence is held, which breaks the owner rule (CLRA licence pending). This answer is also emitted in FAQPage JSON-LD. | **Fixed**: `src/content/services/compliance.tsx:222` now says "We confirm our licence position in writing, with our company registrations, during onboarding…" |
| 2 | High | Lab performance is poor on mobile (local Lighthouse): Performance 51–55, TBT 1.7–2.5 s and LCP about 4.3 s on all three pages tested. The causes are the intro loader, which drives a React re-render every frame on a first visit; always-on infinite SVG icon animations (Style & Layout about 3.3–3.8 s of main-thread time); and about 265 KB of gzipped JS on every route. See §6. | Open – recommended |
| 3 | Medium | Small green text failed AA. The active desktop nav item (15 px, `#0E956A` on off-white) measured 3.61:1. | **Fixed**: `src/components/Navbar.tsx:283`, active colour changed to `text-dark-green` (`#0A6E4F`) |
| 4 | Medium | ContactForm floating labels failed AA: `text-ink/50` at 15 px measured about 3.5:1, `text-ink/55` at 11 px about 3.9:1, and the green focus label about 3.8:1. | **Fixed**: `src/components/ContactForm.tsx:108`. Labels now use ink/70 and ink/65, and the focus label uses dark green |
| 5 | Medium | Mobile menu: pressing Esc closed the menu but dropped focus to `<body>`. | **Fixed**: `src/components/Navbar.tsx:193, 240–243, 369`. Focus now returns to the "Open menu" button (verified) |
| 6 | Medium | Mobile menu: the panel is `role="dialog" aria-modal="true"` but does not trap focus. After about 14 Tabs, focus moves into the page behind the menu. | Open – recommended. This needs a small focus trap that also covers the close button, which sits in the header outside the dialog |
| 7 | Medium | `og:image` is the same `/og.png` on all 92 pages. It is present everywhere but not page-specific. | Open – recommended (per-page OG images, e.g. via `opengraph-image.tsx`) |
| 8 | Medium | `prefers-reduced-motion` is only partly honoured. The loader and the hero `jn-rise` are switched off, but 11 infinite icon animations keep running on the home page (`globals.css` §"Animated icons"). This is a recorded owner decision (spec §8 R, comment at `globals.css:624`). | Open – needs owner. It conflicts with the brief ("reduced-motion respected") and with WCAG 2.3.3 |
| 9 | Low | `/about` skipped a heading level (H1 → H3). | **Fixed**: `src/app/about/page.tsx:70`. The "We sell continuity…" line is now an H2, with the same classes and look |
| 10 | Low | "Reply within one business day" (pre-existing, approved) has two new variants: QuickEnquiry "We call you within one business day" (`sections/QuickEnquiry.tsx:8`, `QuickEnquiryForm.tsx:125`, on every service and industry page) and `/insights` "an account manager will come back within one business day" (`insights/page.tsx:91`). | Open – needs owner (confirm the call-back variant is covered by the approval) |
| 11 | Low | Client names outside the Pronto/Elastic Run section: D-Mart appears as the hiring company on four live job pages, e.g. `/jobs/supervisor-job-bhiwandi-mumbai-d-mart-659`. These come from the Valiro feed, not site copy. | Open – needs owner (confirm job-feed client names may be shown) |
| 12 | Low | `src/lib/llms-static.ts:2` says "from a few specialist hires to hundreds of shift workers". This is a capacity claim with a magnitude. | Open – needs owner |
| 13 | Low | Approved wording "registrations and licence details are shared during onboarding" appears on 9 pages. It is compliant per plan §1, but "licence details" still presupposes a licence exists. | Open – needs owner. Consider "licence position", as used in the Karnataka article and now the compliance FAQ |
| 14 | Low | Touch targets under 44 px: `/contact` brief chips ("+ Roles" etc., 28 px high); article breadcrumbs (25 px) and byline link (14 px); desktop mega-menu chevrons (28×32, pointer only, meets WCAG 2.5.8's 24 px). Nav, CTAs, the menu button (44×44) and FAQ toggles (≥ 44 px) all pass. | Open – recommended |
| 15 | Low | ContactForm uses native browser validation, so errors show as browser bubbles rather than in-page text. Its optional phone field accepts "abc12" because it has no pattern. QuickEnquiry has full in-page errors. | Open – recommended |
| 16 | Low | Head-term overlap: `/staffing` ("Manpower consultancy in Bangalore") and `/workforce-management` ("Manpower outsourcing…") both lead with "manpower". This follows the plan's keyword map, but watch Search Console for cannibalisation. | Open – monitor |
| 17 | Low | HTML weight: service pages are 260–280 KB and `/jobs` is 491 KB, mostly the RSC payload duplicating content. | Open – recommended |
| 18 | Info | 404s: 404 status, a single `noindex`, no canonical, no OG tags (fine). `/staffing/bgv` → **308** `/staffing`. `/jobs?q=picker` → 200, `noindex, follow`. `/contact?service=…` → canonical `/contact`. | Pass |

No Critical findings. Nothing broken in links, canonicals, duplicate titles, JSON-LD parsing, or ratings/reviews.

## 2. Status codes, metadata and structured data

**Crawl result (after fixes):** 90 sitemap URLs, 91 pages reached by links from `/`, **0 broken internal links, 0 orphans**. Every link returns 200; the only redirect is `/staffing/bgv` (308 → 200).

**Click depth from `/`:** every service page, `/payroll`, `/workforce-management`, `/industries`, all 3 industry pages, `/insights` and 4 of the 6 articles are at depth **1**. The other two articles (`questions-to-ask-staffing-agency`, `festive-season-staffing-plan-bengaluru`) are at depth **2**. All are within the ≤ 3 target.

**Titles:** all unique and all ≤ 60 characters. The longest are exactly 60: `/insights/contract-staffing-vs-…`, `/jobs/delivery-associate-job-belapur-…`, `/jobs/picker-job-mira-road-…`, `/jobs/housekeeping-job-newtown-…` and `/jobs/role/process-associate`. None are over the limit.
**Descriptions:** all between 127 and 155 characters. Outliers below 140 (none below 120): `/register` 139, `/contact` 137, `/jobs/role/process-associate` 127, `/jobs/in/bhiwandi` 129, `/jobs/role/delivery-rider` 129, plus job pages at 132–139. None are over 160. No duplicate titles, descriptions or H1s, except the expected query-string and 404 variants.
**Canonical:** self on every indexable page. **og:title / og:url:** present and page-specific everywhere. **og:image:** present but identical everywhere (finding 7).
**H1:** exactly one on every page. Heading skips: none after fix 9.

**JSON-LD:** every block parses (0 errors). Organization + EmploymentAgency and WebSite are on every page. BreadcrumbList is on deep pages. Service hubs and industry pages have FAQPage; articles have Article; listings have CollectionPage/ItemList. **No Rating/Review anywhere.** **JobPosting appears only on the 37 single job pages.** **FAQPage:** on 14 pages, and every question and answer in the markup is visible in the page text (0 mismatches); articles have none. **Organization description:** "…contract staffing, bulk hiring, permanent recruitment, managed payroll, PF/ESI statutory compliance and workforce management…". It does not mention background verification.

### Per-URL metadata table (post-fix crawl)

| URL | Status | Title len | Desc len | H1 | Canonical | Robots | OG title+url | Headings | Page-specific JSON-LD |
|---|---|---|---|---|---|---|---|---|---|
| `/` | 200 | 44 | 151 | 1 | self | index, follow | yes | ok | FAQPage |
| `/about` | 200 | 50 | 152 | 1 | self | index, follow | yes | ok (was h1→h3) | Org, WebSite only |
| `/staffing` | 200 | 48 | 152 | 1 | self | index, follow | yes | ok | CollectionPage, BreadcrumbList, FAQPage |
| `/staffing/contract-staffing` | 200 | 53 | 152 | 1 | self | index, follow | yes | ok | BreadcrumbList, FAQPage |
| `/staffing/volume-staffing` | 200 | 46 | 154 | 1 | self | index, follow | yes | ok | BreadcrumbList, FAQPage |
| `/staffing/permanent-recruitment` | 200 | 58 | 154 | 1 | self | index, follow | yes | ok | BreadcrumbList, FAQPage |
| `/payroll` | 200 | 56 | 149 | 1 | self | index, follow | yes | ok | BreadcrumbList, FAQPage |
| `/staffing/compliance` | 200 | 57 | 148 | 1 | self | index, follow | yes | ok | BreadcrumbList, FAQPage |
| `/workforce-management` | 200 | 57 | 148 | 1 | self | index, follow | yes | ok | BreadcrumbList, FAQPage |
| `/industries` | 200 | 47 | 154 | 1 | self | index, follow | yes | ok | CollectionPage, BreadcrumbList, FAQPage |
| `/industries/warehousing-logistics` | 200 | 53 | 151 | 1 | self | index, follow | yes | ok | BreadcrumbList, FAQPage |
| `/industries/ecommerce-quick-commerce` | 200 | 56 | 147 | 1 | self | index, follow | yes | ok | BreadcrumbList, FAQPage |
| `/industries/retail` | 200 | 50 | 149 | 1 | self | index, follow | yes | ok | BreadcrumbList, FAQPage |
| `/insights` | 200 | 59 | 140 | 1 | self | index, follow | yes | ok | CollectionPage, ItemList, BreadcrumbList |
| `/employers` | 200 | 48 | 150 | 1 | self | index, follow | yes | ok | WebPage, BreadcrumbList, FAQPage |
| `/candidates` | 200 | 54 | 152 | 1 | self | index, follow | yes | ok | Org, WebSite only |
| `/register` | 200 | 53 | 139 | 1 | self | index, follow | yes | ok | Org, WebSite only |
| `/jobs` | 200 | 58 | 140 | 1 | self | index, follow | yes | ok | ItemList, BreadcrumbList |
| `/contact` | 200 | 52 | 137 | 1 | self | index, follow | yes | ok | Org, WebSite only |
| `/privacy` | 200 | 29 | 149 | 1 | self | index, follow | yes | ok | Org, WebSite only |
| `/terms` | 200 | 27 | 146 | 1 | self | index, follow | yes | ok | Org, WebSite only |
| `/cookies` | 200 | 28 | 150 | 1 | self | index, follow | yes | ok | Org, WebSite only |
| `/insights/contract-staffing-vs-third-party-payroll-vs-permanent-hiring` | 200 | 60 | 150 | 1 | self | index, follow | yes | ok | Article, BreadcrumbList |
| `/insights/pf-esi-responsibility-contract-staff` | 200 | 54 | 152 | 1 | self | index, follow | yes | ok | Article, BreadcrumbList |
| `/insights/contract-labour-compliance-checklist-karnataka` | 200 | 56 | 148 | 1 | self | index, follow | yes | ok | Article, BreadcrumbList |
| `/insights/reduce-early-attrition-warehouse-hires` | 200 | 53 | 146 | 1 | self | index, follow | yes | ok | Article, BreadcrumbList |
| `/insights/questions-to-ask-staffing-agency` | 200 | 53 | 145 | 1 | self | index, follow | yes | ok | Article, BreadcrumbList |
| `/insights/festive-season-staffing-plan-bengaluru` | 200 | 53 | 149 | 1 | self | index, follow | yes | ok | Article, BreadcrumbList |
| 37 × `/jobs/<slug>` | 200 | 38–60 | 132–155 | 1 | self | index, follow | yes | ok | JobPosting, BreadcrumbList |
| 7 × `/jobs/in/<city>` | 200 | 44–48 | 129–152 | 1 | self | index, follow | yes | ok | ItemList, BreadcrumbList |
| 10 × `/jobs/role/<role>` | 200 | 40–60 | 127–154 | 1 | self | index, follow | yes | ok | ItemList, BreadcrumbList |
| 8 × `/jobs/role/<role>/<city>` | 200 | 50–59 | 138–149 | 1 | self | index, follow | yes | ok | ItemList, BreadcrumbList |
| `/staffing/bgv` | **308 → /staffing** | — | — | — | — | — | — | — | — |
| `/staffing/nonsense` | 404 | 29 | — | 1 | none | noindex | no (fine) | ok | Org, WebSite only |
| `/this-page-does-not-exist-qa` | 404 | 29 | — | 1 | none | noindex | no (fine) | ok | Org, WebSite only |
| `/jobs?q=picker` | 200 | 26 | 139 | 1 | none | noindex, follow | yes | ok | ItemList, BreadcrumbList |
| `/contact?service=contract-staffing` | 200 | 52 | 137 | 1 | `/contact` | index, follow | yes | ok | Org, WebSite only |

## 3. Rendering without JavaScript

Raw HTML (curl, no JS) for `/`, `/staffing/contract-staffing`, `/industries/warehousing-logistics` and `/insights/questions-to-ask-staffing-agency` contains the H1, the body copy and every FAQ question and answer. The only `opacity:0` inline styles are on decorative, `aria-hidden` elements: custom-cursor dots, registration-mark SVGs, one chamfer icon tile and SVG accent paths. No text is hidden. In a browser with JS disabled (375 px), the H1 has opacity 1, the loader overlay is `display:none`, no `main h2/p` is hidden, and there is no horizontal scroll (`screens/qa-home-nojs-375.png`).

## 4. Content claims audit

Grep over `src/content/**`, `src/components/**`, `src/app/**` and `src/lib/**` (copy-bearing). Tailwind classes (`leading-*`, `%` in CSS) and code comments are excluded.

| Hit | File:line | Complies? |
|---|---|---|
| Prices / fee ranges / calculators | none found | ✅ |
| ₹ amounts | `jobs/JobHub.tsx:9`, `lib/valiro.ts:576–579` (job salary data); `insights/articles/pf-esi-responsibility.tsx:133,139,239,241` (statutory EPF ₹25,000 / ESI ₹21,000 wage limits, cited to EPFO/ESIC) | ✅ salary data and cited law, not pricing |
| % in copy | none (only CSS / `100% remote` code comment) | ✅ |
| Counts of people/clients | `lib/llms-static.ts:2` "hundreds of shift workers" | ⚠ owner (finding 12) |
| Form option ranges | `lib/enquiry-options.ts:20` headcount ranges; `RegisterForm.tsx:23` "5+ years"; `ContactForm.tsx:124` urgency options | ✅ inputs, not claims |
| "guarantee" | `terms/page.tsx:9,48` ("no guarantee of employment") | ✅ negative/legal |
| "licen…" (CLRA) | `content/services/compliance.tsx:221–222` FAQ answer implied a licence is held | ❌ → **fixed** |
| "licen…" (approved wording) | `employers/page.tsx:164`, `content/industries/ecommerce-quick-commerce.tsx:173`, `retail.tsx:179`, `warehousing-logistics.tsx:181`, `content/services/compliance.tsx:155`, `contract-staffing.tsx:186,230`, `payroll.tsx:177`, `volume-staffing.tsx:139`, `lib/llms-static.ts:2` | ✅ per plan §1 (wording note: finding 13) |
| "licen…" (articles, general law with citations) | `questions-to-ask-agency.tsx:22,62–71,178`; `karnataka-contract-labour-checklist.tsx:12,37,98–112,166,195,210–211`; `festive-season-plan.tsx:91–92`; `contract-vs-payroll-vs-permanent.tsx:129–131` | ✅ no claim about Job Nexus HR's own licence; Karnataka 210–211 tells readers to ask "any agency, including us" for the licence position |
| "licen…" (driving / forklift licences of candidates) | `ecommerce-quick-commerce.tsx:103,185`; `warehousing-logistics.tsx:201` | ✅ |
| Footer licence line | `Footer.tsx:249–255` (`LEGAL_INFO.licences` is empty, renders nothing) | ✅ |
| "certified" / ISO / award / "No. 1" / "leading" / "fastest" | none in copy | ✅ |
| "best" | `festive-season-plan.tsx:15,22,189`; `questions-to-ask-agency.tsx:131`; `ecommerce-quick-commerce.tsx:156`; `contract-staffing.tsx:145` ("suits best") | ✅ ordinary usage, not superlative claims |
| "within N days/hours" | `contact/page.tsx:12,27,122,136,207`, `ContactForm.tsx:224` "reply within one business day" | ✅ pre-existing approved claim (flagged as instructed, not removed) |
| ″ | `sections/QuickEnquiry.tsx:8`, `sections/QuickEnquiryForm.tsx:125` "call you within one business day"; `insights/page.tsx:91` "come back within one business day" | ⚠ owner (finding 10) |
| ″ | `privacy/page.tsx:184` acknowledge requests within 72 hours (legal policy); `karnataka-contract-labour-checklist.tsx:226` objections within 45 days (statutory) | ✅ |
| Replacement term | every mention says it is agreed and written into the contract before work starts; no numbers or "free replacement" | ✅ |
| Client names | `home/Clients.tsx:9–10` Pronto, Elastic Run (existing section; permission still an open owner item); D-Mart, Elastic Run and Pronto in live job-feed data | ⚠ owner (finding 11) |
| Background verification as a service | none. `staffing/[slug]/page.tsx:9` retires `bgv` → `/staffing`; `privacy/page.tsx:86` "agreed background checks" for placed workers (data-use purpose); Organization JSON-LD has no BGV | ✅ |
| Statistics / testimonials / awards | none found | ✅ |

## 5. Duplication

Paragraphs of 70 or more characters repeated verbatim across the 13 home, service, industry and hub pages:
- Shared enquiry block (intro steps, form, "You get a clear proposal…") on 12 pages. Expected and excluded.
- Insight teaser cards (title and dek) repeated on 2–7 pages. These are link cards, which is acceptable.
- **One real repeat:** home "How it works" step 01 ("You brief us. Roles, numbers, shifts, location…") is identical on `/staffing/contract-staffing`. Low; consider rewording one.
- No FAQ answer is repeated verbatim between pages.

Titles and H1s: each page leads with its own head term (staffing company / manpower consultancy / contract staffing company / bulk hiring agency / permanent recruitment services / statutory compliance services / payroll outsourcing services / manpower outsourcing / warehouse staffing agency / e-commerce staffing services / retail staffing agency). The only overlap is "manpower" (finding 16).

## 6. Performance (local lab, not field data)

Lighthouse 12.6.1, default mobile preset (simulated 4× CPU slowdown, slow 4G), headless Chromium 1187. Run against `next start` on localhost on a machine with benchmarkIndex 847 while other processes ran. **These are local lab numbers, not Core Web Vitals field data,** and they are noisy. Use PageSpeed Insights or CrUX on the deployed site for real numbers.

| URL | Perf | A11y | Best pr. | SEO | FCP | LCP | TBT | CLS | LCP element |
|---|---|---|---|---|---|---|---|---|---|
| `/` | 51 | 100 | 100 | 100 | 2.2 s | 4.4 s | 2,450 ms | 0.004 | hero photo (render delay 2.1 s) |
| `/staffing/contract-staffing` | 51 | 100 | 100 | 100 | 2.6 s | 4.4 s | 1,710 ms | 0.033 | hero intro paragraph (render delay 3.9 s) |
| `/insights/questions-to-ask-staffing-agency` | 55 | 100 | 100 | 100 | 2.4 s | 4.2 s | 1,780 ms | 0.002 | article dek (render delay 3.7 s) |
| `/` with `--force-prefers-reduced-motion` (no loader) | 58 | — | — | — | 2.6 s | 4.3 s | 1,000 ms | 0.004 | — |

Likely causes:
- **Main-thread work, not bytes.** Total transfer is only 504–544 KB and render-blocking savings are 0 ms. Main-thread time is 9–10 s under throttling: Style & Layout about 3.3 s, script evaluation about 2.5 s.
- **Intro loader.** On a fresh session (every Lighthouse run, and every real first visit), `SiteLoaderOverlay` calls `setT` on every animation frame, re-rendering `LogoAnimation` for about 1 s. Removing it (reduced-motion run) cuts TBT from 2,450 to 1,000 ms.
- **Infinite icon animations.** `jn-draw` animates `stroke-dashoffset`, and others animate transforms on SVG children. None of these run on the compositor, so the page keeps restyling forever. This is the main Style & Layout cost and remains with reduced motion on.
- **JS size.** First-load JS is about **845–857 KB raw / 257–265 KB gzip on every route** (12 scripts). The largest chunk is 221 KB raw / 69 KB gz (framework plus `motion`), then 147 KB, 134 KB and 110 KB. That is uniform rather than one outlier, but heavy for a content site. Lighthouse also estimates 49–52 KiB unused JS and 13 KiB legacy polyfills.
- Text LCP render delay of about 3.7 s with FCP at 2.4 s points at main-thread contention at hydration.

First-load JS per route (Next 16/Turbopack no longer prints sizes, so this was measured from the script tags each page loads):

| Route | Scripts | JS raw | JS gzip | CSS gzip | HTML |
|---|---|---|---|---|---|
| `/` | 12 | 857 KB | 265 KB | 20 KB | 272 KB |
| `/staffing`, `/staffing/contract-staffing`, `/payroll`, `/industries/warehousing-logistics`, article | 12 | 857 KB | 265 KB | 20 KB | 187–278 KB |
| `/insights`, `/register`, `/about` | 12 | 845 KB | 261 KB | 20 KB | 136–152 KB |
| `/contact` | 12 | 852 KB | 263 KB | 20 KB | 161 KB |
| `/jobs` | 12 | 853 KB | 263 KB | 20 KB | **491 KB** |
| `/jobs/role/picker`, single job page | 11 | 836 KB | 257 KB | 20 KB | 179–229 KB |

## 7. Mobile and accessibility (375×812 and 1440×900)

Pages: `/`, `/staffing/contract-staffing`, `/payroll`, `/industries/warehousing-logistics`, `/insights/questions-to-ask-staffing-agency`, `/contact`.

| Check | Result |
|---|---|
| Horizontal scroll | none on any page at either width (scrollWidth − innerWidth = 0) |
| Touch targets | Menu button 44×44; header CTAs, FAQ toggles (327×70–110 mobile, 780×78 desktop) pass. Under 44 px: finding 14 |
| Mobile menu | opens; Services group expands to 7 links, Industries to 4 (both rows 327×71); Esc closes and unlocks body scroll; focus now returns to "Open menu" (fixed). No focus trap (finding 6) |
| Keyboard order | From the top of the page: Skip to content → logo → About → Services → services chevron → Industries → industries chevron → Employers → Candidates…, which is logical. Focus is visible (outline or ring) on every stop sampled, including the `/contact` email/phone cards (1 px ink outline, `screens/qa-contact-focus-email-1440.png`) |
| FAQ toggles | `<details>/<summary>` open and close on click and keyboard on every page tested |
| Image alt | every `<img>` has an `alt` attribute (decorative images use `alt=""` inside `aria-hidden` wrappers) |
| Contrast (small text, computed) | Small mono green labels resolve to dark green `#0A6E4F` on light surfaces (4.7:1+) and to bright green on dark surfaces. Failures found and fixed: active nav item and ContactForm labels (findings 3–4). Remaining: green required "*" on `/contact` labels (3.8:1, decorative marker) and the `0/5000` counter (ink/40, about 2.8:1), both Low |
| Reduced motion | loader does not play; `jn-rise` off; icon loops still run (finding 8) |
| Console errors | none on any page at either width (external requests were blocked in the test, and nothing failed because of it) |

Screenshots in `docs/seo/screens/`: `qa-home-375.png`, `qa-home-1440.png`, `qa-contract-staffing-{375,1440}.png`, `qa-payroll-{375,1440}.png`, `qa-warehousing-logistics-{375,1440}.png`, `qa-questions-to-ask-staffing-agency-{375,1440}.png`, `qa-contact-{375,1440}.png`, `qa-menu-375.png`, `qa-menu-open-375.png`, `qa-contact-focus-email-1440.png`, `qa-home-nojs-375.png`, `qa-loader-first-load-1440.png`, `qa-form-quick-errors-375.png`, `qa-form-quick-send-error-375.png`, `qa-form-contact-errors-375.png`, `qa-form-contact-send-error-375.png`.

## 8. Forms (network send blocked)

All non-localhost requests and **all POSTs** (server actions and EmailJS) were aborted at the browser, so no email was sent and nothing was written to the database.

| Form | Empty submit | Bad email / phone | Missing consent | Send fails | Analytics |
|---|---|---|---|---|---|
| QuickEnquiry (`/staffing/contract-staffing`, service pre-selected "Contract, temporary or seasonal staff") | 4 in-page errors plus summary; focus moves to Name | "Please check the phone number…" and "That email address doesn't look right." | "Please tick the box…" | "Your enquiry didn't go through… call +91 96061 97196 or email…" | only `employer_form_start {form, service}`; no submit event on failure |
| ContactForm (`/contact?service=contract-staffing`, prefilled "I'm hiring" and the matching need) | blocked by native validation; focus to Name | email: native; phone: **not validated** (finding 15) | native `required` | "Something went wrong. Please try again…" | no events |

`window.dataLayer` stays undefined until cookie consent. The test did not accept the banner. All `jn-track` events were captured instead: none contained the typed name, company, email, phone or message.

## 9. Loader

| Check | Result |
|---|---|
| Fresh session | plays (`html[data-jn-intro]` set before first paint) and is gone about 1.2 s after navigation commit (`qa-loader-first-load-1440.png`) |
| Internal navigation | does not play |
| Reload in the same session | does not play |
| Reduced motion | does not play |
| JS disabled | overlay `display:none`; page fully readable |

## 10. Edits made by this audit

| File:line | Change |
|---|---|
| `src/content/services/compliance.tsx:222` | FAQ "Do you hold a contract labour licence?" answer no longer implies a licence is held |
| `src/components/Navbar.tsx:283` | active desktop nav colour `text-green` → `text-dark-green` (AA) |
| `src/components/Navbar.tsx:193, 240–243, 369` | `menuBtnRef`; Esc returns focus to the menu button |
| `src/components/ContactForm.tsx:108` | floating label colours ink/55 → ink/70, ink/50 → ink/65, focus green → dark green (AA) |
| `src/app/about/page.tsx:70` | "We sell continuity…" `<p>` → `<h2>` (fixes the H1 → H3 skip; same classes) |

`spec.md` and `PRICING.md` were not edited, as instructed. The owner or builder should log these five edits in `spec.md §7` and `PRICING.md §5`.

## 11. Final checks

- `npx tsc --noEmit`: clean (exit 0)
- `npx eslint .`: clean (exit 0)
- `NEXT_DIST_DIR=.next-verify-qa npx next build`: success, 99/99 static pages, before and after the fixes. The post-fix re-crawl shows 0 broken links, 0 orphans, 0 heading skips and 0 JSON-LD errors.
- Cleanup: the :3400 server is stopped, `.next-verify-qa` is deleted, and the two `.next-verify-qa` include lines the build added to `tsconfig.json` are removed (file restored byte for byte). The dev server on :3000 was left running.

## 12. Commands used

```bash
# build and serve (separate dist dir; the :3000 dev server untouched)
NEXT_DIST_DIR=.next-verify-qa npx next build
NEXT_DIST_DIR=.next-verify-qa npx next start -p 3400

# crawl / metadata / JSON-LD / links / depth (Node 22 fetch; scripts kept in the session scratchpad)
node audit.mjs > audit.json     # sitemap + extra URLs: status, title, description, canonical, robots, OG, H1, heading skips, JSON-LD parse/types/ratings; BFS crawl from /
node faq.mjs                    # FAQPage Q&A visible in page text; opacity:0 / hidden wrappers in raw HTML
node dup.mjs                    # verbatim paragraph repeats across home/service/industry pages; titles and H1s
node js.mjs                     # first-load JS/CSS/HTML per route (raw + gzip)
curl -s http://localhost:3400/<path>   # raw-HTML (no-JS) checks

# browser checks: Playwright 1.55 (cached npx copy) + Chromium 1187, external requests and all POSTs aborted
NODE_PATH=<npx cache>/node_modules node ui.cjs docs/seo/screens   # 375/1440 audits, menu, forms, loader, reduced motion, no-JS
NODE_PATH=<npx cache>/node_modules node ui2.cjs docs/seo/screens  # keyboard order from top, focus styles, menu focus

# Lighthouse 12.6.1, mobile preset
CHROME_PATH=<ms-playwright>/chromium-1187/chrome-win/chrome.exe \
  lighthouse http://localhost:3400/<path> --chrome-flags="--headless=new" --output=json \
  --only-categories=performance,accessibility,best-practices,seo
lighthouse http://localhost:3400/ --chrome-flags="--headless=new --force-prefers-reduced-motion" --only-categories=performance

npx tsc --noEmit
npx eslint .
```
