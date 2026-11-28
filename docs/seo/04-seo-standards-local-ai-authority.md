# 04 — SEO standards, local search, AI search and authority (Job Nexus HR)

Research date: **2026-11-17**. Every source below was read on that date unless noted.
Site: https://www.jobnexushr.com (Next.js 16 App Router). Business: recruitment / staffing / payroll, Bengaluru, incorporated 2026.

**Labels used throughout**

- **[O]** = official documentation from the platform (Google, Bing/Microsoft, OpenAI, Perplexity, IndexNow, Apple, Next.js).
- **[I]** = industry observation, survey or opinion (Search Engine Land, Search Engine Journal, Ahrefs, Whitespark, BrightLocal and similar). Treat it as evidence, not as a rule.
- **[V]** = could not be confirmed from a primary source during this research. Verify before acting on it.

This is research only. No code was changed, no business profile was created or claimed, and nobody was contacted.

---

## 0. The points most likely to change implementation

| # | Finding | Type | Implication for this site |
|---|---|---|---|
| 1 | Google stopped showing **FAQ rich results** on 7 May 2026 and removed the documentation on 15 Jun 2026. | [O] | `FAQPage` JSON-LD (currently in `src/components/jobs/JobHub.tsx`) no longer produces any rich result. Keep it only where the Q&A is visible and genuine. Do not add more expecting a SERP benefit. |
| 2 | Google says **Search does not use llms.txt**. Its AI-features guide says no AI text files, Markdown or special schema are needed. Ahrefs (Jun 2026) found that 97% of llms.txt files got zero requests in May 2026. | [O] + [I] | `src/app/llms.txt/route.ts` is harmless but not a ranking lever. Do not spend more effort on it. Do not describe it to the owner as "AI SEO". |
| 3 | To be eligible for AI Overviews and AI Mode, a site must be indexed, snippet-eligible, and **"included in Search generative AI features in Search Console"**. This opt-out setting launched in June 2026 and covered all sites from 31 Aug 2026. | [O] | After verifying Search Console, check the **Settings → Search generative AI** state and leave it included. Use the new Generative AI performance report. |
| 4 | **GBP address rule:** a business that does not serve customers at its address must hide it and run as a service-area business (SAB). A shown address needs permanent signage and must be staffed during stated hours. Virtual offices are ineligible. | [O] | #686 22nd Cross, L R Nagar is a ground-floor premises in a residential area. Show it only if the office is genuinely staffed, signed and receives candidates or clients. Otherwise run as an SAB with the address hidden. See §11b. |
| 5 | **Self-serving reviews:** Organization or LocalBusiness review stars are ineligible when the business controls the reviews about itself, and that includes embedded widgets. Fake reviews and undisclosed incentivised reviews can lead to a manual action (guideline added 24 Jul 2026). | [O] | Never add `aggregateRating` or `review` to the Organization/EmploymentAgency JSON-LD. Show GBP reviews on the site as plain content only, with no stars markup. |
| 6 | Schema types that still produce rich results and fit this site are **Organization** (logo and knowledge panel), **LocalBusiness**, **WebSite** (site name), **BreadcrumbList** (desktop only since Jan 2025), **Article**, **JobPosting** (India supported), and **ProfilePage** (single-person staff pages). **Service** has no rich result. | [O] | The current `seo.ts` set is fine. `Service`/`OfferCatalog` serve entity understanding only. The highest-value markup is JobPosting, provided it meets the job-posting policies. |
| 7 | Next.js streams `generateMetadata` output into `<body>` for JavaScript-executing bots, including Googlebot. Google has said that `noindex` in JS-rendered pages is "not well defined" (Dec 2025) and that rendering may be skipped for non-200 pages. | [O] | Do not rely on streamed `robots: noindex`. Use real 404/410 statuses or the `X-Robots-Tag` header for anything that must be noindexed. Check with `curl`. |
| 8 | Bing now separates **AI training** from **AI grounding**. Controls arrive in Bing Webmaster Tools on 15 Dec 2026, and Bing starts honouring them on 1 Feb 2027. NOARCHIVE/NOCACHE affect Copilot citations. | [I], citing Microsoft | Do not use `noarchive` or `nocache`. Decide on the training preference separately from grounding. Set up IndexNow. |
| 9 | Whitespark 2026 ranks the **primary GBP category** as the #1 local pack factor, and "address shown (not SAB)" #7. | [I] | The category choice matters more than almost anything else. The SAB trade-off is real but secondary, because guideline compliance comes first. |

---

## 1. Google Search Essentials, spam policies, helpful content and AI-assisted content

### Official guidance [O]

**Spam policies.** Source: https://developers.google.com/search/docs/essentials/spam-policies. The page shows no last-updated date. The Search updates log records an EEA site-reputation change on 28 Aug 2026 and a back-button-hijacking policy on 13 Apr 2026.

- **Scaled content abuse:** generating many pages "for the primary purpose of manipulating search rankings". The policy names generative AI explicitly as one way to do this. It also covers scraped or stitched content and nonsensical keyword pages.
- **Doorway abuse:** examples include city- or region-targeted pages that funnel users to one page, near-duplicate URLs, and pages that are closer to search results than to a clear hierarchy.
- **Site reputation abuse:** hosting third-party content mainly to exploit the host site's ranking signals. Outside the EEA it can lead to a manual action.
- **Expired domain abuse:** buying an expired domain and repurposing it to manipulate rankings.
- **Link spam:** buying or selling links, excessive link exchanges and "partner pages exclusively for cross-linking", sponsored or guest posts with optimised anchors, low-quality directory and bookmark links, widget and footer links, and links required by contract. Paid links are fine with `rel="sponsored"` or `rel="nofollow"`.
- **Hidden text:** accordions, tabs and screen-reader-only text are explicitly *not* violations.
- The introduction now covers manipulating generative AI responses in Search. The updates log for 15 May 2026 says spam policies apply to AI responses.

**Reviews.** The spam-policy page itself has no fake-review section. Fake reviews are covered in two places:

- The Review snippet guidelines (24 Jul 2026): https://developers.google.com/search/docs/appearance/structured-data/review-snippet
- The Maps user-contributed content policy: https://support.google.com/contributionpolicy/answer/7400114. See §6.

**Generative AI content.** Source: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content.

- AI may be used to research and structure original content.
- Using AI to generate many pages without adding value may be scaled content abuse.
- Fact-check AI output, because models can be wrong.
- The same review standard applies to titles, meta descriptions, structured data and alt text.
- Give readers context about how content was made.

**Helpful, reliable, people-first content.** Source: https://developers.google.com/search/docs/fundamentals/creating-helpful-content.

- Use the **Who / How / Why** framing. Show bylines where readers expect them. Fabricated authors and AI headshots count as deception. Disclose automation where readers would wonder about it. "Why" is the most important of the three.
- E-E-A-T is not a ranking factor by itself. **Trust** matters most, and YMYL topics get stricter treatment. Employment and finance/payroll topics touch people's livelihoods.
- Warning signs include: many topics hoping something ranks, heavy automation, summarising others without adding value, fake freshness from changing dates, and writing to a target word count.

### What this means for a small staffing firm publishing with AI assistance

1. **Service pages:** one page per service the firm actually delivers (permanent recruitment, temp staffing, payroll and so on). Each page should cover process, timelines, compliance obligations the firm handles (PF, ESI, contract-labour norms), pricing model and real examples. This is people-first content and is low risk.
2. **Industry pages:** publish one only where the firm has real placements, roles and pay data. Twenty template pages that differ only by sector name match the scaled-content and doorway patterns.
3. **Location pages and location-based job hubs** (for example "picker jobs in BTM Layout"): these are acceptable when each page lists real current jobs plus unique local information. When a hub has no live jobs, return 404/410 or remove it from the sitemap. Do not keep thin hubs indexed. *(Inference from the doorway and soft-404 guidance.)*
4. **Articles:** add a named human author with a bio page, and have a person fact-check every AI-assisted draft. Use original data, such as wage ranges and time-to-fill from the firm's own Valiro listings, because "non-commodity content" is what Google's AI-features guide asks for (§5). Add an editorial note that AI tools assist drafting and a named person reviews.
5. **Never** fabricate client logos, testimonials, placement statistics or author personas.

---

## 2. Structured data: what is supported today

Sources [O]:

- Search gallery: https://developers.google.com/search/docs/appearance/structured-data/search-gallery
- Updates log: https://developers.google.com/search/updates
- General policies: https://developers.google.com/search/docs/appearance/structured-data/sd-policies

The gallery now lists 25 features. **FAQ and HowTo are not among them.**

| Type | Rich result today? | Notes |
|---|---|---|
| **Organization** | Yes. Logo and knowledge panel details; merchant panel for stores. | **No required properties.** Recommended: `name`, `alternateName`, `legalName`, `url`, `logo` (min 112×112 px), `sameAs`, `description`, `foundingDate`, `numberOfEmployees`, `address`, `telephone`, `email`, `contactPoint`, and identifiers (`taxID`, `vatID`, `iso6523Code`, `duns`, `leiCode`, `naics`). Place it on the home page or the About page. Use the most specific subtype. [O] https://developers.google.com/search/docs/appearance/structured-data/organization |
| **LocalBusiness** (→ `EmploymentAgency`) | Yes. Business details and knowledge panel; no guarantee. | **Required:** `name` and `address`. **Recommended:** `geo` (≥5 decimals), `openingHoursSpecification`, `telephone`, `url`, `priceRange` (<100 characters), `department`. `aggregateRating`/`review` are *only* for sites reviewing *other* businesses. `additionalType` is not supported; list multiple types as an array. [O] https://developers.google.com/search/docs/appearance/structured-data/local-business |
| **WebSite** | Yes. Site name in results. | Required: `name` and `url` on the home page (domain root only). `alternateName` is optional. Add to the existing WebSite node rather than duplicating it. [O] https://developers.google.com/search/docs/appearance/site-names |
| **BreadcrumbList** | Yes, **desktop only** (log entry 22 Jan 2025). | Keep it. It is cheap. |
| **Article / BlogPosting** | Yes. Title, image and date display. | No required properties. Recommended: `headline`, `image` (16×9, 4×3, 1×1), `datePublished` and `dateModified` with timezone, and `author` as a separate `Person` with `url`/`sameAs`. Keep `author.name` to the name only. [O] https://developers.google.com/search/docs/appearance/structured-data/article |
| **JobPosting** | Yes. Google jobs experience; **India supported**. | Required: `title`, `description` (complete HTML, different from the title), `datePosted`, `hiringOrganization`, `jobLocation` (or `applicantLocationRequirements` for fully remote roles). Recommended: `baseSalary` (actual, not estimated), `employmentType`, `validThrough`, `identifier`, `directApply`. Policies: single-job pages only; no expired postings; remove the posting once filled; everything in the markup must be visible; `TELECOMMUTE` only for fully remote roles. The Indexing API is still recommended for job URLs. [O] https://developers.google.com/search/docs/appearance/structured-data/job-posting |
| **ProfilePage** (`mainEntity` Person) | Yes. Mainly helps creator understanding and Discussions/Forums. | Valid for "an employee page on a company website" that focuses on one person. Not for a multi-person team page. Required: `mainEntity` and `mainEntity.name`. [O] https://developers.google.com/search/docs/appearance/structured-data/profile-page |
| **Review snippet** | Yes, but **not** for self-serving Organization/LocalBusiness reviews. | Ineligible when the business controls the reviews about itself, including through third-party widgets. Fake or undisclosed incentivised reviews can lead to a manual action. [O] https://developers.google.com/search/docs/appearance/structured-data/review-snippet |
| **FAQPage** | **No.** Retired 7 May 2026; documentation removed 15 Jun 2026. | [O] Updates log. [I] Search Engine Land: https://searchengineland.com/google-to-no-longer-support-faq-rich-results-476957. Secondary sources say Google may still use the markup for understanding; I did not find this in a primary source [V]. |
| **Service** | **No rich result.** It is not in the gallery. | Entity understanding only. Fine to keep in `OfferCatalog`. |
| Retired recently | Course info, Estimated salary, Learning video, Special announcement, Vehicle listing (docs removed 9 Sep 2025); Practice problems and Dataset (deprecated Nov 2025); ClaimReview (retirement banner Jun 2025). | [O] Updates log. Do not implement any of these. |

**Core rules [O]:**

- Markup must match the visible main content: "Don't mark up content that is not visible to readers of the page."
- Items missing required properties are ineligible.
- A structured-data manual action removes rich-result eligibility but does not change web ranking.
- Google's AI-features guide says there is **no special schema for AI**. Use structured data for rich results and keep it consistent with visible text.

**Site-specific notes (from reading `src/lib/seo.ts` and `valiro.ts`, not edited):**

- The Organization node uses `["Organization","EmploymentAgency"]`. That is correct, because the array form is allowed.
- Because LocalBusiness needs `address`, the registered address in the JSON-LD must match what the site shows visibly. If GBP runs as an SAB with a hidden address, the website can still show the registered office, which Indian company-law disclosure requires anyway. Keep the name and phone identical everywhere.
- The JobPosting data comes from Valiro pages that carry their own JobPosting markup. The same posting is therefore marked up on two domains. Decide which URL is the primary posting page, and keep `directApply` false or omitted, because applying happens on Valiro. I did not find a Google rule on cross-domain duplicate job postings during this pass, so verify how Google handles it in the job posting guide's FAQ [V].

---

## 3. JavaScript SEO and Next.js (App Router)

**Official Google guidance [O].** Sources:

- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/essentials/technical
- Updates log entries for Dec 2025 to Mar 2026

**Rendering and status codes**

- Google processes pages in three phases: crawl, render, index.
- Only HTTP 200 pages are indexed, and non-200 pages may skip rendering.
- **Soft 404s:** use a real 404 status. Where that is impossible, redirect with JavaScript to a 404 URL or add `noindex` in the error view.

**noindex**

- Google may skip rendering when it sees `noindex`, so removing `noindex` with JavaScript may not work.
- `noindex` in JS-rendered pages is "not well defined" (15 Dec 2025).
- A note on robots meta tags processed outside `<head>` was added on 24 Mar 2026.

**Canonical**

- Set it in the HTML. Do not change it with JavaScript to a different URL.
- Have exactly one canonical per page. JS canonicalization best practices were added on 17 Dec 2025.

**Links and URLs**

- Use crawlable `<a href>` links and the History API. Avoid fragment-based routes.

**Pagination**

- Give each page its own URL and a self-canonical. Do not canonicalise to page 1.
- Google does not use `rel=next/prev`.
- Link pages with plain `<a href>`, because Google does not click "load more".
- Noindex or block filter and sort permutations.
- Source: https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading

**Sitemaps**

- Use absolute canonical URLs only.
- `lastmod` is used only if consistently accurate, meaning a significant change happened. Google ignores `changefreq` and `priority`.
- Limit is 50k URLs or 50 MB per file. Submit through Search Console or a `Sitemap:` line in robots.txt.
- Source: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

**Next.js specifics [O].** Source: https://nextjs.org/docs/app/api-reference/functions/generate-metadata, last updated 2026-11-06.

- Metadata exports work only in Server Components. If the route is prerenderable, metadata goes into the initial HTML `<head>`.
- **Streaming metadata (v15.2+):** for dynamic `generateMetadata`, tags are *appended to `<body>`* for bots that run JavaScript (Googlebot is named). HTML-limited bots get the metadata in `<head>`, because Next.js waits for it. The bot list is controlled by `htmlLimitedBots`, and `htmlLimitedBots: /.*/` disables streaming entirely.
- `metadataBase` plus relative `alternates.canonical` gives absolute canonicals.
- Nested `openGraph` and `robots` objects are **shallow-merged**: a child that sets `openGraph` replaces the parent's whole object.
- `metadata.pagination` emits `rel=prev/next`. Google ignores it, but it is harmless.

**Implications**

1. Keep job, service and article routes prerendered (ISR/`revalidate`) so canonical, title and robots tags are in `<head>`.
2. For pages that must be removed (expired jobs, empty hubs), return `notFound()` before streaming starts, or set a 410/404 status, and confirm the real status with `curl -I`. If streaming has started, Next.js may send 200 with an injected noindex meta. This is a known behaviour; verify it on this build [V].
3. Consider `htmlLimitedBots` covering Bingbot, which is probably already in the default list [V]. That way Bing, Copilot and other non-JS crawlers see `<head>` metadata.

---

## 4. Core Web Vitals

| Metric | Good | Source |
|---|---|---|
| LCP (loading) | ≤ 2.5 s | [O] https://developers.google.com/search/docs/appearance/core-web-vitals ; https://web.dev/articles/vitals |
| INP (responsiveness; replaced FID as a stable Core Web Vital in 2024) | ≤ 200 ms | same |
| CLS (visual stability) | ≤ 0.1 | same |

- **Measurement:** use the 75th percentile of page loads, split by mobile and desktop (web.dev). Field data comes from CrUX, shown in the Search Console Core Web Vitals report and PageSpeed Insights.
- **Ranking role [O]:** Google says good Core Web Vitals align "with what our core ranking systems seek to reward", and it "highly recommend[s]" achieving them. It does not call them a standalone ranking factor. Relevance and helpfulness dominate.
- **Practical point:** a new low-traffic site may have no CrUX field data. Use Lighthouse lab data and real-user monitoring (for example Vercel Speed Insights) until CrUX appears.

---

## 5. AI search

### Google AI Overviews / AI Mode [O]

Sources:

- AI features: https://developers.google.com/search/docs/appearance/ai-features
- AI optimization guide (first published 15 May 2026): https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Control what you share: https://developers.google.com/search/docs/crawling-indexing/control-what-you-share
- Google blog, 3 Jun 2026, updated 31 Aug 2026: https://blog.google/products-and-platforms/products/search/new-opportunities-control-and-insights-for-website-owners/

**Eligibility**

- A page must be indexed and eligible to show with a snippet: "There are no additional requirements… nor other special optimizations necessary."
- The AI optimization guide adds that the site must be **included in Search generative AI features in Search Console**.

**Controls**

- Robots.txt rules for Googlebot.
- `nosnippet`, `data-nosnippet` and `max-snippet` limit what can be shown.
- `noindex` removes the page from Search.
- **Search generative AI control:** a site-level Search Console setting. Opting out removes the site from AI Overviews, AI Mode and AI Overviews in Discover. It "will not be used as a ranking signal" elsewhere.
- **Google-Extended** limits AI training and grounding in some of Google's *other* systems. It does **not** control Search or AI Overviews.

**Recommended practices**

- Non-commodity, first-hand content.
- Clear headings, with images and video where they help.
- Semantic HTML, crawlable JavaScript, good page experience, and less duplicate content.
- Keep Business Profile data current. Google points local businesses to GBP for visibility in AI responses.

**Explicitly not needed or unhelpful**

- llms.txt, AI text files, Markdown versions, or special schema. Google Search ignores them.
- "Chunking" content into small pieces.
- Rewriting content for synonyms or long-tail variants.
- Buying or seeding inauthentic "mentions", which spam systems block.
- Mass pages created for fan-out queries, which count as scaled content abuse.
- Google also says to be wary of AEO/GEO tools that promise results. "AEO" and "GEO" are "still SEO".

**Measurement**

- AI Overviews and AI Mode traffic is counted in the Performance report under "Web". AI Mode was counted from 16 Jun 2025.
- There is a separate **Generative AI performance report** in Search Console.

### Bing / Copilot

**Bing Webmaster Guidelines, rewritten 26–27 Feb 2026.**

- [I] Search Engine Journal: https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/568442/
- [I] Search Engine Roundtable: https://www.seroundtable.com/bing-webmaster-guidelines-updated-41002.html
- The official page (https://www.bing.com/webmasters/help/webmasters-guidelines-30fba23a) renders only with JavaScript and could not be read directly [V].

What the guidelines reportedly say:

- They cover Bing, Copilot and grounding API results, and name GEO as eligibility for grounding and citation, with no guarantee.
- **NOARCHIVE** blocks use in Copilot answers and grounding.
- **NOCACHE** limits Copilot to URL, title and snippet.
- `nosnippet`/`data-nosnippet` may reduce citation quality.
- Large-scale content generated without oversight may be excluded.
- New abuse sections: "Artificially Engineered Language" and "Prompt Injection and AI Manipulation".
- Grounding advice: state facts explicitly, keep entity names consistent, one topic per URL, key information near the top.

**Other Bing points**

- **AI Performance report** in Bing Webmaster Tools: Copilot citations, public preview from Feb 2026. Intents, Topics, Citation Share and Compare were added Jun 2026 [I].
- **New AI training vs grounding controls** (announced 30 Oct 2026) [I]: https://seroundtable.com/microsoft-bing-ai-controls-42429.html. The training preference goes in robots.txt. Grounding controls arrive in Bing Webmaster Tools on 15 Dec 2026, and Bing honours them from 1 Feb 2027.
- Bing recommends accurate sitemap `lastmod` and IndexNow for AI-era recrawling [I]: https://www.searchenginejournal.com/bing-recommends-lastmod-tags-for-ai-search-indexing/552642/

### OpenAI [O]

Source: https://developers.openai.com/api/docs/bots (redirected from platform.openai.com/docs/bots).

| Agent | Purpose | robots.txt |
|---|---|---|
| **OAI-SearchBot** | Inclusion in ChatGPT search answers | Honoured. Opted-out sites can still appear as navigational links. IP list: openai.com/searchbot.json |
| **GPTBot** | Training foundation models | Honoured. Independent of OAI-SearchBot. |
| **ChatGPT-User** | User-initiated fetches | "robots.txt rules may not apply". Not used for search inclusion. |
| OAI-AdsBot | Ad landing-page checks | n/a |

To appear in ChatGPT search, allow OAI-SearchBot, allow its IP ranges in the WAF/CDN, and allow about 24 hours after a robots.txt change.

### Perplexity [O]

Source: https://docs.perplexity.ai/guides/bots

- **PerplexityBot** handles search indexing, is not used for training, and honours robots.txt. IP list: perplexity.ai/perplexitybot.json
- **Perplexity-User** handles user-initiated fetches and "generally ignores robots.txt".
- Changes take up to 24 hours.

### llms.txt: actual status

| Party | Position | Type |
|---|---|---|
| Google Search | Doesn't use it ("Clarified that Google Search doesn't use llms.txt files", 15 Jun 2026). No AI text files are needed. | [O] |
| OpenAI, Perplexity, Microsoft | No documentation found saying they honour llms.txt. Their bot docs cover robots.txt only. | [O] by absence |
| Ahrefs study, 15 Jun 2026: https://ahrefs.com/blog/llmstxt-study/ | 137k domains studied; about 28% have the file. **About 97% of files had zero requests in May 2026.** GPTBot and Claude-Code were the top named AI fetchers. No AI bot probed for files that did not exist. Coding agents are the most plausible audience. | [I] |
| Chrome Lighthouse | An experimental "agentic browsing" audit reportedly checks llms.txt. | [I] [V] |

**Conclusion:** llms.txt is harmless and cheap, but there is no evidence it influences ranking or citation in any answer engine. Treat it as a documentation convenience for agents, not as SEO.

### Evidence-based practices for being cited by answer engines

1. **Be indexed and crawlable** by Googlebot, Bingbot, OAI-SearchBot and PerplexityBot: robots.txt allows them and the CDN/WAF does not block their IP ranges. [O]
2. **Be snippet-eligible.** Avoid `nosnippet`, NOARCHIVE and NOCACHE, and keep the Search Console generative AI setting at included. [O]
3. **Put clear, explicit, first-hand facts in text**: fees model, service areas, compliance handled, wage bands from real postings, and consistent entity names. [O] Google AI guide; [I] Bing guidelines.
4. **Keep the Google Business Profile and Bing Places data complete and current.** Google points local businesses to GBP for AI visibility. [O]
5. **Earn real third-party mentions**: press, associations, directories. Inauthentic mentions are blocked. [O]
6. Use IndexNow and accurate `lastmod` so Bing and Copilot see fresh pages. [I], citing Bing.

### Popular "GEO" claims that are unproven or contradicted

- "llms.txt gets you cited." Contradicted by Google [O]; no adoption by the major bots in the evidence [I].
- "Chunk content into 40–60-word answer blocks." Google says this is not required [O].
- "Add special AI schema / FAQ schema for AI Overviews." Google says there is no special schema, and FAQ rich results are retired [O].
- "Rewrite pages for every long-tail or fan-out variant." Google says no, and calls mass pages for this scaled abuse [O].
- "Seed brand mentions on Reddit, Quora or forums." Google says inauthentic mentions are blocked [O]. Bing's new "artificially engineered language" and "prompt injection" sections cover attempts to manipulate citations [I].
- "Freshness hacks such as changing dates." Listed by Google as a search-engine-first warning sign [O].
- "GEO tools that measure your AI rank." Google warns against tools claiming access to internal metrics [O]. Vendor "share of voice in AI" tools can be useful directionally, but they sample prompts and are not ground truth [I].
- "E-E-A-T is a ranking factor you can add." Google says it is not a ranking factor by itself [O].

---

## 6. Local SEO for a Bengaluru staffing firm

### Google Business Profile guidelines [O]

Source: https://support.google.com/business/answer/3038177

**Eligibility**

- The business must make in-person contact with customers during stated hours, either at its location or by travelling to customers.
- A staffing firm that receives candidates for walk-in registration or interviews, or visits clients, qualifies.

**Address**

- The address must be the precise, real location.
- **P.O. boxes and remote mailboxes are not accepted.**
- **Virtual offices are ineligible** unless staffed during business hours.
- Co-working spaces qualify only with clear signage, staff on site during hours, and customers received there.
- If you show an address, keep permanent fixed signage.

**Service-area businesses**

- Use one profile for the central office plus a service area.
- **"You should hide your business address"** if customers are not served there.
- The service area should be no more than about 2 hours' driving from the base.

**Name**

- Use the real-world name, with no keywords, taglines, locations or phone numbers.
- Legal suffixes such as "Pvt Ltd" are allowed only if real-world signage and branding consistently use them.
- Unnecessary information can lead to suspension.
- For this business, use **"Job Nexus HR"**. Do *not* use "Job Nexus HR – Staffing Agency Bengaluru".

**Categories**

- Use as few as possible. The primary category should describe what the business *is*, not its services.

**Phone, website and hours**

- The phone must be local where possible and under the business's direct control.
- Do not use premium-rate numbers.
- Do not redirect to another business.
- Enter real customer-facing hours. Appointment-only businesses should not list regular hours.

**Verification [O].** Source: https://support.google.com/business/answer/7107242

- Methods: video recording (recommended when offered), phone/SMS, email, live video call, postcard, and instant verification through a Search Console-verified site.
- Google chooses the available methods by business type, public information, region and hours, and they "can't be changed".
- The page does not list India-specific methods.
- [I] Practitioners report that video verification is now the default in most markets, including India. It needs a continuous recording showing the signage or location, the tools of the trade, and proof of management access, such as unlocking the office.
- Video verification will be hard to pass for an unsigned residential premises. That is another reason to decide the address question first.

**Categories for this industry** [I]: exact names come from third-party category lists (https://daltonluka.com/blog/google-my-business-categories). Confirm them in the GBP picker [V].

| Category (exact string per list) | Role for Job Nexus HR |
|---|---|
| **Employment agency** | Recommended **primary**. It is the broadest fit for recruitment and staffing. |
| Temp agency | Secondary, because the firm does temporary or contract staffing. |
| Recruiter | Secondary. Some practitioners recommend having both "Recruiter" and "Employment agency" [I] (Haley Marketing). |
| Executive search firm | Only if the firm actually does retained or senior search. |
| Payroll service | Secondary, because the firm does payroll. |
| Human resource consulting | Secondary, only if HR advisory work is actually sold. |
| BPO placement agency, Employment consultant, Career guidance service | Exist in the list. Use only if accurate. |

*"Recruitment agency"* appears in some guides; it may not exist in the Indian picker [V].

**Services and description fields**

- Add each real service: permanent hiring, contract/temp staffing, bulk/blue-collar hiring, payroll processing, statutory compliance (PF/ESI), and so on, each with a short description.
- The description should be plain and factual: no URLs, no promotional caps, no keyword lists.
- Add **products/services, photos** (office or signage only if the address is shown; team at work; job-fair participation), **posts** (live openings, hiring drives) and **Q&A**.

### Reviews: policy and compliant acquisition [O]

Source: https://support.google.com/contributionpolicy/answer/7400114

**Prohibited**

- Paid or in-kind reviews.
- Incentives (discounts, free services) for posting, changing or removing a review.
- **Review gating**: asking only happy customers, or discouraging negative reviews.
- Pressuring customers on the premises.
- Asking staff to solicit a set *number* of reviews or reviews with specific content.
- **Conflict-of-interest reviews** from employees, ex-employees, contractors or family.

**Compliant practice**

- Send *every* placed candidate and every client the same neutral request after the engagement, by WhatsApp, email or a QR card, with the GBP review link.
- Respond to all reviews, positive and negative, factually and without personal data.
- Do not offer gift cards or "₹100 for a review".
- **Candidates are customers too.** A placed candidate's genuine experience is a legitimate review. Reviews from candidates the firm *employs* on its own payroll (contract staff) may be a conflict-of-interest grey area; keep requests to clients and to candidates placed with third-party employers. This is an interpretation, not stated by Google.

**Consumer expectations [I].** BrightLocal Local Consumer Review Survey 2026, published 11 Feb 2026, 1,002 **US** adults: https://www.brightlocal.com/research/local-consumer-review-survey/

- 97% read reviews.
- 74% consider only reviews from the last 3 months.
- 47% won't use a business with fewer than 20 reviews.
- 68% require at least 4 stars.
- 89% expect owner responses.
- Use of AI tools for local recommendations rose from 6% to 45%.
- This is US data; Indian behaviour may differ.

### Local ranking factors [I]

Source: Whitespark Local Search Ranking Factors, 2026 edition, published 6 Nov 2025, 47 experts: https://whitespark.ca/local-search-ranking-factors/

Top 10 local-pack factors:

1. Primary GBP category
2. Proximity to the searcher
3. Keywords in the GBP business title (a guideline violation if the keywords are not the real name; do not do this)
4. Physical address in the city of search
5. Open at the time of search
6. High star rating
7. Address shown (not SAB)
8. Additional categories
9. Number of native Google reviews with text
10. Map pin placement

Review and behavioural signals gained importance; links and citations slipped. This is expert opinion, not measured data.

### NAP consistency

- Use one canonical form everywhere: **Job Nexus HR**, one phone number (local mobile or landline under the firm's control, the same as on the website and WhatsApp), and the website URL `https://www.jobnexushr.com/`.
- For the address, use the same formatting of the registered office (#686, 22nd Cross, L R Nagar, Bengaluru 560047) on directories that require one. Where a directory allows hiding the address (Justdial and several others let you show only the locality) and GBP runs as an SAB, hide it [I] common practitioner advice.

---

## 7. Link acquisition within Google's policies

### What Google prohibits [O]

Source: the spam policies, link spam section.

- Paid links without `sponsored`/`nofollow`.
- Link exchanges and "partner pages" built for cross-linking.
- Guest posts or sponsored posts with keyword-rich anchors.
- Low-quality directories and bookmarks.
- Widget and footer links.
- Private blog networks and expired-domain redirects (expired domain abuse).
- Automated link services.
- Forum signatures.

### Disavow tool [O]

Source: https://support.google.com/webmasters/answer/2648487

- Use it only if there are "a considerable number of spammy, artificial, or low-quality links" **and** they caused, or are likely to cause, a manual action.
- Most sites don't need it, because "Google can assess which links to trust".
- If used wrongly it can harm performance.
- It doesn't work for Domain properties.
- **Recommendation for this new site: do not use it.**

### Realistic tactics

The specific targets are in §11d.

**Association memberships**

- Indian Staffing Federation, NHRD Network, BCIC, FKCCI and sector associations such as KASSIA and Peenya Industries Association.
- Member directories often link out, but check each one [V].

**Genuine partner and client pages**

- Ask clients whether they would list Job Nexus HR on a vendor or partner page, or co-publish a case study.
- These must be genuine relationships, not reciprocal swaps.

**Original data from the firm's own listings**

- A quarterly "Bengaluru blue-collar wages and demand" report based on Valiro postings: roles, areas, pay bands, time-to-fill.
- This is the most defensible link asset for local and business press, and Google's AI guide asks for exactly this kind of non-commodity content.

**Expert commentary platforms**

- HARO (relaunched by Featured in 2025), Connectively (revived by Featured in Jun 2026), Featured.com, Source of Sources (free) and Qwoted [I].
- None is India-specific. Indian HR and business journalists use them less; direct pitching to Indian outlets (§11d) matters more.

**HR publications**

| Publication | Contribution route | Status |
|---|---|---|
| **People Matters** | "Write for us" page (https://www.peoplematters.in/write-for-us). Contributors are C-suite, HR leaders or researchers; data-backed op-eds of 700–1,500 words; reply in 5–7 working days. | [I] via search snippet [V] |
| **HRKatha** | Guest Article section for HR practitioners: about 1,000 words, non-promotional, original. HRKatha holds copyright. | [I] [V] |
| **SHRM India** | Two routes. "From the Workplace" accepts submissions from HR professionals. The news section accepts proposals only, not unsolicited manuscripts (https://www.shrm.org/in/topics-tools/news/shrm-writers-guidelines). | [I] [V] |
| **ETHRWorld** (Economic Times) | No public contributor guideline found. Pitch the editorial desk with data or expert-quote angles. | [V] |

Expect contributed-content links to be nofollow or attribution-only. Their value is visibility and E-E-A-T, not PageRank.

**College placement cells**

- Register as a recruiter with Bengaluru colleges, ITIs and polytechnics.
- Recruiter lists sometimes link out. More importantly, they are a real supply channel.

**Local business press**

- Bangalore Mirror, Deccan Herald (Bengaluru), The Hindu (Bengaluru) and Citizen Matters.
- Pitch only data stories, such as the wage report, or community stories like job fairs. Never pay for "news" placements without disclosure.

**Avoid**

- Fiverr or "1000 backlinks" packages and paid guest posts with exact-match anchors.
- "Directory submission" services (hundreds of low-quality directories).
- PBNs, link exchanges, and footer credits on client sites.
- Fake or AI-written press releases spread over syndication networks.

---

## 8. Bing Webmaster guidance and IndexNow for Next.js

**Bing:** see §5 for the guidelines. Practical steps:

- Verify the site in Bing Webmaster Tools. Import from Search Console to save time.
- Submit the sitemap.
- Watch the AI Performance report.
- Avoid NOARCHIVE/NOCACHE if Copilot citations are wanted.
- Configure the new training/grounding preferences when they appear (15 Dec 2026).
- Bing Places can import the GBP listing.

**IndexNow [O].** Sources: https://www.indexnow.org/documentation ; https://www.indexnow.org/searchengines.json

- Participants: **Bing, Yandex, Seznam, Naver, Yep, Internet Archive, Amazonbot.** **Google is not a participant.**
- Key: 8–128 characters (letters, digits, dashes), hosted as `https://www.jobnexushr.com/<key>.txt` containing the key in UTF-8.
- Submit with `POST https://api.indexnow.org/indexnow` (or `https://www.bing.com/indexnow`), header `Content-Type: application/json; charset=utf-8`, and body `{host, key, keyLocation?, urlList[≤10,000]}`.
- One submission is shared among all participants.
- Responses: 200 OK, 202 accepted pending key check, 400 bad format, 403 key invalid, 422 URL or host mismatch, 429 too many requests.

**Next.js implementation pattern (for the dev team; not implemented here)**

1. Put the key file in `public/<key>.txt`, or serve it from a route handler. The key is not a secret, because it is public by design.
2. Add a server-only helper `submitIndexNow(urls: string[])`, called from:
   - (a) a post-deploy step that sends URLs whose content changed. Compare against the previous sitemap `lastmod`, and do not send the whole site every deploy.
   - (b) the Valiro job sync when a job is added, changed or removed. Submit removed URLs too, so Bing recrawls and sees the 404/410.
3. Keep the IndexNow key in an environment variable, but serve the matching file. Never call IndexNow at build time from code that needs secrets.
4. Keep the Google Indexing API separate. Google recommends it for JobPosting URLs; it needs a service account and is limited to job posting and livestream pages.

---

## 9. Measurement

**Search Console [O]**

- **Performance:** queries, pages, countries, devices, search appearance, clicks, impressions, CTR and position. The "Web" type includes AI Overviews and AI Mode.
- **Generative AI performance report** (from Jun–Aug 2026): impressions and pages in AI features.
- **Indexing:** Pages report, Sitemaps, URL Inspection (rendered HTML, canonical chosen by Google).
- **Experience:** Core Web Vitals and HTTPS.
- **Enhancements:** Job postings, Breadcrumbs, Organization/logo and similar.
- **Manual actions.**

**Branded vs non-branded queries**

- Search Console has a **branded queries filter**, announced 20 Nov 2025 (https://developers.google.com/search/blog/2025/11/search-console-branded-filter) and expanded to all *eligible* properties in Mar 2026 [I].
- A new site may not be eligible because of low volume. Until it is, use a Performance-report query regex filter, `(?i)job ?nexus|jobnexus|nexus ?hr`, as "matches" for branded and "doesn't match" for non-branded.

**GA4**

- Sessions by source and medium, landing pages, key events (form submits, WhatsApp clicks, outbound "Apply on Valiro" clicks, phone taps) and engagement.
- Link GA4 to Search Console to see organic query data next to GA4 landing pages. Google's doc on using them together was added 6 Feb 2025 [O].
- AI referrals show as sources such as `chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com` and `gemini.google.com`. Create a custom channel group "AI assistants" [I] common practice.

**GBP Performance [O]**

Source: https://support.google.com/business/answer/9918094

- Interactions, **search terms** (monthly, up to 5 days' delay), views (unique people per day on Search and Maps), calls, website clicks, direction requests, message conversations and bookings.

**Bing Webmaster Tools**

- Search performance plus the AI Performance (Copilot citations) report.

### Sensible monthly KPI set for a new site (months 1–12)

| Area | KPI | Why |
|---|---|---|
| Index health | Indexed vs submitted URLs; count of soft 404s, "crawled – not indexed" and duplicate-canonical issues | Catches thin job and hub pages early |
| Visibility | **Non-branded** impressions and clicks (Search Console); count of non-branded queries in the top 10 | The real growth signal for a new brand |
| Brand | Branded impressions and clicks | Measures offline and PR awareness |
| AI | Search Console generative AI impressions; Bing Copilot citations; GA4 sessions from AI referrers | New channel; track the trend only |
| Jobs | Job posting rich-result valid items (Search Console Enhancements); clicks to job pages; outbound "Apply" clicks | Core candidate funnel |
| Local | GBP views, calls, website clicks and direction requests; top GBP search terms | Local pack performance |
| Reputation | New Google reviews per month, average rating, % responded within 48 hours | Ranking and conversion factor |
| Conversion | Employer enquiries and candidate registrations (GA4 key events) by channel | Business outcome |
| Authority | New referring domains (Search Console Links or Ahrefs/Semrush) that are relevant and editorial | Quality over quantity |
| Experience | Core Web Vitals pass rate (field data when available, otherwise lab) | Hygiene |

---

## 10. Source register (all read 2026-11-17)

**Official [O]**

- Google spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Google gen-AI content: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- Google helpful content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google Search updates log: https://developers.google.com/search/updates
- Structured data gallery: https://developers.google.com/search/docs/appearance/structured-data/search-gallery
- General structured data policies: https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- Organization / Local business / Site names / Article / JobPosting / ProfilePage / Review snippet: `developers.google.com/search/docs/appearance/...` (URLs in §2)
- AI features: https://developers.google.com/search/docs/appearance/ai-features
- AI optimization guide: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Control what you share: https://developers.google.com/search/docs/crawling-indexing/control-what-you-share
- Google blog on the generative AI control: https://blog.google/products-and-platforms/products/search/new-opportunities-control-and-insights-for-website-owners/
- JS SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Technical requirements: https://developers.google.com/search/docs/essentials/technical
- Pagination: https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading
- Sitemaps: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Core Web Vitals: https://developers.google.com/search/docs/appearance/core-web-vitals ; https://web.dev/articles/vitals
- Disavow: https://support.google.com/webmasters/answer/2648487
- GBP guidelines: https://support.google.com/business/answer/3038177 ; verification: https://support.google.com/business/answer/7107242 ; performance: https://support.google.com/business/answer/9918094
- Maps review policy: https://support.google.com/contributionpolicy/answer/7400114
- OpenAI bots: https://developers.openai.com/api/docs/bots
- Perplexity bots: https://docs.perplexity.ai/guides/bots
- IndexNow: https://www.indexnow.org/documentation ; https://www.indexnow.org/searchengines.json
- Next.js generateMetadata (updated 2026-11-06): https://nextjs.org/docs/app/api-reference/functions/generate-metadata

**Industry [I]**

- SEL on FAQ retirement: https://searchengineland.com/google-to-no-longer-support-faq-rich-results-476957
- SEJ on Bing guidelines: https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/568442/
- SER on Bing AI controls: https://seroundtable.com/microsoft-bing-ai-controls-42429.html
- SER on Bing guidelines: https://www.seroundtable.com/bing-webmaster-guidelines-updated-41002.html
- SEJ on Bing lastmod: https://www.searchenginejournal.com/bing-recommends-lastmod-tags-for-ai-search-indexing/552642/
- Ahrefs llms.txt study: https://ahrefs.com/blog/llmstxt-study/
- Whitespark LSRF 2026: https://whitespark.ca/local-search-ranking-factors/
- BrightLocal LCRS 2026: https://www.brightlocal.com/research/local-consumer-review-survey/
- Category list: https://daltonluka.com/blog/google-my-business-categories
- Haley Marketing staffing GBP guide: https://www.haleymarketing.com/2025/05/27/ultimate-guide-google-business-profile-optimization/
- Clutch Bengaluru staffing: https://clutch.co/in/hr/staffing/bengaluru
- GoodFirms staffing India: https://www.goodfirms.co/business-services/staffing/india
- People Matters write-for-us: https://www.peoplematters.in/write-for-us
- SHRM India writer guidelines: https://www.shrm.org/in/topics-tools/news/shrm-writers-guidelines
- HRKatha guest writer: https://www.hrkatha.com/author/guest-writer/
- Apple Business (replaced Business Connect, Apr 2026): https://support.apple.com/126603

---

## 11. Deliverables

### (a) Technical and on-page checklist for this Next.js site

Derived from the official guidance above. Items marked ✅ appear to be already in place, based on reading `robots.ts` and `seo.ts`. Re-verify each one.

**Crawl and index**

- [ ] Every indexable route returns **200** with server-rendered main content. Confirm with `curl -s https://www.jobnexushr.com/<path>` that the text, `<title>`, canonical and JSON-LD are in the raw HTML.
- [ ] Expired or filled jobs and empty location/role hubs return **404 or 410**, not 200 with "no jobs". Confirm with `curl -I`. Remove them from `sitemap.ts` on the same revalidation cycle.
- [ ] Do not use streamed `generateMetadata` for `robots: noindex`. Use static `metadata`, an `X-Robots-Tag` header (`next.config` headers or proxy), or a real 404. Never ship `noindex` in the initial HTML of a page you want indexed.
- [ ] One self-referencing absolute canonical per page via `metadataBase` + `alternates.canonical`. Paginated lists self-canonicalise. Filter and sort URLs (query params) are `noindex` or excluded.
- [ ] Every page is reachable through `<a href>` links (`next/link`). No "load more"-only discovery for jobs; add paginated `?page=n` links or rely on the sitemap.
- [ ] Sitemap: canonical absolute URLs only; `lastmod` = the real last significant change (job `datePosted`/updated, article `dateModified`), not the build time. Submit in Search Console and Bing Webmaster Tools. ✅ The robots.txt `Sitemap:` line exists.
- [ ] robots.txt: keep `/api/` disallowed and keep Googlebot, Bingbot, OAI-SearchBot and PerplexityBot allowed. ✅
   - Decide the **training** stance (GPTBot, Google-Extended, ClaudeBot, and Bing's training preference from Feb 2027) as a business choice. Allowing or blocking training does not affect Search, AI Overviews or ChatGPT search inclusion.
   - Google-Extended does not control AI Overviews.
- [ ] Confirm the CDN/WAF (Vercel firewall) does not challenge verified bot IP ranges (Google, Bing, OpenAI, Perplexity JSON lists).
- [ ] www vs non-www: one host 301-redirects to the other. Same on http→https.
- [ ] Search Console: verify a Domain property *and* a URL-prefix property (the URL-prefix property is needed for Disavow and is useful for instant GBP verification). In Settings, confirm **Search generative AI** is *included*. Link GA4.
- [ ] Bing Webmaster Tools: verify (import from Search Console), submit the sitemap, and enable the AI Performance report.
- [ ] IndexNow: key file plus a submit-on-change helper for deploys and Valiro job sync (§8).
- [ ] Google Indexing API for job URLs: optional, needs a service account. Google recommends it for JobPosting.

**Metadata and content**

- [ ] Unique `<title>` (template `%s | Job Nexus HR`) and meta description per page. Article and job titles must be human-reviewed when AI-assisted.
- [ ] Remember the shallow merge: if a page sets `openGraph`, include the image and site name again.
- [ ] Service pages: one per real service. Industry and location pages exist only with real, unique substance (jobs, placements, local data). No template city or sector pages.
- [ ] Articles: named human author with a bio page (ProfilePage + Person), visible published and updated dates, an editorial and AI-assistance note, and cited sources.
- [ ] About page: legal name, CIN, registered office, founding date (2026), founders with real photos, and what the firm does and does not charge candidates. This supports trust and matches the Organization JSON-LD.

**Structured data**

- [ ] Home page: `WebSite` (`name`, `url`, `alternateName`) + `Organization`/`EmploymentAgency` with `@id`. ✅ Present; verify the fields.
- [ ] Organization: `legalName`, `logo` (≥112 px, crawlable), `sameAs` (LinkedIn, GBP map URL once live, Valiro profile, Clutch and so on), `telephone`, `email`, `address`, `foundingDate`, `taxID`/`vatID` (GSTIN) if the owner agrees.
- [ ] EmploymentAgency (LocalBusiness): `address` (required), `geo` with 5+ decimals *only if the address is public*, `openingHoursSpecification` matching GBP, and `areaServed`. **No `aggregateRating`/`review`.**
- [ ] BreadcrumbList on inner pages. ✅
- [ ] JobPosting only on single-job pages, never on hub or list pages. `ItemList` on hubs is fine but has no job rich result. Requirements:
   - `description` is complete HTML, different from the title.
   - `datePosted` is real.
   - `validThrough` is set when known.
   - `baseSalary` is the actual figure, and only when shown on the page.
   - `hiringOrganization` is the actual employer. Confirm that showing the client's name is allowed by the client.
   - Remove the markup when the role is filled.
   - Resolve the duplicate-markup question with valiro.in [V].
- [ ] FAQPage: no rich result since May 2026. Keep only visible, genuine Q&A. Remove it if the questions are boilerplate.
- [ ] Article/BlogPosting on articles; ProfilePage on individual staff and author pages.
- [ ] Validate with the Rich Results Test and the Schema Markup Validator after each structured-data change.

**Performance and UX**

- [ ] Core Web Vitals at the 75th percentile: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, on mobile at 375 px. Use `next/image` with sizes, `next/font`, and defer GTM/GA until consent. Measure with Vercel Speed Insights until CrUX data exists.
- [ ] No intrusive interstitials over job content; the cookie banner must not cover the main content on mobile.
- [ ] Do not use `nosnippet`, `noarchive` or `nocache` anywhere you want AI citations.

**AI-specific**

- [ ] Keep `/llms.txt` if wanted, but do no further work on it. It is not a ranking factor.
- [ ] Put key facts in plain text near the top of the relevant pages: services, Bengaluru areas served, fee model ("no fees from candidates"), compliance handled, and contact details. Use consistent entity naming: "Job Nexus HR".

### (b) Google Business Profile setup checklist for the owner

**First, answer the address question.** The registered address is #686, 22nd Cross, L R Nagar, Bengaluru 560047, which appears to be a ground-floor premises in a residential area.

| Situation | What Google's guidelines allow | Do this |
|---|---|---|
| **A.** The premises is a real office: staffed during the hours you list, with **permanent signage** showing "Job Nexus HR", and candidates or clients actually come there (registration, interviews, walk-ins). | A visible address is allowed. A residential *area* is not itself a problem; what matters is that the business really operates there and receives customers. | Create the profile **with the address shown**. Set the map pin precisely on the entrance. List the real hours. You can still add a service area. You gain the Whitespark #4 and #7 factors ("address in city", "address shown") and the profile can appear in map results near L R Nagar. |
| **B.** Work happens there but customers don't visit (you go to clients, interview by phone or video, or meet candidates at client sites or job fairs). There is no signage, or the premises is part of a home. | Guidelines: **"you should hide your business address."** A visible address for a place customers can't visit is a violation, and it is the most common cause of suspensions. | Create a **service-area business**: enter the address for verification, then choose **not** to show it. Add service areas (Bengaluru Urban, Bengaluru Rural, and nearby districts within about 2 hours' drive). Leave hours as real working hours, or omit them if you work by appointment. |
| **C.** You are thinking of a virtual office or mailbox to get a "commercial" address. | **Ineligible.** P.O. boxes, mailboxes and virtual offices are not allowed unless staffed during business hours. A co-working space needs signage, staff and customers received there. | Don't do it. If you later rent a real staffed office, move the profile to it (show the address) and keep the same profile. |

**Owner question to answer before creating the profile:** at #686, 22nd Cross, can a candidate walk in during the hours you'd list, see a Job Nexus HR sign, and be met by your staff? If the answer is yes, use A. Otherwise use B.

**Setup steps**

1. Sign in with a company-controlled Google account, not a personal one, and add a second owner.
2. Business name: **Job Nexus HR**, exactly as on the signage, website and invoices. Add "Pvt Ltd" only if it is consistently used on real-world branding. No keywords or location.
3. Primary category: **Employment agency**. Secondary categories, only those you actually do: Temp agency, Recruiter, Payroll service, Human resource consulting, Executive search firm. Confirm the exact names in the picker.
4. Address: choose option A (shown) or B (hidden plus service areas), as above.
5. Phone: one local number you control. Use the same number on the website, WhatsApp and directories. No call-centre or shared numbers.
6. Website: `https://www.jobnexushr.com/`. Optionally add UTM parameters (`?utm_source=google&utm_medium=organic&utm_campaign=gbp`) so GA4 separates GBP traffic.
7. Hours: real customer-facing hours, plus special hours for holidays.
8. Verification: complete the method Google offers, usually **video**. Record one continuous clip showing the street and building, the signage (option A), office equipment or work materials, and proof you control the premises (unlocking the door, the registration certificate). For option B, show the business documents and tools at the base. Have the GST certificate and Certificate of Incorporation ready.
9. Description (750 characters): what you do, who you serve (employers and job seekers), industries, areas served and the "no fees from candidates" promise. No URLs, phone numbers or keyword lists.
10. Services: add each real service with a short description (permanent recruitment, contract/temporary staffing, bulk hiring, payroll processing, statutory compliance).
11. Photos: logo, cover, and real team and workplace photos. Exterior and signage photos only for option A. No stock images.
12. Opening date: 2026.
13. Attributes: as offered, for example online appointments.
14. Posts: weekly hiring updates or job-drive announcements linking to job pages.
15. Reviews: set up a short review link and QR code. Ask **every** placed candidate and client neutrally after the engagement. **No incentives, no selecting only happy customers, no staff or family reviews.** Reply to every review within 48 hours without disclosing personal data.
16. Messaging and Q&A: enable only if someone will answer within 24 hours.
17. Link the profile to Search Console-verified site ownership, where offered, for instant verification of future changes.
18. After going live, copy the GBP Maps URL into the Organization `sameAs` on the site. Create **Bing Places**, which can import from GBP, and **Apple Business** location management. Apple Business replaced Apple Business Connect in Apr 2026; check that the feature is offered in India [V].
19. Monthly: review the Performance report (views, calls, website clicks, directions, search terms), check for unwanted public edits, and refresh photos and posts.

### (c) Citation and directory list, in priority order

Before creating any profile, check the link `rel` attribute on a live profile; it is marked "check" where unverified. Most Indian directory links are nofollow or JS-redirected [V]. The value here is NAP consistency, discovery and lead flow, not link equity.

| # | Source | Free / paid | Website link? | Relevance |
|---|---|---|---|---|
| 1 | **Google Business Profile** | Free | Yes (profile website field) | Essential: local pack, Maps, AI responses |
| 2 | **LinkedIn company page** (+ founders' profiles) | Free | Yes (nofollow) | Very high for B2B staffing; entity `sameAs`; job distribution |
| 3 | **Bing Places for Business** | Free; imports from GBP | Yes | High: Bing, Copilot, Windows search |
| 4 | **Apple Business** (Brand and Location Management) | Free | Yes | Medium. Apple Maps' share of review usage rose per BrightLocal (US). Confirm India availability [V] |
| 5 | **Valiro company profile** (own job portal) | Existing | Check | High: the real job source; make sure it links to the site |
| 6 | **Justdial** | Free listing; paid packages | Website field; rel check | High consumer reach in India; candidate discovery |
| 7 | **Sulekha** | Free listing; paid "Prime" leads | Check | Medium–high; service-lead marketplace |
| 8 | **IndiaMART** | Free listing; paid plans | Check | Medium. B2B buyers search for "manpower supply" and "payroll services" |
| 9 | **Clutch** (Bengaluru staffing category exists) | Free profile [V]; sponsorship paid | Yes (often followed for verified profiles [V]) | Medium–high for B2B credibility. Needs genuine client reviews collected by Clutch |
| 10 | **GoodFirms** (India staffing category exists) | Free basic [V]; paid placement | Check | Medium |
| 11 | **TradeIndia** | Free; paid plans | Check | Low–medium; B2B |
| 12 | **AmbitionBox / Glassdoor** employer profiles | Free claim | Limited | Medium for candidate trust (candidates research agencies); reviews must be organic |
| 13 | **Facebook page** (+ WhatsApp Business catalogue) | Free | Yes (nofollow) | Medium; candidate reach in Bengaluru |
| 14 | **Naukri / foundit / Indeed employer or consultant profiles** | Mostly paid for posting | Limited | High for recruiting operations, low for SEO |
| 15 | **Startup India (DPIIT) profile**, if recognised | Free | Profile may include a website [V] | Low SEO value, good trust signal |
| 16 | **Udyam registration** | Free (government) | No public listing or link | Not a citation. An MSME credential to cite on the About page |
| 17 | **Association member directories** (ISF, NHRD, BCIC, FKCCI, KASSIA, PIA) | Paid membership | Often yes [V] | High relevance and trust; covered in (d) |

Skip mass "free business listing sites India" lists with 100+ entries, and any paid "citation building" package that submits to them.

### (d) Link-acquisition plan: 20 specific, legitimate targets

Each one depends on a real relationship or real content. Paid sponsorship links must carry `rel="sponsored"` on the linking site, which you can request.

| # | Target | Tactic | What earns the link | Effort |
|---|---|---|---|---|
| 1 | **Indian Staffing Federation (ISF)** | Check membership eligibility. It may require scale or compliance commitments [V]. | Member listing; code-of-conduct credibility | Medium |
| 2 | **NHRD Network, Bengaluru chapter** | Founder's individual membership; volunteer or speak at chapter meets | Speaker or event pages; community | Medium |
| 3 | **Bangalore Chamber of Industry and Commerce (BCIC)** | Membership (fees not published [V]) | Member directory; events; panels on employment | Medium |
| 4 | **FKCCI** (Federation of Karnataka Chambers of Commerce and Industry) | Membership [V] | Member directory; MSME committees | Medium |
| 5 | **KASSIA** (Karnataka Small Scale Industries Association) | Associate or service-provider membership; workshops on PF/ESI/payroll compliance for MSMEs [V] | Event page and newsletter mention; reaches the client base | Medium |
| 6 | **Peenya Industries Association** | Same approach. Blue-collar and industrial staffing demand is concentrated there [V]. | Member/vendor directory; event page | Medium |
| 7 | **Existing clients** (for example the employers in the live Valiro listings) | Ask permission for a co-branded case study, and ask whether they list HR or staffing partners | Vendor/partner page or case-study link | Low–medium |
| 8 | **Bengaluru Government ITIs and polytechnics** placement cells | Register as a recruiter; run campus drives | Recruiter/placement page listing | Medium |
| 9 | **Bengaluru degree colleges** (Bangalore University and Bengaluru City University affiliates) placement cells | Recruiter registration; mock-interview or résumé workshops | Placement page, event write-ups | Medium |
| 10 | **Karnataka Skill Development / Udyoga Mela job fairs** | Participate as a recruiter in government-run job fairs [V] | Participant lists; local press coverage | Medium |
| 11 | **People Matters** | 700–1,500-word data-backed op-ed by the founder (e.g. "What 6 months of Bengaluru warehouse hiring data shows") | Author byline/bio (link type varies) | Medium |
| 12 | **HRKatha** | About 1,000-word non-promotional guest article on contract-staffing compliance | Byline | Medium |
| 13 | **SHRM India** | "From the Workplace" submission or idea proposal | Byline; authority | Medium–high |
| 14 | **ETHRWorld** | Pitch an exclusive data angle or offer expert quotes to the editorial desk (no contributor programme found) | Quote with mention, sometimes a link | Medium |
| 15 | **Original data report**: "Bengaluru Frontline Hiring Index" (quarterly, from own listings: roles, pay bands, localities, time-to-fill) hosted on the site | Publish with methodology; pitch to Bangalore Mirror, Deccan Herald, The Hindu (Bengaluru) and Citizen Matters | Press citations linking to the report | High effort, highest value |
| 16 | **Startup and business media**: YourStory (SMBStory), Inc42 | Pitch the founder story or data report only when there is genuine news | Editorial article | Medium |
| 17 | **HARO / Connectively / Featured.com** | Answer HR, hiring and payroll queries with specific expert answers 2–3 times a week | Quoted mentions on international sites | Low per pitch, low hit rate |
| 18 | **Source of Sources** (free) and **Qwoted** | Same, for business and finance journalists | Quoted mentions | Low |
| 19 | **Payroll and HR software partner directories** (e.g. the payroll or attendance software the firm actually uses) | Apply to a partner or implementation directory only if a genuine partnership exists [V] | Partner listing | Low–medium |
| 20 | **Clutch** (+ GoodFirms) | Build the profile and invite 3–5 real clients to do Clutch's verified review calls | Profile link; credibility; may be cited by AI answers on "best staffing firms in Bengaluru" | Medium |

Bonus target if a slot opens: a local community job fair the firm co-organises with a resident welfare association or NGO in L R Nagar or east Bengaluru, with a sponsorship link marked `rel="sponsored"`.

**Do not**

- Buy guest posts or "DA 50+ links".
- Swap links with other agencies.
- Put "Powered by Job Nexus HR" footer links on client sites.
- Mass-submit to directories.
- Publish templated city or sector pages to "capture" keywords.
- Post AI-written comments on forums or Reddit with links.
- Pay for or incentivise reviews.
- Use the disavow tool unless a manual action makes it necessary.
