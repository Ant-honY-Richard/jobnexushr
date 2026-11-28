# Job Nexus HR — Redesign and SEO programme: final report

Date: 2026-11-17 · Branch `redesign-seo-2026-11` (not committed, not deployed) · Supporting documents in `docs/seo/`.

Status labels used below: **Verified** (checked on a production build by someone other than the builder, or
measured), **Implemented, not independently verified**, **Planned**, **Blocked** (needs access or the owner).

---

## A. Before and after

| Area | Before (live site, 2026-11-17) | After (branch) | Status |
|---|---|---|---|
| Positioning | Brand-led hero ("The right people, in the right roles") with no service or city | H1 "Staffing company in Bangalore, built so people stay."; "We know who we're sending, which is why they stay." | Verified |
| Service pages | 4 pages of 126–147 words; no problem, FAQs, industries or form | 7 deep pages of ~900–1,200 words, each with its own head keyword, layout, FAQs and enquiry form | Verified |
| Missing pages | No contract staffing, industry or insights pages | Contract staffing (+ temporary, seasonal); warehousing & logistics, e-commerce & quick-commerce, retail; insights hub + 6 articles | Verified |
| BGV | Standalone service | Step inside hiring; `/staffing/bgv` 308 → `/staffing` (owner decision) | Verified |
| Social previews | 58 of 99 pages shared the home page's title/URL; job pages had no image | Every page has its own title, URL and image | Verified |
| Titles | 60 of 99 over 60 characters; `/`, `/staffing`, `/employers` all targeted "staffing … Bangalore" | All ≤ 60; one head term per page | Verified |
| Job pages | Dynamic (`private, no-store`), ~0.5–0.8 s TTFB; sitemap listed dead URLs; 16 orphan hubs; 6 duplicate postings | ISR 30 min; sitemap from the same rules; 0 orphans; thin hubs 404; duplicates merged with 308s | Verified (locally) |
| 404 | Mixed `noindex` + `index`, home canonical and title | One `noindex`, no canonical, own title | Verified |
| Loader | ~2 s on every hard load and every link click; hero hidden until it lifted | Once per session, ~1 s, never on navigation; text in server HTML | Verified |
| Mobile lab performance | Not measurable (PageSpeed quota exhausted) | Branch: 74–77 (was 45–66 earlier on the same branch); TBT 288–579 ms; CLS 0 | Measured, local lab only |
| Conversion | One contact form | Short employer form on every service, industry and article page and home; `?service=` prefill; events tagged by service | Verified (sending blocked during tests) |
| Accessibility | Lighthouse 100 already | 100; plus focus trap, Esc focus return, contrast fixes, 44 px targets | Verified |

## B. SEO strategy (details in `03`, `05`)

**Primary keywords by page:** home "staffing company in Bangalore"; `/staffing` "manpower consultancy in Bangalore";
contract staffing "contract staffing company in Bangalore"; volume "bulk hiring agency in Bangalore"; permanent
"permanent recruitment services in Bangalore"; compliance "statutory compliance services in Bangalore"; payroll
"payroll outsourcing services in Bangalore" (+ third-party payroll section); workforce "manpower outsourcing
services"; industries "warehouse staffing agency", "e-commerce staffing services", "retail staffing agency in Bangalore".

**Winnable now (from live searches):** warehouse and logistics staffing, dark-store and quick-commerce staffing,
picker-packer and delivery manpower, blue-collar and bulk hiring, retail and seasonal staffing, contract vs
third-party payroll comparisons, Karnataka contract-labour compliance questions. Head terms ("staffing companies in
Bangalore") are dominated by directories and "top 10" lists — reached through Google Business Profile and listings,
not more pages.

**Competitor gaps used:** nobody combines Bengaluru, blue-collar staffing and depth; no agency publishes how
replacement works or explains PF/ESI responsibility; attrition content is nearly empty. Pricing gaps were not used
(owner decision: no pricing content).

**Content clusters:** staffing & hiring, compliance & payroll, workforce & retention, Bengaluru. Six articles live;
90-day calendar in `06`.

**Link and local plan:** 17 citation sources and 20 legitimate link targets in `04` §11; schedule in `07`.

## C. Implementation

- **Pages created (11):** `/staffing/contract-staffing`, `/industries/{warehousing-logistics,
  ecommerce-quick-commerce,retail}`, `/insights` + 6 articles, `/jobs/search` (noindex).
- **Pages rebuilt (9):** home, `/staffing`, volume, permanent, compliance, `/payroll`, `/workforce-management`,
  `/industries`, `/employers`.
- **New systems:** `DeepPageContent` model + 14-component section kit (`src/components/sections/`), `QuickEnquiry`,
  `pageMeta()` and schema builders, industry-to-job matching, IndexNow script.
- **Removed:** 10 old home components, BGV page, `motion` from the shared layout, FAQ boilerplate on job hubs.
- **Change size:** 62 tracked files changed (+2,683 / −4,860 lines) plus ~40 new files. Full list: `spec.md` §7 #176–203.
- **Tests run:** `tsc --noEmit` and `eslint .` clean; isolated production build of 99 pages; all 90 sitemap URLs
  return 200; independent QA crawl (95 URLs, 0 broken links, 0 orphans); valid JSON-LD on every page; 375/768/1440 px
  layout checks; keyboard and form-validation tests; Lighthouse ×3 medians. Evidence: `08-qa-report.md`,
  `09-performance.md`, `docs/seo/screens/`.

## D. Outstanding items

**Needs the owner's facts or decisions**
1. Confirm the claims listed in `spec.md` §8 X (e.g. documents checked before placement, account manager site
   visits, no minimum headcount, sourcing channels, "reply within one business day").
2. Contract labour licence: copy says "registrations and licence status are shared during onboarding". Add the
   licence number to `LEGAL.licences` in `src/lib/site.ts` once issued.
3. Have an adviser review the two compliance articles; Karnataka rules under the Labour Codes are still draft.
4. Client logos (Pronto, Elastic Run): confirm permission (open item E).
5. Reduced motion: icon animations still run for visitors who ask for less motion (your earlier choice, §8 R).
6. Photos for contract staffing and the three industry pages (designed fallback art shows now).
7. Google Business Profile address: show #686 only if it is staffed, signed and receives visitors; otherwise a
   service-area profile with the address hidden (`04` §11 b).

**Needs account access or approval**
- Deploy the branch to production (Vercel) — approval required.
- Search Console: sitemap submission, indexing requests, generative-AI features setting, branded-query filter.
- Bing Webmaster Tools + running `scripts/indexnow.mjs` after deploy.
- Google Business Profile, Bing Places, directories, Clutch — creating or claiming profiles needs your approval.
- PageSpeed Insights / CrUX field baseline — needs a free API key or a manual run.
- EmailJS: send one real test enquiry from each form after deploy.

**Risks**
- Lab LCP is still 3.4–4 s on a slow local machine; field data after launch is the real measure.
- Sitemap was ~18 h stale on Vercel before; the build is correct locally, so check function logs after deploy.
- New site, no backlinks and no reviews yet: rankings will take months and are not promised.
- `motion` is still a dependency (used by a few page-level components); removable later.

## E. Growth plan (full detail in `07-growth-roadmap.md`)

- **Days 1–30:** deploy; Search Console and Bing set-up; Business Profile; review routine; GA4 key events; test
  enquiries; first directory listings; weeks 1–4 of content.
- **Days 31–60:** weekly index checks; first non-branded query review and title tuning; Clutch/GoodFirms; one
  association; two placement cells; one client case study; real photos; form conversion review.
- **Days 61–90:** quarterly snapshot from your own job listings; press and HR-publication pitches; one guest article;
  new pages only where Search Console shows demand; technical maintenance.
- **Monthly KPIs:** indexed vs submitted; non-branded impressions, clicks, CTR and top-10 queries; branded clicks;
  AI-feature impressions and AI referrals; Business Profile views/calls; reviews; employer enquiries and candidate
  registrations by channel; job-posting clicks; new relevant referring domains; Core Web Vitals pass rate.

## F. Evidence index

| Evidence | Where |
|---|---|
| Live-site baseline audit | `docs/seo/01-baseline-audit.md` |
| Competitor research (dated, sourced) | `docs/seo/02-competitor-intelligence.md` |
| Keyword database + SERP log | `docs/seo/03-keyword-research.md` |
| Official guidance, local, AI search, links | `docs/seo/04-seo-standards-local-ai-authority.md` |
| Master plan + owner decisions | `docs/seo/05-master-plan.md` |
| Content calendar | `docs/seo/06-content-calendar.md` |
| Roadmap + KPIs | `docs/seo/07-growth-roadmap.md` |
| Independent QA | `docs/seo/08-qa-report.md` |
| Performance before/after | `docs/seo/09-performance.md` |
| Screenshots (desktop, mobile, QA, performance) | `docs/seo/screens/` |
| Change log + open items | `spec.md` §7 (#176–203), §8 (X, Y, Z) |
| Cost | `PRICING.md` §2.15 |
