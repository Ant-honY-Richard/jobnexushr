# Job Nexus HR — Master implementation plan

Date: 2026-11-17 · Branch: `redesign-seo-2026-11` · Inputs: `01-baseline-audit.md`, `02-competitor-intelligence.md`,
`03-keyword-research.md`, `04-seo-standards-local-ai-authority.md`, plus owner decisions below.

## 1. Owner decisions (2026-11-17) — these override the research where they conflict

| Decision | Consequence |
|---|---|
| Brand colour stays green `#0E956A` (the brief's blue is not used) | Refine the existing token system; no asset rework |
| Background verification is a step inside hiring, not a service | `/staffing/bgv` removed and permanently redirected to `/staffing`; five services |
| Deployed workers are on Job Nexus HR's payroll; CLRA licence **pending** | Contract staffing and third-party payroll may be described. **Never state or imply a licence is held.** Say registrations and licence details are shared during onboarding |
| Replacement term: "agreed per contract" | Copy says the replacement term is written into every agreement before work starts. No number |
| No pricing content | No fee ranges, cost models, calculators or markup articles |
| Industries: no preference stated | Deep pages only where the live job feed shows real activity: warehousing and logistics, e-commerce and quick-commerce, retail. Manufacturing stays on the hub only |

## 2. Positioning

**Retention over volume.** One line used consistently: *"We know who we're sending, which is why they stay."*
Supporting proof must be process, not numbers: how people are screened and verified, the named account manager,
first-30-day check-ins, attendance and replacement handling, the terms put in writing. No statistics, client
results, awards or testimonials unless the owner supplies evidence. Existing client logos (Pronto, Elastic Run)
remain an open owner-confirmation item.

Audiences: employers first (HR heads, operations and site managers, business owners). Job seekers get one
clear secondary path to `/jobs` and `/register`; they are never mixed into employer lead forms.

## 3. Page architecture and keyword map (one primary intent per page)

| URL | Status | Primary keyword | Role / must answer |
|---|---|---|---|
| `/` | redesign | staffing company in Bangalore (+ recruitment agency in Bengaluru) | What, for whom, why trust, how to start |
| `/staffing` | rewrite | manpower consultancy in Bangalore (+ manpower agency / supply) | Service hub; which service fits which situation |
| `/staffing/contract-staffing` | **new** | contract staffing company in Bangalore (+ temporary staffing, seasonal staffing) | Who employs the worker, what the client still owns, compliance, replacement, how a deployment runs |
| `/staffing/volume-staffing` | deepen | bulk hiring agency in Bangalore (+ blue-collar recruitment, volume hiring) | How many, how fast, how quality is kept |
| `/staffing/permanent-recruitment` | deepen | permanent recruitment services Bangalore | Brief → shortlist → offer; verification step |
| `/staffing/compliance` | deepen | statutory compliance services Bangalore (PF, ESI, PT, LWF, contract labour) | What is filed, what records the client gets |
| `/payroll` | deepen | payroll outsourcing services in Bangalore (+ third-party payroll, in its own section) | Client-as-employer payroll vs people on our payroll |
| `/workforce-management` | deepen | manpower outsourcing / on-site workforce management | What happens after day one |
| `/industries` | rewrite | industries hub | Links to the three deep pages; other sectors listed briefly |
| `/industries/warehousing-logistics` | **new** | warehouse staffing agency in Bangalore (+ logistics, picker-packer manpower) | Roles, shifts, peak planning, attrition, Bengaluru warehouse belts |
| `/industries/ecommerce-quick-commerce` | **new** | e-commerce staffing services Bangalore (+ dark store, delivery manpower) | Dark stores, fulfilment, last mile |
| `/industries/retail` | **new** | retail staffing agency Bangalore | Store roles, festive peaks, multi-store coverage |
| `/employers` | rewrite | none (navigational) | How to hire through us, step by step |
| `/insights`, `/insights/[slug]` | **new** | per article | Six launch articles (§6) |
| `/about`, `/contact`, `/candidates`, `/register`, `/jobs…`, legal | keep | — | Metadata and links only |

Cannibalisation rules: home owns "staffing company / recruitment agency"; `/staffing` owns "manpower";
contract, volume and permanent pages never use each other's head term in title or H1; "Bangalore" and
"Bengaluru" appear on the same page, never on separate pages. Rejected as thin or doorway: per-locality,
per-role and other-city pages, 24 industry pages, RPO, employer of record, IT staffing, "top 10" lists.
Temporary staffing and third-party payroll are sections, not pages, until Search Console shows demand.

## 4. Design direction

Keep and tighten the existing editorial system (tokens, mono labels, `.editorial` headlines, chamfer visuals).
Changes: a hero that states the service and the city; fewer decorative sections; consistent section rhythm;
visible FAQs; an enquiry form reachable on every employer page; nothing important hidden until JavaScript runs.
The logo loader plays once per session, shorter, and never delays the hero text (it is the main LCP cost).

Home order: hero → facts strip → services → industries → how it works → why people stay → employers and
candidates → insights → FAQ → enquiry CTA.

Service and industry page template: H1 with the service and city → the problem → what is included → how it
runs → who it suits → what you get in writing → FAQs → related services and articles → enquiry form.
Each page keeps its own layout for the "how it runs" block so pages do not read as copies.

## 5. Technical and conversion work

Technical (in progress): per-page social tags, title/description lengths, clean 404, ISR on job pages and
sitemap, orphan hubs linked, thin-hub guard, merged duplicate postings, Article/FAQ schema builders, IndexNow
script (not run). Structured data: Organization + EmploymentAgency, WebSite, BreadcrumbList, Service, Article,
JobPosting. No ratings or reviews. FAQ markup only where the questions are visible (no rich result since
May 2026; kept for clarity only).

Conversion: short enquiry form on service and industry pages with the service pre-selected; `/contact`
prefilled from `?service=`; click-to-call and WhatsApp everywhere; GA4 events for CTA clicks, form start and
submit, phone, WhatsApp and email clicks, tagged with the page's service. No personal data in analytics.

## 6. Launch content (insights)

Author shown as "Job Nexus HR team" with a published and reviewed date. Legal topics cite official sources,
state the date checked and carry a "general information, not legal advice" note.

1. Contract staffing, third-party payroll or permanent hiring: which fits your situation
2. Who pays PF and ESI when you use contract staff? The principal employer's responsibility
3. Contract labour rules for Karnataka employers: a checklist before you engage an agency
4. The first 30 days: why warehouse hires leave early and what keeps them
5. Twelve questions to ask a staffing agency before you sign
6. Planning festive-season staffing for Bengaluru warehouses and dark stores

## 7. Validation

`tsc`, `eslint`, production build in a separate dist dir, then per page on the production server: status,
one H1, title and description length, canonical, social tags, JSON-LD parses, no horizontal scroll at 375 px,
forms and CTAs work, console clean. An independent QA pass reviews every new page for unsupported claims.

## 8. Needs the owner (cannot be done from the code)

Google Business Profile (address option, category, reviews), directory listings, Search Console
generative-AI setting and sitemap submission, PageSpeed baseline (API quota was exhausted), client-logo
permission, CLRA licence number once issued, real photos, named account managers.
