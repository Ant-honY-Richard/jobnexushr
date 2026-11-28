# Job Nexus HR — 30/60/90-day growth roadmap and measurement plan

Date: 2026-11-17. Day 0 is the day the redesign is deployed to production. Builds on
`05-master-plan.md`; detail for local SEO, citations and link targets is in
`04-seo-standards-local-ai-authority.md` §11 (b)–(d), and the article schedule is in `06-content-calendar.md`.

Rankings and traffic are **not** promised. Each action lists how to check it was done; results are read from
Search Console, GA4 and Google Business Profile, never estimated.

Priority key: impact / confidence / effort, each High, Medium or Low.

## Before day 0 (owner approvals needed)

| Action | Who | I / C / E | Check |
|---|---|---|---|
| Approve and deploy the redesign branch | Owner | H / H / L | Live pages match the branch; `curl -I` on five URLs |
| Confirm the claims list in the final report (client logos, service promises, areas served) | Owner | H / H / L | Each item ticked or removed |
| Decide the Google Business Profile address option (A shown, or B service-area with hidden address) | Owner | H / H / L | Decision recorded |
| Run PageSpeed Insights on `/` and one service page, mobile and desktop, and save the results as the baseline (the API quota was exhausted during the audit) | Owner or Claude with an API key | M / H / L | Four reports saved in `docs/seo/` |

## Days 1–30: get found and measured

| Action | I / C / E | Check |
|---|---|---|
| Search Console: confirm ownership, submit `sitemap.xml`, inspect and request indexing for home, the six service pages, three industry pages and the insights hub | H / H / L | Pages report shows them as indexed or pending |
| Search Console: confirm the site is included in Search generative AI features | M / M / L | Setting shows as included |
| Bing Webmaster Tools: add the site (import from Search Console), submit the sitemap, run `scripts/indexnow.mjs` after each deploy | M / H / L | Bing shows submitted URLs |
| Create and verify the Google Business Profile: name "Job Nexus HR", primary category Employment agency, real services, real photos | H / H / M | Profile live and verified |
| Create Bing Places and the LinkedIn company page details to match; make name, address and phone identical everywhere | M / H / L | Three profiles match the website footer |
| Start the review routine: one neutral request to every client and every placed candidate after the engagement; no incentives, no selection | H / M / L | Review link and QR in use; replies within 48 hours |
| GA4: mark `generate_lead`, `employer_form_submit`, `candidate_register_submit`, `phone_click`, `whatsapp_click` as key events; link GA4 to Search Console; add an "AI assistants" channel group | H / H / L | Events appear in the Key events report |
| Send one real test enquiry from each form on production and confirm the email arrives | H / H / L | Three emails received |
| Publish weeks 1–4 of the content calendar | M / M / M | Four articles live and in the sitemap |
| Listings 1 of 2: Justdial, Sulekha, IndiaMART free profiles with identical details | M / M / M | Three listings live |

## Days 31–60: build local trust and first links

| Action | I / C / E | Check |
|---|---|---|
| Review Search Console weekly: indexed vs submitted, "crawled, not indexed", job posting errors; fix what it reports | H / H / L | No unexplained excluded pages |
| First reading of non-branded queries (regex `(?i)job ?nexus|jobnexus|nexus ?hr` as "doesn't match"); adjust titles and intros on pages that get impressions but few clicks | M / M / L | Change log entry per edit |
| Listings 2 of 2: Clutch and GoodFirms profiles; invite real clients to Clutch's verified review | M / M / M | Profiles live |
| Apply for membership where eligible: one chamber or industry association (BCIC, FKCCI, KASSIA or Peenya Industries Association) and check Indian Staffing Federation criteria | M / M / M | Application sent or ruled out, with reason |
| Register as a recruiter with two ITI or college placement cells | M / M / M | Listed on their recruiter pages |
| Ask existing clients, with permission, for one named case study and a vendor-page mention | H / M / M | One written approval |
| Publish weeks 5–8 of the content calendar; update any launch article whose legal position has changed | M / M / M | Articles live; "last reviewed" dates current |
| Add real photos (team, office, sites) to the site and the Business Profile | M / H / M | Placeholder artwork replaced |
| Conversion review: form start-to-submit rate per page, WhatsApp vs form vs call share; shorten or reorder the weakest form | M / M / L | One change shipped and measured |

## Days 61–90: original evidence and digital PR

| Action | I / C / E | Check |
|---|---|---|
| Publish the first quarterly snapshot from the company's own job listings (openings by role and area, with method and date) | H / M / H | Page live with data file |
| Pitch that snapshot to two Bengaluru business desks and one HR publication; offer the founder for comment | M / L / M | Pitches sent; any coverage logged |
| One guest article to an HR publication that accepts contributions (People Matters, HRKatha or SHRM India) | M / L / M | Submitted |
| Publish weeks 9–12 of the content calendar | M / M / M | Articles live |
| Decide on new pages from evidence only: add temporary staffing, third-party payroll or manufacturing pages if Search Console shows impressions for those queries | M / M / M | Decision recorded with the query data |
| Competitor check: re-run the ten priority searches from `03-keyword-research.md` in an Indian browser session and note who ranks | L / M / L | Table updated |
| Technical maintenance: Core Web Vitals report, broken-link crawl, sitemap vs live job feed, dependency updates | M / H / L | No failing URLs |
| Add the CLRA licence line to the site once issued; add the Business Profile URL to `sameAs` | M / H / L | Visible in the footer and JSON-LD |

## Monthly report (first working day of each month)

Report the number, the change from last month, and one sentence on why. Keep branded and non-branded apart.

| Area | Measure | Source |
|---|---|---|
| Index health | Indexed vs submitted URLs; excluded pages by reason | Search Console, Pages |
| Non-branded search | Impressions, clicks, CTR, average position; queries in the top 10 and top 20 | Search Console, regex filter |
| Branded search | Impressions and clicks | Search Console |
| Landing pages | Clicks and enquiries per service, industry and article page | Search Console + GA4 |
| AI features | Generative AI impressions; Copilot citations; sessions from AI referrers | Search Console, Bing, GA4 |
| Local | Profile views, calls, website clicks, top search terms | Business Profile |
| Reviews | New reviews, average rating, share answered within 48 hours | Business Profile |
| Enquiries | Employer enquiries and candidate registrations by channel; form start-to-submit rate | GA4 key events + inbox count |
| Jobs | Valid job posting items; clicks to job pages; apply clicks | Search Console, GA4 |
| Authority | New relevant referring domains | Search Console, Links |
| Experience | Core Web Vitals pass rate (field data once available) | Search Console, PageSpeed |

A ranking improvement is only reported when Search Console shows it over at least 28 days.

## Never

Bought links or guest posts, link swaps, mass directory submissions, incentivised or selected reviews,
keyword-stuffed profile names, virtual-office addresses, templated city or role pages, invented numbers.
