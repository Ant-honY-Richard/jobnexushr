# Job Nexus HR — Technical SEO Baseline Audit (live site)

- **Site audited:** https://www.jobnexushr.com/ (live production, served by Vercel, edge `bom1`)
- **Date:** 2026-11-17. All measurements taken between **04:17 and 04:25 UTC** (09:47–09:55 IST); each evidence block below carries its own timestamp.
- **Method:** read-only HTTP requests (Windows `curl.exe` 8.22 + a Python stdlib crawler), a breadth-first link crawl from `/`, Google PageSpeed Insights API (failed, see §8), and the web-search tool. No forms submitted, nothing changed.
- **Repo vs live:** the live site matches the latest commit `9baca61` (2026-11-16 15:49 IST: "Live Valiro jobs with SEO pages, audit fixes, search UX, security headers") — security headers, Valiro job pages and landing pages are all live. Differences in *behaviour* from what the repo/spec intend are called out per finding (ISR caching, sitemap freshness, job-page `og:image`, 404 metadata).

> **Measurement caveat (local machine, not the site):** this PC runs AVG Web/Mail Shield HTTPS scanning, which re-signs TLS certificates (`issuer=... AVG Web/Mail Shield Root`). Git-bundled `curl` therefore fails with "unable to get local issuer certificate"; all evidence was gathered with Windows `curl.exe`/Python, which trust the Windows store. Because traffic passes through the AVG proxy, responses show `HTTP/1.1` (and `HTTP/1.0` on port 80) rather than the HTTP/2 Vercel actually offers. HTTP version is therefore **not measured**; all other headers looked unmodified (Vercel IDs, CSP, `br` encoding present).

---

## 1. Findings ranked by severity

Confidence: **H** = directly observed and reproducible; **M** = observed, impact inferred. Effort: **S** < 1 h, **M** = half-day, **L** = multi-day/content work.

| # | Severity | Finding | Evidence (short) | Impact | Conf. | Effort |
|---|---|---|---|---|---|---|
| 1 | **High** | **Every non-job page shares the home page's Open Graph tags.** `og:title`, `og:description` and `og:url` on 58 of 99 sitemap pages (all static pages + all `/jobs/in/*` and `/jobs/role/*` landing pages) are the home values (`og:url = https://www.jobnexushr.com`). | `/about` → `og:title="Job Nexus HR \| Recruitment & Staffing Agency in Bangalore"`, `og:url="https://www.jobnexushr.com"`. Repo: only `layout.tsx` and `jobs/[slug]` set `openGraph`. | Shares on LinkedIn/WhatsApp/Facebook all show the home card and collapse to the home URL; Facebook/LinkedIn may attribute engagement to `/`. Not a Google ranking factor, but kills social/WhatsApp CTR for service and city pages. | H | S |
| 2 | **High** | **Service pages are thin.** Text inside `<main>` on the four `/staffing/*` pages is 126–147 words (whole-page incl. nav/footer 289–310). `/contact` 138. | See per-page table. `/staffing/bgv` = 126 words in `<main>`. | These are the money pages for "background verification services Bangalore", "volume staffing", etc. ~130 words rarely ranks against competitors' 800–1,500-word pages; no FAQs, no process detail, no proof. | H (count) / M (ranking impact) | L |
| 3 | **High** | **Sitemap is stale and lists 2 URLs that 404**, while a new live job is missing. Spec says sitemap revalidates every 30 min; live response is ~18 h old. | `sitemap.xml`: `Age: 64632`, `Last-Modified: Mon, 16 Nov 2026 10:20:58 GMT`. 404s: `/jobs/delivery-associate-job-new-town-kolkata-elastic-run-588`, `/jobs/role/delivery-associate/kolkata`. Missing: `/jobs/station-associate-job-madurai-chennai-elastic-run-660` (linked from `/jobs`, 200). | Google receives dead job URLs and learns new jobs late — for job listings, freshness matters (Google for Jobs). Erodes trust in the sitemap. | H | S–M |
| 4 | **High** | **14 role×city landing pages in the sitemap are orphans** (not linked from any crawlable page). | BFS from `/` found 87 URLs; not reached: `/jobs/role/hr-recruiter/{bengaluru,chennai,hyderabad,mumbai,navi-mumbai,pune}`, `/jobs/role/delivery-associate/{mumbai,navi-mumbai}`, `/jobs/role/delivery-rider/hyderabad`, `/jobs/role/loader/mumbai`, `/jobs/role/picker/hyderabad`, `/jobs/role/process-associate/mumbai`, `/jobs/role/station-associate/bhiwandi`, `/jobs/role/supervisor/mumbai` (+ the 2 dead URLs). `/jobs` "Browse jobs" links only 7 role×city combos. | Orphans get little crawl priority and no internal PageRank; several are near-duplicates of their parent role page (e.g. one job), which also invites "Crawled – currently not indexed". | H | S |
| 5 | **High** | **Brand and site are not visible in the available web search.** | `site:jobnexushr.com` → 0 results from the domain; `"Job Nexus HR"` → only unrelated "Job Nexus"/"Nexus HR" companies. (Search tool is a US-located non-Google index — Google index status **not measured**.) | Brand searches currently surface other companies. Confirms the site is new to search; Search Console coverage needs checking. | M (tool is not Google) | M (GSC + citations) |
| 6 | **Medium** | **Job and landing pages are not cached at the edge** despite `revalidate = 1800` (ISR) in the repo. | All `/jobs*` and `/contact` return `Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate`, `X-Vercel-Cache: MISS`. TTFB (3 runs, India): static pages 0.10–0.13 s; `/jobs` 0.48–0.68 s; job page 0.45–0.52 s; `/jobs/in/bengaluru` 0.45–0.78 s. | Every crawl/visit hits the server + DB; 4–6× slower TTFB on the pages that carry the most URLs. Some request-time API (cookies/headers/searchParams) is making them dynamic. | H | M |
| 7 | **Medium** | **Job pages have no `og:image`** (41 pages) while declaring `twitter:card=summary_large_image`. | `og` tags on job pages: title, description, url, type only. Repo `jobs/[slug]/page.tsx` overrides `openGraph` without `images` (Next.js replaces, not merges). | Job links shared on WhatsApp — the main channel for blue-collar candidates — render without a preview image. | H | S |
| 8 | **Medium** | **Six near-identical "Work From Home HR Recruiter" job postings**, one per city, all `hiringOrganization = Job Nexus HR`, `jobLocationType = TELECOMMUTE`, same salary. | `/jobs/hr-recruiter-job-work-from-home-{hyderabad,chennai,pune,navi-mumbai,mumbai,bengaluru}-job-nexus-hr-*`; titles 0.92–0.95 similar. | Google's JobPosting guidelines discourage duplicate postings of the same job; risk of rich-result suppression for the domain. Also near-duplicate content. | M | S |
| 9 | **Medium** | **Most above-the-fold and section content is server-rendered hidden** (`opacity:0` / `transform:translateY(110%)`) until JS runs. Home: 95 hidden-by-inline-style elements in `<main>`, including all three H1 lines; inner pages: 2–4. | `home.html`: `<span class="block" style="transform:translateY(110%)">The right people,</span>` inside `overflow-hidden`. No `<noscript>` fallback. | Text is in the HTML (indexable), but with JS off/failed the hero is blank; animation-gated hero text also delays LCP if the H1 is the LCP element. PageSpeed could not confirm (see #13). | H (markup) / M (impact) | M |
| 10 | **Medium** | **Title lengths / intent issues.** 60 of 99 titles > 60 chars (max `/staffing` 91, job titles up to 84 incl. ₹ range). `/register` title "Register for jobs – Job Nexus HR" is generic. Potential cannibalisation: `/` "Recruitment & Staffing Agency in Bangalore", `/staffing` "Staffing Services in Bangalore…", `/employers` "Hire Staff in Bangalore & India" target the same head term; `/candidates` "Find Jobs in Bangalore & Across India" vs `/jobs` "Jobs Hiring Now…". | Per-page table. | Truncated SERP titles; Google may rewrite them; three pages competing for "staffing agency Bangalore". | H (lengths) / M (intent) | S |
| 11 | **Medium** | **Custom 404 page sends contradictory signals**: correct `404` status, but `<meta name="robots" content="noindex">` **and** `content="index, follow"`, plus `<link rel="canonical" href="https://www.jobnexushr.com">` and the home `<title>`. | `GET /this-page-does-not-exist-xyz` → 404, 116,609 B. Same on `/jobs/this-does-not-exist-999` (repo intends title "Job not found \| Job Nexus HR"). | Status 404 wins, so low indexing risk; but canonical-to-home on error pages is a known soft-404 confusion source and the repo's intended metadata is not being applied. | H | S |
| 12 | **Medium** | **Meta descriptions too long** on 30 of 99 pages (> 160 chars); `/jobs` is 245, home 227. Four pages < 120. | Per-page table. | Truncated snippets; key message ("no fee for candidates") cut on `/jobs`. | H | S |
| 13 | **Medium** | **Core Web Vitals not measured.** PSI API returned HTTP 429 (keyless daily quota exhausted) for all four runs; CrUX API returned 403 without a key. | §8 evidence. | No lab or field data baseline. Needs a PSI API key or a manual run at pagespeed.web.dev. | H | S |
| 14 | **Low** | **Two-hop redirect** for `http://jobnexushr.com/…` → `https://jobnexushr.com/…` → `https://www.jobnexushr.com/…` (both 308). | §2 evidence. | Minor crawl/latency waste; fine for equity (308). | H | S (Vercel domain config) |
| 15 | **Low** | **robots.txt** contains a non-standard `Host: https://www.jobnexushr.com` line (Yandex-only, ignored by Google). Otherwise correct; `Disallow: /api/`; sitemap declared. | §3 evidence. | Cosmetic. | H | S |
| 16 | **Low** | **HSTS** is `max-age=63072000` without `includeSubDomains; preload`. CSP allows `'unsafe-inline'` scripts. Missing `/apple-touch-icon.png` and `/manifest.webmanifest` (404). | §7 evidence. | Security hardening/hygiene, negligible SEO impact. | H | S |
| 17 | **Low** | **Hero image on home** is served at `w=2048` with no `srcset`/`sizes` and no `fetchpriority="high"` / preload; inner-page heroes use `w=3840` as the fallback `src` (with `srcset`). All images are WebP via `next/image`; largest original is `contact-office-sketch.webp` 265,518 B. | §6 evidence. | Small LCP cost on mobile (42 KB vs 34 KB at w=828 — modest). | H | S |
| 18 | **Low** | **Data quality:** a live job is titled "Station Associate Job in **Madurai, Chennai**" (Madurai is a separate city ~450 km away). H1s are built from adjacent block `<span>`s with no whitespace, so the text node reads "The right people,in the right roles." to non-rendering parsers. | `/jobs` H2 list; home H1 markup. | Location mismatches confuse Google for Jobs and candidates. | H | S |

**What is working well (no action needed):** single H1 on every page; self-referencing canonicals on all 99 indexable pages (filtered `/jobs?q=…` canonicalises to `/jobs`); every JSON-LD block parses; `JobPosting` present on all 41 job pages with `datePosted`, `validThrough`, `baseSalary`, `hiringOrganization`, `jobLocation` (and `TELECOMMUTE` + `applicantLocationRequirements` for WFH); `BreadcrumbList`, `ItemList`, `FAQPage` on landing pages; old job slugs 308 to the current slug; trailing slash 308s to non-slash; real 404 status codes; Brotli compression (home 237,301 B → 34,140 B); immutable 1-year caching on `/_next/static`; full main content in server HTML (no JS needed to read it); all content images have alt text (only decorative footer image has `alt=""`); Search Console verification file and `/llms.txt` live.

---

## 2. Protocol / host / trailing slash (measured 2026-11-17 04:17:57 UTC)

| Request | Result |
|---|---|
| `http://jobnexushr.com/` | 308 → `https://jobnexushr.com/` → 308 → `https://www.jobnexushr.com/` → 200 (**2 hops**) |
| `http://www.jobnexushr.com/` | 308 → `https://www.jobnexushr.com/` → 200 |
| `https://jobnexushr.com/` | 308 → `https://www.jobnexushr.com/` → 200 |
| `https://jobnexushr.com/about` | 308 → `https://www.jobnexushr.com/about` → 200 |
| `http://jobnexushr.com/staffing/bgv` | 308 → https apex → 308 → `https://www.jobnexushr.com/staffing/bgv` → 200 (2 hops) |
| `https://www.jobnexushr.com/about/` | 308 → `/about` → 200 (trailing slash stripped) |
| `https://www.jobnexushr.com/ABOUT` | 404 (case-sensitive, no redirect) |
| `https://www.jobnexushr.com/index.html` | 404 |
| `https://www.jobnexushr.com/?utm_source=x` | 200, canonical `https://www.jobnexushr.com` |
| `/sitemap.xml/` | 308 |

Preferred host: **https + www, no trailing slash** — consistent with canonicals and sitemap.

## 3. robots.txt and sitemap.xml (measured 04:18:10 UTC)

`GET /robots.txt` → 200, `text/plain`, 342 B:

```
User-Agent: *
Allow: /
Disallow: /api/

User-Agent: GPTBot
User-Agent: OAI-SearchBot
User-Agent: ChatGPT-User
User-Agent: ClaudeBot
User-Agent: Claude-SearchBot
User-Agent: PerplexityBot
User-Agent: Google-Extended
User-Agent: Bingbot
Allow: /
Disallow: /api/

Host: https://www.jobnexushr.com
Sitemap: https://www.jobnexushr.com/sitemap.xml
```

`GET /sitemap.xml` → 200, `application/xml`, 19,001 B, `X-Vercel-Cache: HIT`, `Age: 64632`, `Last-Modified: Mon, 16 Nov 2026 10:20:58 GMT`.

- **101 `<loc>` URLs:** 18 static pages (home listed as `https://www.jobnexushr.com` without slash), 41 job pages, 42 landing pages (`/jobs/in/*`, `/jobs/role/*`, `/jobs/role/*/*`).
- `lastmod` values: 18 × `2026-11-16T10:20:17Z` (static, = build time), others 2026-11-09 … 2026-11-15.
- **Non-200 URLs in sitemap (2):** `/jobs/delivery-associate-job-new-town-kolkata-elastic-run-588` → 404; `/jobs/role/delivery-associate/kolkata` → 404.
- **Live, linked, indexable but missing from sitemap:** `/jobs/station-associate-job-madurai-chennai-elastic-run-660` (200, linked from `/jobs`). `/contact?type=partnership` is linked but canonicalises to `/contact` (fine).
- No important static page is missing. No image sitemap / no sitemap index (not needed at this size).

## 4. Per-page data (crawled 2026-11-17 04:18:44 UTC)

"Words: whole body" = visible text in the server HTML excluding `<script>/<style>` (includes header, mega-menu, footer). "inside `<main>`" = text inside the `<main>` element only — the better measure of unique content. Both are server-rendered: **main content is present without JavaScript on every page**. H1 texts are shown as the parser sees them (adjacent block spans have no spaces between them — see finding #18). Cache = `X-Vercel-Cache` + first token of `Cache-Control`. "og: HOME" means `og:title/og:description/og:url` are the home page's values.

| Page | Status | Title (len) | Meta description (len) | Canonical | Robots meta | H1 (count) | og:title / og:url / og:image | JSON-LD types (all parse) | Words: whole body / inside <main> | Cache |
|---|---|---|---|---|---|---|---|---|---|---|
| / | 200 | Job Nexus HR \| Recruitment & Staffing Agency in Bangalore (57) | Job Nexus HR is a Bangalore recruitment and staffing agency for permanent hiring, volume staffing, payroll, PF/ESI compliance and background verification across India — with one account manager who stays with you after day one. (227) | / (self) | index, follow | The right people,in the right roles.Supported longafter day one. (1) | own; image: yes | EmploymentAgency, Organization, Service, WebSite (yes) | 1397 / 1234 | HIT, public |
| /about | 200 | About Job Nexus HR \| Recruitment & Staffing Company, Bangalore (62) | Job Nexus HR is a Bangalore recruitment and staffing company built on continuity, accountability and people — one account manager per client, from first brief to long after day one. (181) | /about (self) | index, follow | Nobody hereis disposable. (1) | HOME; image: yes | EmploymentAgency, Organization, Service, WebSite (yes) | 473 / 310 | HIT, public |
| /staffing | 200 | Staffing Services in Bangalore \| Recruitment, Volume Staffing, Payroll & BGV \| Job Nexus HR (91) | Permanent recruitment, volume staffing, managed payroll, statutory compliance, background verification and workforce management — one account manager handles it all. (165) | /staffing (self) | index, follow | Six services.One account manager. (1) | HOME; image: yes | EmploymentAgency, Organization, Service, WebSite (yes) | 561 / 398 | HIT, public |
| /staffing/permanent-recruitment | 200 | Permanent Recruitment Services in Bangalore & India \| Job Nexus HR (66) | Specialist and mid-level hiring, handled end to end by one account manager — from the first brief through offer and onboarding. (127) | /staffing/permanent-recruitment (self) | index, follow | Permanent recruitment,with one dedicated contact. (1) | HOME; image: yes | BreadcrumbList, EmploymentAgency, Organization, Service, WebSite (yes) | 304 / 141 | HIT, public |
| /staffing/volume-staffing | 200 | Volume Staffing Services in Bangalore & India \| Job Nexus HR (60) | High-volume hiring for sites, shifts and peak periods — quick to start, with attendance and accountability kept in one team. (124) | /staffing/volume-staffing (self) | index, follow | Volume staffing,without losing clarity. (1) | HOME; image: yes | BreadcrumbList, EmploymentAgency, Organization, Service, WebSite (yes) | 310 / 147 | HIT, public |
| /staffing/compliance | 200 | Statutory Compliance Services in Bangalore & India \| Job Nexus HR (65) | PF, ESI, professional tax and labour law paperwork handled as part of your engagement — kept audit-ready and managed by your account manager. (141) | /staffing/compliance (self) | index, follow | Statutory compliance,as part of the engagement. (1) | HOME; image: yes | BreadcrumbList, EmploymentAgency, Organization, Service, WebSite (yes) | 300 / 137 | HIT, public |
| /staffing/bgv | 200 | Background Verification Services in Bangalore & India \| Job Nexus HR (68) | Education, employment, address and reference checks, run through a clear process — with progress tracked and reported to you. (125) | /staffing/bgv (self) | index, follow | Background verification,with a defined cycle. (1) | HOME; image: yes | BreadcrumbList, EmploymentAgency, Organization, Service, WebSite (yes) | 289 / 126 | HIT, public |
| /industries | 200 | Industries We Hire For \| IT, BFSI, Logistics, Retail & More \| Job Nexus HR (74) | Recruitment and staffing across IT, BFSI, healthcare, pharma, manufacturing, retail, e-commerce, logistics, warehousing, hospitality, telecom, construction and BPO/KPO. (168) | /industries (self) | index, follow | One workforce partner.Every industry. (1) | HOME; image: yes | EmploymentAgency, Organization, Service, WebSite (yes) | 533 / 370 | HIT, public |
| /workforce-management | 200 | Workforce Management Services \| Attendance, Shift Cover & Grievances \| Job Nexus HR (83) | Day-to-day workforce management after people start: attendance, shift gaps, replacements, grievances and payroll questions handled by the Job Nexus HR team. (156) | /workforce-management (self) | index, follow | Support that startson day one. (1) | HOME; image: yes | EmploymentAgency, Organization, Service, WebSite (yes) | 416 / 253 | HIT, public |
| /payroll | 200 | Payroll Outsourcing & PF/ESI Management in India \| Job Nexus HR (63) | Put your workforce on Job Nexus HR payroll: monthly salaries, PF and ESI filings, attendance input and exits handled end to end, with full visibility for you. (158) | /payroll (self) | index, follow | Payroll handled.Every month. (1) | HOME; image: yes | EmploymentAgency, Organization, Service, WebSite (yes) | 394 / 231 | HIT, public |
| /employers | 200 | Hire Staff in Bangalore & India \| Staffing for Employers \| Job Nexus HR (71) | Hiring made simple: permanent recruitment, volume staffing, payroll and compliance for employers across India — with one accountable account manager from brief to deployment. (174) | /employers (self) | index, follow | Hiring made simple.Support that stays. (1) | HOME; image: yes | EmploymentAgency, Organization, Service, WebSite (yes) | 507 / 344 | HIT, public |
| /candidates | 200 | Find Jobs in Bangalore & Across India \| Job Nexus HR (52) | Looking for work? Job Nexus HR matches you to genuine roles with real employers. A recruiter who calls you back, honest role details and support after you join. (160) | /candidates (self) | index, follow | Your next job,with someoneon your side. (1) | HOME; image: yes | EmploymentAgency, Organization, Service, WebSite (yes) | 397 / 234 | HIT, public |
| /jobs | 200 | Jobs Hiring Now – 413 Openings in Mumbai, Bengaluru, Hyderabad \| Job Nexus HR (77) | Apply for 413 current openings (42 roles) through Job Nexus HR: Housekeeping, Picker, HR Recruiter, Station Associate jobs in Mumbai, Bengaluru, Hyderabad, Chennai. Salaries shown, freshers welcome where listed, and no fee for candidates — ever. (245) | /jobs (self) | index, follow | Open roles,real recruiters. (1) | HOME; image: yes | BreadcrumbList, EmploymentAgency, ItemList, Organization, Service, WebSite (yes) | 2538 / 2375 | MISS, private |
| /register | 200 | Register for jobs — Job Nexus HR (32) | Register once in 30 seconds and a recruiter will call you when a matching job opens. Free for candidates — we never charge any fee. (131) | /register (self) | index, follow | Register once.We'll call you. (1) | HOME; image: yes | EmploymentAgency, Organization, Service, WebSite (yes) | 419 / 256 | HIT, public |
| /contact | 200 | Contact Job Nexus HR \| Hire Staff or Find a Job in Bangalore (60) | Tell us what you need — roles, numbers, locations and deadlines. A real person at Job Nexus HR replies within one business day. Call +91 96061 97196 or email info@jobnexushr.com. (178) | /contact (self) | index, follow | How canwe help? (1) | HOME; image: yes | EmploymentAgency, Organization, Service, WebSite (yes) | 405 / 138 | MISS, private |
| /privacy | 200 | Privacy Policy — Job Nexus HR (29) | How Job Nexus HR collects, uses, shares and protects personal data, how long we keep it, your rights under India's DPDP Act, and how to reach our Grievance Officer. (164) | /privacy (self) | index, follow | Privacypolicy. (1) | HOME; image: yes | EmploymentAgency, Organization, Service, WebSite (yes) | 1057 / 894 | HIT, public |
| /terms | 200 | Terms of Use — Job Nexus HR (27) | Terms for using the Job Nexus HR website: no fees for job seekers, no guarantee of employment, acceptable use, intellectual property, liability and Indian governing law. (169) | /terms (self) | index, follow | Termsof use. (1) | HOME; image: yes | EmploymentAgency, Organization, Service, WebSite (yes) | 673 / 510 | HIT, public |
| /cookies | 200 | Cookie Policy — Job Nexus HR (28) | The cookies and browser storage the Job Nexus HR website uses, what each one does, how long it lasts, and how to accept, reject or change your choice. (150) | /cookies (self) | index, follow | Cookieson this site. (1) | HOME; image: yes | EmploymentAgency, Organization, Service, WebSite (yes) | 475 / 312 | HIT, public |
| /jobs/supervisor-job-bhiwandi-mumbai-d-mart-659 | 200 | Supervisor Job in Bhiwandi, Mumbai – D-Mart \| ₹21,000 – ₹22,350/month (69) | D-Mart is hiring Supervisor in Bhiwandi, Mumbai, ₹21,000 – ₹22,350 / month. Full time, 10th pass or above. Apply in a minute — our HR team calls you. No fee for candidates. (172) | /jobs/supervisor-job-bhiwandi-mumbai-d-mart-659 (self) | index, follow | Supervisor Job in Bhiwandi, Mumbai (1) | own; image: MISSING | BreadcrumbList, EmploymentAgency, JobPosting, Organization, Service, WebSite (yes) | 685 / 522 | MISS, private |
| /jobs/hr-recruiter-job-work-from-home-bengaluru-job-nexus-hr-642 | 200 | Work From Home HR Recruiter Job (Bengaluru) – Job Nexus HR \| ₹10,000 – ₹25,000/month (84) | Job Nexus HR is hiring 15 HR Recruiters in Work from home · Bengaluru, ₹10,000 – ₹25,000 / month. Full time, 10th pass or above. Apply in a minute — our HR team calls you. No fee for candidates. (194) | /jobs/hr-recruiter-job-work-from-home-bengaluru-job-nexus-hr-642 (self) | index, follow | Work From Home HR Recruiter Job (Bengaluru) (1) | own; image: MISSING | BreadcrumbList, EmploymentAgency, JobPosting, Organization, Service, WebSite (yes) | 1033 / 870 | MISS, private |
| /jobs/picker-job-btm-layout-bengaluru-elastic-run-533 | 200 | Picker Job in BTM Layout, Bengaluru – Elastic Run \| ₹19,120/month (65) | Elastic Run is hiring 12 Pickers in BTM Layout, Bengaluru, ₹19,120 / month. Full time. Apply in a minute — our HR team calls you. No fee for candidates. (152) | /jobs/picker-job-btm-layout-bengaluru-elastic-run-533 (self) | index, follow | Picker Job in BTM Layout, Bengaluru (1) | own; image: MISSING | BreadcrumbList, EmploymentAgency, JobPosting, Organization, Service, WebSite (yes) | 650 / 487 | MISS, private |
| /jobs/in/bengaluru | 200 | Jobs in Bengaluru – 72 Openings (Picker, HR Recruiter) \| Job Nexus HR (69) | 72 current job openings in Bengaluru: Picker, HR Recruiter, Housekeeping. Salaries shown where listed, apply in a minute, and no fee for candidates. Hiring through Job Nexus HR. (177) | /jobs/in/bengaluru (self) | index, follow | Jobs in Bengaluru (1) | HOME; image: yes | BreadcrumbList, EmploymentAgency, FAQPage, ItemList, Organization, Service, WebSite (yes) | 758 / 595 | MISS, private |
| /jobs/role/picker | 200 | Picker Jobs – 89 Openings in Bengaluru, Mumbai, Hyderabad \| Job Nexus HR (72) | 89 picker job openings in Bengaluru, Mumbai, Hyderabad, Navi Mumbai. See salary, location and shift details and apply in a minute. No fee for candidates. (153) | /jobs/role/picker (self) | index, follow | Picker Jobs (1) | HOME; image: yes | BreadcrumbList, EmploymentAgency, FAQPage, ItemList, Organization, Service, WebSite (yes) | 907 / 744 | MISS, private |

- **/** — H2s: Hiring, or hoping to be hired?Either way, you're in the right place.; Better talent.Brighter futures.; Anyone can send CVs.We stay for what comes after.; One workforce partner.Every industry.; People for the work.Support for what comes next.; Your people.Our payroll.; We are fortunate to work with exceptional brands.; Tell us what you need.We'll tell you how we'd handle it.
- **/about** — H2s: What we hold ourselves to,every day.
- **/staffing** — H2s: Permanent Recruitment; Volume Staffing; Managed Payroll; Statutory Compliance; Background Verification; Workforce Management; Combine what you need.Keep one contact.; Not sure which service fits?
- **/staffing/permanent-recruitment** — H2s: From brief to confirmation,one person throughout.; Let's talk about permanent recruitment.
- **/staffing/volume-staffing** — H2s: Built in three phases,run by one team.; Let's talk about volume staffing.
- **/staffing/compliance** — H2s: Handled insidethe engagement.; Let's talk about statutory compliance.
- **/staffing/bgv** — H2s: Four checks.One clear report.; Let's talk about background verification.
- **/industries** — H2s: Don't see your industry listed?
- **/workforce-management** — H2s: From the first briefto a lasting team.; Daily control,without the admin.; Hand over the day-to-day.
- **/payroll** — H2s: One cycle,every month.; Your people.Our payroll.; Move your workforce payroll to us.
- **/employers** — H2s: How we work withyour team.; Start fromyour situation.; What you canexpect from us.; Tell us what you need.
- **/candidates** — H2s: Find a role.; What happens next —no guessing.; Six things thatactually help.; Find your next role.
- **/jobs** — H2s: Station Associate Job in Madurai, Chennai; Supervisor Job in Bhiwandi, Mumbai; Process Associate Job in Bhiwandi, Mumbai; Loader Job in Bhiwandi, Mumbai; Van Associate Job in Bhiwandi, Mumbai; Work From Home HR Recruiter Job (Hyderabad); Work From Home HR Recruiter Job (Chennai); Work From Home HR Recruiter Job (Pune); Work From Home HR Recruiter Job (Navi Mumbai); Work From Home HR Recruiter Job (Mumbai); Work From Home HR Recruiter Job (Bengaluru); Picker Job in Kondapur, Hyderabad … (+32 more)
- **/register** — H2s: Your details
- **/contact** — H2s: Send us a message; What happens next.
- **/privacy** — H2s: Who we are; What we collect; Why we use it; Your consent; Who we share it with; Data outside India; How long we keep it; How we protect it; Your rights; Grievance Officer; Children; Changes to this policy
- **/terms** — H2s: For job seekers; For employers; Equal opportunity; Acceptable use; Content and trademarks; Other websites; Liability; Privacy; Governing law; Changes and contact
- **/cookies** — H2s: What we use; Your choice; More information
- **/jobs/supervisor-job-bhiwandi-mumbai-d-mart-659** — H2s: About this job; How to apply; Job details; Similar jobs
- **/jobs/hr-recruiter-job-work-from-home-bengaluru-job-nexus-hr-642** — H2s: About this job; How to apply; Job details; Similar jobs
- **/jobs/picker-job-btm-layout-bengaluru-elastic-run-533** — H2s: About this job; How to apply; Job details; Similar jobs
- **/jobs/in/bengaluru** — H2s: Work From Home HR Recruiter Job (Bengaluru); Housekeeping Job in HSR Layout, Bengaluru; Housekeeping Job in Nagawara, Bengaluru; Picker Job in TBF4 · Dasarahalli, Bengaluru; Picker Job in TBK1 · Bommanahalli, Bengaluru; Picker Job in BTM Layout, Bengaluru; Common questions; More jobs
- **/jobs/role/picker** — H2s: Picker Job in Kondapur, Hyderabad; Picker Job in Airoli, Navi Mumbai; Picker Job in Ghansoli, Navi Mumbai; Picker Job in Bhandup, Mumbai; Picker Job in Mira Road, Mumbai; Picker Job in Mulund East, Mumbai; Picker Job in TBF4 · Dasarahalli, Bengaluru; Picker Job in TBK1 · Bommanahalli, Bengaluru; Picker Job in BTM Layout, Bengaluru; Common questions; More jobs

**Open Graph detail (same on all pages marked HOME):** `og:title="Job Nexus HR | Recruitment & Staffing Agency in Bangalore"`, `og:description="Better Talent. Brighter Futures. Recruitment, staffing, payroll and compliance with one account manager who stays with you."`, `og:url="https://www.jobnexushr.com"`, `og:image=https://www.jobnexushr.com/og.png` (200, image/png, 84,568 B, 1200×630), `og:locale=en_IN`, `og:type=website`, `twitter:card=summary_large_image`. Job pages: own `og:title`, `og:url`, `og:description`, `og:type`; **no `og:image`**.

**JSON-LD:** every page has one site-wide block (`Organization` + `EmploymentAgency`, `PostalAddress`, `ContactPoint`, `OfferCatalog` of 6 `Service`s, `WebSite`). Service pages add `Service` + `BreadcrumbList`; `/jobs` adds `ItemList` (42 items) + `BreadcrumbList`; landing pages add `ItemList` + `BreadcrumbList` + `FAQPage` (3 Q&A); job pages add `JobPosting` + `BreadcrumbList`. **All blocks on all 99 crawled pages parse as JSON.** (Schema validity against Google's rich-result rules was not tested with the Rich Results Test — not measured.)

Sample `JobPosting` (`/jobs/supervisor-job-bhiwandi-mumbai-d-mart-659`): `title "Supervisor"`, `datePosted 2026-11-15`, `validThrough 2026-12-15`, `employmentType FULL_TIME`, `hiringOrganization {name: "D-Mart"}` (no logo/sameAs), `jobLocation` with full street address + `postalCode 421302` + `addressCountry IN`, `baseSalary INR 21000–22350 MONTH`, `directApply false`, `identifier` 659.

### Duplicate / near-duplicate titles & descriptions (all 99 indexable sitemap URLs)

- Exact duplicate `<title>`: **0**. Exact duplicate meta description: **0**.
- Near-duplicate titles (SequenceMatcher ratio > 0.90): **27 pairs**, chiefly the six WFH HR-recruiter jobs (differ only by city) and Housekeeping/Picker jobs differing by locality. Expected for job listings; the WFH set is the real concern (finding #8).
- `og:title` duplicated on 58 pages (finding #1).
- Titles > 60 chars: 60/99. Descriptions > 160 chars: 30/99; < 120 chars: 4/99.

## 5. Internal links (BFS crawl started 2026-11-17 04:19:55 UTC)

- Crawl from `/` following every internal `<a href>` in the server HTML (no JS execution): **87 unique URLs discovered, all returned 200. No internal link returned 404 or a redirect.**
- Header/footer links every static page, so all 17 static pages + `/` are at **click depth 1** (each has 87 inlinks). Service pages `/staffing/permanent-recruitment`, `/staffing/volume-staffing`, `/staffing/compliance`, `/staffing/bgv`, `/payroll`, `/workforce-management` are all depth 1. All job and landing pages reached are at depth 2.
- **Orphans (in sitemap, not linked anywhere):** 16 — the 14 role×city pages listed in finding #4 plus the two 404 URLs.
- `/jobs/in/bengaluru` has 33 inlinks; `/jobs/role/picker` has 36.

## 6. Images (measured 04:21:03 UTC)

- 110 `<img>` tags across the 87 crawled pages, 23 unique sources. All but one are served through **`next/image`** (`/_next/image?url=…`, `data-nimg`); the Elastic Run logo is a direct SVG (28,389 B). The home hero (`/hero-mobile.webp`) is rendered without `data-nimg`/`srcset` at `w=2048`, eager, no `fetchpriority`.
- **Formats:** all raster images are WebP originals; the optimizer returned `image/webp` for `Accept: image/avif,image/webp` (no AVIF configured). OG image is PNG.
- **Alt text:** 0 images missing the `alt` attribute. 1 decorative image with `alt=""` (`footer-building.webp`, on every page — correct for decoration).
- **Largest originals (bytes, Content-Length/size_download):** `contact-office-sketch.webp` 265,518; `cta-planning.webp` 140,676; `audience-hiring-portrait-m.webp` 124,028; `og.png` 84,568; `idea-poster.webp` 85,102; `page-payroll-hero.webp` 84,164; `page-candidates-hero.webp` 80,558; `hero-mobile.webp` 78,388. Optimized at `w=828`: 5–63 KB each. **No oversized images.**
- Inner-page hero images are `loading` eager (good for LCP); below-fold images are `loading="lazy"`.
- `_next/image` responses: `Cache-Control: public, max-age=0, must-revalidate` (HEAD on `w=828` hero; `X-Vercel-Cache: MISS` on first request).

## 7. Response headers (measured 04:18:10 and 04:22:07 UTC)

Home page `GET /` (`Accept-Encoding: gzip, deflate, br`):

```
HTTP/1.1 200 OK              (HTTP version altered by local AVG proxy — see caveat)
Cache-Control: public, max-age=0, must-revalidate
Content-Encoding: br         (237,301 B uncompressed → 34,140 B transferred)
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com; font-src 'self' data:; connect-src 'self' https://api.emailjs.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()
Referrer-Policy: strict-origin-when-cross-origin
Server: Vercel
Strict-Transport-Security: max-age=63072000
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-Nextjs-Prerender: 1
X-Vercel-Cache: HIT
Age: 64631
```

- Static pages: `X-Vercel-Cache: HIT`, prerendered.
- `/jobs`, all `/jobs/*`, `/contact`: `Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate`, `X-Vercel-Cache: MISS` (`/contact` is `force-dynamic` in the repo by design; the jobs routes declare `revalidate = 1800` but are not being cached).
- `/_next/static/chunks/*.js` and `*.css`: `Cache-Control: public,max-age=31536000,immutable`, `Content-Encoding: br`.
- No `X-Robots-Tag` header on any crawled page.
- GTM container `GTM-WWJ87LXS` present in home HTML. Note the CSP `script-src` allows only `googletagmanager.com`; GA4 collect endpoints are allowed in `connect-src`. Whether any GTM-loaded third-party tags are blocked by the CSP was not tested (not measured).
- `/apple-touch-icon.png` 404, `/manifest.webmanifest` 404, `/favicon.ico` 200 (9,100 B), `/logo.png` 200 (53,590 B), `/llms.txt` 200 (13,335 B), `/google57be15b428bba9bc.html` 200.

**TTFB** (Windows curl, `time_starttransfer`, 3 runs, 04:24:15 UTC, from the user's PC in India via `bom1`):

| URL | run 1 | run 2 | run 3 |
|---|---|---|---|
| `/` | 0.128 s | 0.111 s | 0.104 s |
| `/staffing/bgv` | 0.099 s | 0.104 s | 0.101 s |
| `/jobs` | 0.677 s | 0.493 s | 0.479 s |
| `/jobs/picker-job-btm-layout-bengaluru-elastic-run-533` | 0.451 s | 0.523 s | 0.445 s |
| `/jobs/in/bengaluru` | 0.479 s | 0.455 s | 0.780 s |
| `/contact` | 0.361 s | 0.354 s | 0.351 s |

## 8. Performance — PageSpeed Insights / CrUX (attempted 2026-11-17 04:23:43–04:23:45 UTC)

**Not measured.** All four PSI calls (home + `/staffing/permanent-recruitment`, mobile + desktop) returned **HTTP 429**:

```
"code": 429,
"message": "Quota exceeded for quota metric 'Queries' and limit 'Queries per day' of service 'pagespeedonline.googleapis.com' for consumer 'project_number:583797351490'."
"reason": "rateLimitExceeded"
```

The keyless PSI endpoint shares a global daily quota that was exhausted. CrUX API (`chromeuxreport.googleapis.com/v1/records:queryRecord`, origin) returned **HTTP 403 "Permission denied on the service"** without a key. No Lighthouse score, LCP, CLS, TBT/INP or field data is reported, and none is estimated. **Action:** re-run with a free Google Cloud API key (`&key=…`) or manually at https://pagespeed.web.dev/ and append to this file.

## 9. Custom 404 (measured 04:22 UTC)

| URL | Status | Bytes | `<title>` | robots meta | canonical |
|---|---|---|---|---|---|
| `/this-page-does-not-exist-xyz` | **404** | 116,609 | "Job Nexus HR \| Recruitment & Staffing Agency in Bangalore" | `noindex` **and** `index, follow` | `https://www.jobnexushr.com` |
| `/jobs/this-does-not-exist-999` | **404** | 57,770 | same home title | `noindex` **and** `index, follow` | `https://www.jobnexushr.com` |
| `/jobs/in/atlantis` | 404 | 58,197 | — | — | — |
| `/jobs/role/astronaut` | 404 | 58,203 | — | — | — |
| `/staffing/nonsense` | 404 | 58,156 | — | — | — |
| `/jobs/wrong-slug-659` | **308** → `/jobs/supervisor-job-bhiwandi-mumbai-d-mart-659` | — | — | — | — |
| `/jobs/659` | 404 | — | — | — | — |

It is a **real 404** (not a soft 404) with a branded page ("We couldn't find that page."). The duplicated robots meta + home canonical + home title are the problem (finding #11).

## 10. Indexation signals (searched 2026-11-17 ~04:25 UTC)

Tool used: the agent's WebSearch tool (US-located, **not Google**; results reflect that engine's index only).

- `site:jobnexushr.com` → **no results from jobnexushr.com**. Returned pages were unrelated (corporatestaffing.co.ke "hr recruitment assistant job nexus", career.com "Nexus Health Resources", nexus-hr-services.prismhr-hire.com, builtin.com Nexus Global, monster.com…).
- `"Job Nexus HR"` → **no jobnexushr.com result**. Results were other entities: "Job Nexus" resume platform (G2), a "Job Nexus" iOS app, "Nexus HR" (US), Nexus HRM Group (Albania), "Nexus Jobs" (India, Expertia).
- `jobnexushr.com Bangalore recruitment staffing` → no jobnexushr.com result; competitors shown: incruiter.com, alp.consulting, cielhr.com, sutrahr.com.

Google index count: **not measured** (no Google search access; Search Console data not available to this audit). Brand-name collision with several "Job Nexus"/"Nexus HR" entities is an observed risk.

---

## 11. Raw evidence (commands and key outputs)

All commands run from Git Bash on the user's PC; `C=/c/Windows/System32/curl.exe`.

```bash
# TLS — why Git curl fails locally (04:17 UTC)
echo | openssl s_client -connect www.jobnexushr.com:443 -servername www.jobnexushr.com | openssl x509 -noout -issuer -dates
#  issuer=OU = generated by AVG Antivirus for SSL/TLS scanning, O = AVG Web/Mail Shield, CN = AVG Web/Mail Shield Root
#  notBefore=Nov 12 07:48:29 2026 GMT  notAfter=Feb 10 07:48:28 2027 GMT   (AVG-re-signed leaf; real chain not visible from this PC)

# Redirects (04:17:57 UTC)
$C -sI -L --max-redirs 10 http://jobnexushr.com/ | grep -iE "^HTTP|^location"
#  HTTP/1.0 308 Permanent Redirect / Location: https://jobnexushr.com/
#  HTTP/1.0 308 Permanent Redirect / Location: https://www.jobnexushr.com/
#  HTTP/1.0 200 OK
$C -sI -L https://www.jobnexushr.com/about/   # 308 Location: /about → 200

# Sitemap (04:18:10 UTC)
$C -s https://www.jobnexushr.com/sitemap.xml -o sitemap.xml -D sitemap.hdr
grep -o "<loc>[^<]*</loc>" sitemap.xml | wc -l          # 101
#  Age: 64632 / Last-Modified: Mon, 16 Nov 2026 10:20:58 GMT / X-Vercel-Cache: HIT

# Crawl all sitemap URLs with a no-redirect Python urllib crawler (04:18:44 UTC)
python -I crawl.py crawl1.json sitemap_urls.txt
#  done 101 / NON200 404 /jobs/delivery-associate-job-new-town-kolkata-elastic-run-588
#  NON200 404 /jobs/role/delivery-associate/kolkata / 99 ok

# BFS link crawl from / (04:19:55 UTC)
python -I bfs.py crawl.py bfs.json     # crawled 87 discovered 87; depth histogram {2: 68, 1: 18, 0: 1}; 0 non-200

# /jobs browse links present in server HTML
grep -o 'href="/jobs/role/[^"]*"' jobs.html | sort -u
#  role pages: delivery-associate, delivery-rider, housekeeping, hr-recruiter, loader, picker, process-associate, station-associate, supervisor, van-associate
#  role×city: housekeeping/{bengaluru,chennai,hyderabad,kolkata}, picker/{bengaluru,mumbai,navi-mumbai}, van-associate/mumbai
grep -c "hr-recruiter/bengaluru" jobs.html     # 0

# Home H1 markup
#  <h1 class="editorial ..."><span class="-mb-[0.12em] block overflow-hidden pb-[0.12em]"><span class="block" style="transform:translateY(110%)">The right people,</span></span>...

# Compression and static caching (04:22:07 UTC)
$C -s -o /dev/null -D - -H "Accept-Encoding: gzip, deflate, br" -w "downloaded=%{size_download}\n" https://www.jobnexushr.com/
#  Content-Encoding: br / downloaded=34140
#  /_next/static/chunks/08vn-sx_ko3xo.js → Cache-Control: public,max-age=31536000,immutable; Content-Encoding: br; 8148 B
#  /_next/static/chunks/12rrdh5b5a--b.css → same; 1685 B

# Filtered /jobs URLs
#  /jobs?q=picker → 200, canonical https://www.jobnexushr.com/jobs, robots index, follow, same title as /jobs
#  /contact?type=partnership → 200, canonical https://www.jobnexushr.com/contact

# 404 page
$C -s https://www.jobnexushr.com/this-page-does-not-exist-xyz | grep -oE '<title>[^<]*</title>|<meta name="robots"[^>]*>|<link rel="canonical"[^>]*>'
#  <title>Job Nexus HR | Recruitment &amp; Staffing Agency in Bangalore</title>
#  <meta name="robots" content="noindex"/>
#  <meta name="robots" content="index, follow"/>
#  <link rel="canonical" href="https://www.jobnexushr.com"/>

# Job page OG (no image) and JobPosting
#  og keys on /jobs/supervisor-job-bhiwandi-mumbai-d-mart-659: og:title, og:description, og:url, og:type (4 tags)
#  WFH job 642: "jobLocationType":"TELECOMMUTE", "applicantLocationRequirements":{"@type":"Country","name":"India"},
#               "hiringOrganization":{"@type":"Organization","@id":"https://www.jobnexushr.com/#organization","name":"Job Nexus HR",...}

# PSI (04:23:43 UTC)
$C -s "https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=https%3A%2F%2Fwww.jobnexushr.com%2F&strategy=mobile&category=performance&category=seo&category=accessibility&category=best-practices"
#  HTTP 429 RESOURCE_EXHAUSTED (same for desktop and for /staffing/permanent-recruitment)
# CrUX: POST https://chromeuxreport.googleapis.com/v1/records:queryRecord {"origin":"https://www.jobnexushr.com"} → 403 PERMISSION_DENIED
```

Crawler scripts and raw JSON outputs (`crawl1.json`, `bfs.json`, `sitemap.xml`, `home.html`, `jobs.html`) were kept in the session scratchpad only, not in the repo.

### Repo cross-references for the fixes
- OG duplication: `src/app/layout.tsx` sets `openGraph.url = SITE_URL`; static pages and `jobs/in`, `jobs/role` pages do not override `openGraph`.
- Job-page missing `og:image`: `src/app/jobs/[slug]/page.tsx` `generateMetadata` → `openGraph: { title, description, url, type }` (no `images`).
- ISR not effective: `revalidate = 1800` in `src/app/jobs/page.tsx`, `jobs/[slug]`, `jobs/in/[city]`, `jobs/role/[role]`, `jobs/role/[role]/[city]` — yet live responses are `private, no-store`.
- Sitemap freshness: `src/app/sitemap.ts` `revalidate = 1800`, but live response is ~18 h old.
- robots `Host:` line: `src/app/robots.ts` line 14 `host: SITE_URL`.
- 404 metadata: repo intends `title: "Job not found | Job Nexus HR", robots: { index: false }` for missing jobs; live 404 shows home title + duplicate robots + home canonical.
