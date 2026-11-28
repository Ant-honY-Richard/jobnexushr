# 11 — Pan-India SEO, GEO and AEO: what is built and what you need to do

Date: 2026-11-20 · Branch `redesign-seo-2026-11` (not committed, not deployed).
Builds on `04` (official guidance, Business Profile rules, directories, link targets). Read this one first; `04`
has the detail and sources. Terms: **SEO** = classic search (Google, Bing). **GEO** = being used and cited by
AI answer engines (ChatGPT, Perplexity, Gemini, Copilot, Google AI Overviews/AI Mode). **AEO** = being the
direct answer (featured snippets, People Also Ask, voice, AI summaries).

What changed since `04`: the company now positions as **pan-India, run from a Bengaluru head office**. Head
terms moved from "… in Bangalore" to "… in India". Nothing here can promise rankings: a new site with no
reviews or links will take months, and "… in India" terms are more competitive than the Bangalore ones.

---

## 1. Built and verified on the site

Checked on a production build (all 90 sitemap URLs): every page 200, unique title ≤ 60 characters, unique
description, self-canonical, one H1, Open Graph + Twitter card, alt text on every image, valid JSON-LD.

| Area | What is in place | Status |
|---|---|---|
| Crawling | `robots.txt` allows all search and AI crawlers (Googlebot, Bingbot, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot(-Extended), DuckAssistBot, Amazonbot, Meta-ExternalAgent, MistralAI-User); no `noarchive`/`nosnippet` anywhere | Verified |
| Sitemap | 90 URLs from the same rules as the pages; `lastmod` on every page with a known content date (pages 2026-11-20, articles by review date, jobs by posting date); rebuilt every 30 min | Verified |
| Language / region | `<html lang="en-IN">`, `og:locale en_IN`, hreflang `en-IN` + `x-default` on every indexable page | Verified |
| Entity (Organization + EmploymentAgency) | Legal name, CIN as identifier, registered address (same line as the legal pages), phone, email, `areaServed: India`, two contact points, `sameAs` LinkedIn + Instagram + Valiro, `knowsAbout`, service catalogue | Verified |
| Pages | Service (9), FAQPage (13, only where the questions are visible), BreadcrumbList (82), Article (6), JobPosting (37), ItemList, CollectionPage, AboutPage | Verified |
| Google for Jobs | JobPosting with salary, location or remote rules, `validThrough`, openings, identifier; education mapped only to Google's accepted categories | Verified |
| AI files | `/llms.txt` (facts, services, steps, live jobs) and new `/llms-full.txt` (every page's Q&A, word for word as on the page, plus articles and openings by city) | Verified |
| Answer-ready copy | FAQ answers lead with the answer ("Yes." / "Job Nexus HR."); new **About › At a glance** facts list (legal name, CIN, founded, head office, where we work, services, focus industries, contact) | Verified |
| Pan-India proof | Home **"Where we're hiring right now"**: real openings by city from the live feed, each linking to a city job page | Verified |
| Browsers | Web app manifest (name, colours, icons), favicon + Apple icon, `/.well-known/security.txt` | Verified |
| Speed | Mobile lab 74–77 (local machine); field data after launch is what counts (`09`) | Measured, lab only |
| IndexNow | Key file in `public/`, `scripts/indexnow.mjs` ready | Built, run after deploy |

## 2. Your actions, in order (each needs your account or approval)

### Week 1 after deploy
1. **Approve the deploy** of this branch.
2. **Google Search Console** (domain property): submit `https://www.jobnexushr.com/sitemap.xml`; request
   indexing for `/`, `/staffing`, the six service pages, the three industry pages and `/jobs`. Turn on email
   alerts. Watch Enhancements › Job postings for errors.
3. **Bing Webmaster Tools**: import the site from Search Console (one click), submit the sitemap, then run
   `node scripts/indexnow.mjs` once. Bing feeds Copilot and ChatGPT search, so this matters for GEO.
4. **Send one real test enquiry** from the home form and from `/contact`.

### Google Business Profile (pan-India version of `04` §11 b)
- **Do you receive visitors at #686, L R Nagar?** If yes, show the address. If no, make a **service-area
  business** with the address hidden (most common for staffing firms; showing an address people can't
  visit is the main reason profiles get suspended).
- Service areas: Google allows up to 20. Add the cities and states you actually hire in. Today's live
  listings cover Bengaluru, Mumbai, Navi Mumbai, Bhiwandi, Chennai, Hyderabad, Kolkata and Nagpur; use those.
  Do not add cities you don't serve.
- Primary category **Employment agency**; secondary only what you do (Temp agency, Recruiter, Payroll service).
- Description: pan-India staffing from a Bengaluru head office, services, "no fee for candidates". No keywords list.
- After it's live, send me the Maps link and I will add it to the site's `sameAs`.
- **One profile only.** Don't create profiles in other cities unless you have a staffed office there.

### Citations (same name, address and phone everywhere)
Use exactly:

> Job Nexus HR · #686, Ground Floor, 22nd Cross, L R Nagar, Viveknagar, Bengaluru – 560047, Karnataka · +91 96061 97196 · https://www.jobnexushr.com

Priority (details in `04` §11 c): LinkedIn page (add "Pan-India" and the website) → Bing Places → Valiro
company page (check it links to the site) → Apple Business → Justdial → IndiaMART → Sulekha → Clutch +
GoodFirms (with real client reviews) → AmbitionBox / Glassdoor employer profiles. Skip mass "free listing"
sites and paid citation packages.

### Reviews
Ask every client and placed candidate, after the work, with one short link. Never pay, never offer anything,
never ask only happy people, no staff or family reviews. Reply to every review within 48 hours without
personal details. Reviews are the biggest local ranking factor you don't have yet.

### Links and mentions (off-page; pan-India version of `04` §11 d)
1. **Indian Staffing Federation** membership, if eligible: the strongest relevance signal for a staffing firm.
2. **Quarterly "Frontline hiring snapshot"** built from your own job listings (roles, cities, pay bands,
   openings) with the method stated. Original data is what news sites and AI answers cite. I can build the
   page and the numbers from the feed when you say go.
3. **HR media bylines** (People Matters, HRKatha, SHRM India, ETHRWorld): one useful article each, with your name.
4. **Clients**: ask permission for one case study each and whether they list staffing partners.
5. **Placement cells and ITIs** in the cities you hire in: register as a recruiter.
Never buy links or guest posts, swap links with agencies, or post links in forums.

## 3. AI search: how to track it (monthly, 20 minutes)

Ask the same 12 questions in ChatGPT (search on), Perplexity, Gemini, Copilot and Google (AI Overview), and
note whether Job Nexus HR is **mentioned** and whether **jobnexushr.com is cited**:

1. staffing company for warehouses in India · 2. bulk hiring agency India · 3. contract staffing company India
4. who pays PF and ESI for contract workers · 5. contract staffing vs third-party payroll · 6. dark store staffing agency
7. retail festive season staffing India · 8. staffing company Bengaluru · 9. manpower outsourcing services India
10. Job Nexus HR reviews · 11. is Job Nexus HR genuine · 12. picker jobs Mumbai (or a city you're hiring in)

Also check: Bing Webmaster Tools › AI performance (Copilot citations), Search Console › Performance with
"Search appearance" filters, and GA4 referrals from chatgpt.com, perplexity.ai, gemini.google.com and
copilot.microsoft.com. Questions 10–11 matter: AI tools answer "is X genuine" from reviews and listings, which
is another reason to get the Business Profile and reviews done.

## 4. Still open on the site (need your facts or a decision)
- Claims to confirm: spec §8 **X** and **AA** (pan-India servicing, site visits outside Bengaluru, Bengaluru
  openings shown first on industry pages, festive article URL ending "-bengaluru").
- **GSTIN** (shown on legal pages and usable in schema once you give it) and the **CLRA licence** number
  once issued.
- Real team and workplace photos for Business Profile and the contract staffing and industry pages.
- An author or reviewer name for the compliance articles (a named, qualified reviewer helps both Google and
  AI engines trust legal-adjacent content); `04` §1.
