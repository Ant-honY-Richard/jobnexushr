import { cache } from "react";
import { locationVariants } from "./job-filters";

/**
 * Live job openings from Job Nexus HR's own Valiro portal (https://valiro.in/companies/jobnexus/).
 *
 * How it works: the public company page lists every open role; each role page carries schema.org
 * JobPosting data. We read both (server-side, cached for 30 minutes), normalise them, merge
 * duplicate postings and drop expired ones. Applying always happens on Valiro.
 * Nothing here needs a database or an API key.
 */

export const VALIRO_COMPANY_URL = "https://valiro.in/companies/jobnexus/";
const VALIRO_ORIGIN = "https://valiro.in";
const REVALIDATE_SECONDS = 1800;
const UA = "JobNexusHR-website/1.0 (+https://www.jobnexushr.com)";

export type Job = {
  /** Valiro job id (the lowest id when duplicate postings were merged). */
  id: number;
  /** Our URL slug, e.g. "picker-job-btm-layout-bengaluru-elastic-run-533". */
  slug: string;
  /** Short display title, e.g. "Picker Job in BTM Layout, Bengaluru". */
  title: string;
  /** Title as written on Valiro. */
  sourceTitle: string;
  role: string;
  roleSlug: string;
  /** Employer the person works for (our client) — or Job Nexus HR for in-house roles. */
  company: string;
  /** Main city (for a work-from-home job open to several cities: the one with most openings). */
  city: string;
  citySlug: string;
  /** Every city the listing is open to (1 for on-site jobs; several for merged work-from-home postings). */
  cities: string[];
  citySlugs: string[];
  /** Openings per city label (sums to `openings`). */
  openingsByCity: Record<string, number>;
  /** Every Valiro id merged into this listing (old slugs with any of these ids 308 to `slug`). */
  mergedIds: number[];
  region: string | null;
  area: string | null;
  streetAddress: string | null;
  postalCode: string | null;
  remote: boolean;
  salaryMin: number | null;
  salaryMax: number | null;
  salaryUnit: "MONTH" | "YEAR" | "DAY" | "HOUR" | null;
  employmentType: string;
  datePosted: string;
  validThrough: string | null;
  openings: number;
  education: string | null;
  industry: string;
  /** Sanitised HTML description (p, br, ul, ol, li, strong, em only). */
  descriptionHtml: string;
  /** Plain-text summary, ~170 characters. */
  summary: string;
  /** The job on Valiro (canonical apply page). */
  valiroUrl: string;
  /** valiroUrl + UTM tags so applications from this site can be measured. */
  applyUrl: string;
};

type JsonLdJob = {
  "@type"?: string;
  title?: string;
  description?: string;
  datePosted?: string;
  validThrough?: string;
  employmentType?: string | string[];
  hiringOrganization?: { name?: string };
  identifier?: { value?: string | number };
  url?: string;
  jobLocation?: { address?: Record<string, string> } | { address?: Record<string, string> }[];
  jobLocationType?: string;
  baseSalary?: { currency?: string; value?: { minValue?: number; maxValue?: number; value?: number; unitText?: string } };
  educationRequirements?: { credentialCategory?: string } | string;
  occupationalCategory?: string;
  totalJobOpenings?: number;
};

/* ── helpers ─────────────────────────────────────────────────────────── */

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** "hsr layout" → "HSR Layout", "tbf4 – dasarahalli" → "TBF4 – Dasarahalli". */
function tidyPlace(s: string) {
  return s
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .map((w) => {
      if (/^[a-z]{2,4}$/i.test(w) && !/[aeiou]/i.test(w)) return w.toUpperCase(); // HSR, BTM
      if (/\d/.test(w)) return w.toUpperCase(); // TBF4
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(" ");
}

const decodeEntities = (s: string) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));

/** Allow-list sanitiser for the job description HTML: keeps basic formatting, drops everything else. */
export function sanitizeHtml(html: string) {
  const allowed = new Set(["p", "br", "ul", "ol", "li", "strong", "b", "em", "i"]);
  return html
    .replace(/<(script|style|iframe|object|embed)[\s\S]*?<\/\1>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<\/?([a-z0-9]+)(\s[^>]*)?>/gi, (m, tag: string) => {
      const t = tag.toLowerCase();
      if (!allowed.has(t)) return "";
      const closing = m.startsWith("</");
      if (t === "br") return "<br>";
      return closing ? `</${t}>` : `<${t}>`;
    })
    .trim();
}

const toText = (html: string) =>
  decodeEntities(html.replace(/<br\s*\/?>|<\/(p|li)>/gi, ". ").replace(/<[^>]+>/g, " "))
    .replace(/([:;,.!?])\s*\.(?=\s|$)/g, "$1")
    .replace(/(\s*\.){2,}/g, ".")
    .replace(/\s+/g, " ")
    .trim();

const INDUSTRY_BY_COMPANY: Record<string, string> = {
  "d-mart": "Retail",
  dmart: "Retail",
  "elastic run": "Logistics",
  elasticrun: "Logistics",
  pronto: "Home Services",
  "job nexus hr private limited": "HR & Recruitment",
};

const EMPLOYMENT_LABEL: Record<string, string> = {
  FULL_TIME: "Full time",
  PART_TIME: "Part time",
  CONTRACTOR: "Contract",
  TEMPORARY: "Temporary",
  INTERN: "Internship",
};

function withUtm(url: string, job: { id: number }) {
  const u = new URL(url);
  u.searchParams.set("utm_source", "jobnexushr.com");
  u.searchParams.set("utm_medium", "referral");
  u.searchParams.set("utm_campaign", "jobs");
  u.searchParams.set("utm_content", String(job.id));
  return u.toString();
}

/**
 * GET a Valiro page, cached with the job feed. Valiro rate-limits (HTTP 429) when many listing pages are read
 * at once; a refused listing used to drop out of that read silently, so the sitemap could list a job whose own
 * page then 404'd (Search Console "Not found (404)", 2026-11-26). Now 429 and 5xx are retried with backoff
 * (Retry-After honoured, capped), up to 4 attempts.
 */
async function fetchText(url: string) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, {
      headers: { "User-Agent": UA, Accept: "text/html" },
      next: { revalidate: REVALIDATE_SECONDS, tags: ["valiro-jobs"] },
      signal: AbortSignal.timeout(15000),
    });
    if (res.ok) return res.text();
    const retryable = res.status === 429 || res.status >= 500;
    if (!retryable || attempt >= 4) throw new Error(`Valiro ${res.status} for ${url}`);
    const after = Number(res.headers.get("retry-after"));
    const wait = Number.isFinite(after) && after > 0 ? Math.min(after * 1000, 8000) : 600 * 2 ** (attempt - 1);
    await new Promise((r) => setTimeout(r, wait + Math.random() * 300));
  }
}

function findJobPosting(html: string): JsonLdJob | null {
  const re = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  for (let m = re.exec(html); m; m = re.exec(html)) {
    try {
      const data = JSON.parse(m[1]) as JsonLdJob | JsonLdJob[];
      const list = Array.isArray(data) ? data : [data];
      const job = list.find((d) => d && d["@type"] === "JobPosting");
      if (job) return job;
    } catch {
      /* ignore malformed blocks */
    }
  }
  return null;
}

/**
 * Stand-alone cities (not suburbs or satellite towns) with the first 3 digits of their PIN codes.
 * Used to catch postings where the "street" field holds a different city: Valiro job 660 has
 * streetAddress "Madurai" but addressLocality "Chennai" and PIN 600053 (Chennai), which used to render
 * as "Madurai, Chennai" (two cities ~450 km apart). Satellite towns such as Bhiwandi or Navi Mumbai are
 * deliberately left out: "Bhiwandi, Mumbai" is how people describe those sites.
 */
const CITY_PIN: Record<string, string[]> = {
  bengaluru: ["560", "561", "562"],
  bangalore: ["560", "561", "562"],
  chennai: ["600", "601", "602", "603"],
  madurai: ["625"],
  coimbatore: ["641"],
  tiruchirappalli: ["620"],
  trichy: ["620"],
  salem: ["636"],
  mumbai: ["400", "401"],
  pune: ["411", "412"],
  hyderabad: ["500", "501", "502"],
  kolkata: ["700", "711"],
  delhi: ["110"],
  "new delhi": ["110"],
  ahmedabad: ["380", "382"],
  jaipur: ["302", "303"],
  lucknow: ["226", "227"],
  kochi: ["682", "683"],
  mysuru: ["570", "571"],
  mysore: ["570", "571"],
  mangaluru: ["575"],
  hubballi: ["580"],
  visakhapatnam: ["530", "531"],
  vijayawada: ["520", "521"],
};

/**
 * Resolves the city/area pair. If the area is itself a different stand-alone city, the PIN code decides
 * which one is real and the other is dropped (never shown as "Madurai, Chennai").
 */
export function resolvePlace(
  locality: string,
  area: string | null,
  postalCode: string | null
): { city: string; area: string | null; conflict: boolean } {
  const city = tidyPlace(locality || "India");
  if (!area) return { city, area: null, conflict: false };
  const a = area.toLowerCase().trim();
  if (a === city.toLowerCase()) return { city, area: null, conflict: false };
  const areaPins = CITY_PIN[a];
  if (!areaPins) return { city, area, conflict: false };
  const pin = postalCode?.replace(/\s/g, "").slice(0, 3) ?? "";
  // The PIN belongs to the "area" city, so that is the real city; otherwise trust addressLocality.
  if (pin && areaPins.includes(pin) && !(CITY_PIN[city.toLowerCase()] ?? []).includes(pin))
    return { city: tidyPlace(area), area: null, conflict: true };
  return { city, area: null, conflict: true };
}

function buildSlug(role: string, remote: boolean, multiCity: boolean, area: string | null, city: string, company: string, id: number) {
  const place = remote ? `work from home ${multiCity ? "" : city}` : `${area ?? ""} ${city}`;
  return slugify(`${role} job ${place} ${slugify(company)}`) + `-${id}`;
}

function buildTitle(role: string, remote: boolean, cities: string[], area: string | null) {
  if (remote) return cities.length > 1 ? `Work From Home ${role} Job` : `Work From Home ${role} Job (${cities[0]})`;
  return `${role} Job in ${area ? `${area}, ` : ""}${cities[0]}`;
}

/** One Valiro JobPosting → our listing. Exported for the self-check script (scripts/check-valiro.mjs). */
export function normalise(d: JsonLdJob, sourceUrl: string): Job | null {
  const id = Number(d.identifier?.value ?? sourceUrl.match(/-(\d+)$/)?.[1]);
  if (!Number.isFinite(id) || !d.title) return null;

  const loc = Array.isArray(d.jobLocation) ? d.jobLocation[0] : d.jobLocation;
  const addr = loc?.address ?? {};
  const remote = d.jobLocationType === "TELECOMMUTE";
  const sourceTitle = decodeEntities(d.title).replace(/\s*[—–]\s*/g, " – ").trim();
  const role = tidyPlace(d.occupationalCategory || sourceTitle.split(/ Job in | – | - /)[0]);
  const company = (d.hiringOrganization?.name || "Job Nexus HR").trim();
  let street = addr.streetAddress?.trim() || null;
  const postalCode = addr.postalCode?.trim() || null;

  // Area: short street values are area names ("BTM Layout"); otherwise use "(Bhiwandi)" from the title.
  let rawArea: string | null = null;
  if (!remote) {
    if (street && street.length <= 40 && !/interview/i.test(street)) rawArea = tidyPlace(street);
    else rawArea = sourceTitle.match(/\(([^)]+)\)/)?.[1]?.trim() ?? null;
  }
  const place = resolvePlace(addr.addressLocality || "India", rawArea, postalCode);
  const city = place.city;
  const area = place.area;
  // A street field that only held the conflicting city ("Madurai") is not a work address.
  if (place.conflict && street && street.toLowerCase() === (rawArea ?? "").toLowerCase()) street = null;

  const sal = d.baseSalary?.value;
  const salaryMin = sal?.minValue ?? sal?.value ?? null;
  const salaryMax = sal?.maxValue ?? sal?.value ?? null;
  const unit = (sal?.unitText?.toUpperCase() ?? null) as Job["salaryUnit"];
  const empRaw = Array.isArray(d.employmentType) ? d.employmentType[0] : d.employmentType;
  const education =
    typeof d.educationRequirements === "string" ? d.educationRequirements : d.educationRequirements?.credentialCategory ?? null;

  const descriptionHtml = sanitizeHtml(d.description ?? "");
  const text = toText(descriptionHtml);
  const summary = text.length > 170 ? `${text.slice(0, 167).replace(/\s+\S*$/, "")}…` : text;

  const companyKey = company.toLowerCase();
  const companyName = companyKey === "job nexus hr private limited" ? "Job Nexus HR" : company;
  const title = buildTitle(role, remote, [city], area);
  const slug = buildSlug(role, remote, false, area, city, companyName, id);
  const openings = Math.max(1, Number(d.totalJobOpenings) || 1);
  const valiroUrl = d.url?.startsWith(VALIRO_ORIGIN) ? d.url : sourceUrl;

  return {
    id,
    slug,
    title,
    sourceTitle,
    role,
    roleSlug: slugify(role),
    company: companyName,
    city,
    citySlug: slugify(city),
    cities: [city],
    citySlugs: [slugify(city)],
    openingsByCity: { [city]: openings },
    mergedIds: [id],
    region: addr.addressRegion?.trim() || null,
    area,
    streetAddress: street && !/interview/i.test(street) ? street : null,
    postalCode,
    remote,
    salaryMin: salaryMin && salaryMin > 0 ? salaryMin : null,
    salaryMax: salaryMax && salaryMax > 0 ? salaryMax : null,
    salaryUnit: salaryMin ? unit ?? "MONTH" : null,
    employmentType: EMPLOYMENT_LABEL[empRaw ?? ""] ?? "Full time",
    datePosted: d.datePosted ?? new Date().toISOString().slice(0, 10),
    validThrough: d.validThrough ?? null,
    openings,
    education: education ? education.replace(/^high school$/i, "10th pass or above") : null,
    industry: INDUSTRY_BY_COMPANY[companyKey] ?? "Staffing",
    descriptionHtml,
    summary,
    valiroUrl,
    applyUrl: withUtm(valiroUrl, { id }),
  };
}

/**
 * Merge duplicate postings into one listing:
 * - on-site: same role, company, city, area and pay;
 * - work from home: same role, company and pay, whatever the city (one remote job advertised once per
 *   city is still one job). Openings are summed and the cities are listed in the description.
 * Exported for the self-check script.
 */
export function mergeJobs(live: Job[]): Job[] {
  const merged = new Map<string, Job>();
  for (const j of live.toSorted((a, b) => a.id - b.id)) {
    const key = (
      j.remote
        ? [j.role, j.company, "remote", j.salaryMin, j.salaryMax, j.salaryUnit]
        : [j.role, j.company, j.city, j.area, j.salaryMin, j.salaryMax, j.salaryUnit]
    )
      .join("|")
      .toLowerCase();
    const prev = merged.get(key);
    if (!prev) {
      merged.set(key, { ...j, openingsByCity: { ...j.openingsByCity }, mergedIds: [...j.mergedIds] });
      continue;
    }
    prev.openings += j.openings;
    prev.mergedIds.push(...j.mergedIds);
    for (const [c, n] of Object.entries(j.openingsByCity)) prev.openingsByCity[c] = (prev.openingsByCity[c] ?? 0) + n;
    if (j.datePosted > prev.datePosted) prev.datePosted = j.datePosted;
    if (j.validThrough && prev.validThrough && j.validThrough > prev.validThrough) prev.validThrough = j.validThrough;
  }

  const out = [...merged.values()].map((j) => {
    const cities = Object.entries(j.openingsByCity)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([c]) => c);
    if (cities.length <= 1) return j;
    // Remote job open to several cities: one page, city-neutral title/slug, cities listed in the text.
    const cityLine = `<p><strong>Open to candidates in:</strong> ${listText(cities)} (work from home).</p>`;
    const body = j.descriptionHtml.replace(/<p>([\s\S]*?)<\/p>/g, (m, inner: string) =>
      squash(toText(inner)) === squash(j.sourceTitle) ? "" : m
    );
    const descriptionHtml = cityLine + body;
    const text = toText(descriptionHtml);
    return {
      ...j,
      city: cities[0],
      citySlug: slugify(cities[0]),
      cities,
      citySlugs: cities.map(slugify),
      region: null,
      area: null,
      streetAddress: null,
      postalCode: null,
      title: buildTitle(j.role, j.remote, cities, null),
      slug: buildSlug(j.role, j.remote, true, null, cities[0], j.company, j.id),
      descriptionHtml,
      summary: text.length > 170 ? `${text.slice(0, 167).replace(/\s+\S*$/, "")}…` : text,
    };
  });
  return out.sort((a, b) => b.datePosted.localeCompare(a.datePosted) || b.id - a.id);
}

/** "A", "A and B", "A, B and C". */
export const listText = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

async function mapLimit<T, R>(items: T[], limit: number, fn: (t: T) => Promise<R>) {
  const out: R[] = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i]);
      }
    })
  );
  return out;
}

/** Listing slugs on the company page ("job-listings-…-<valiro id>"), each once. */
const listingSlugs = (companyHtml: string) => [...new Set(companyHtml.match(/job-listings-[a-z0-9-]+/g) ?? [])];

const isLive = (j: Job) => !j.validThrough || j.validThrough.slice(0, 10) >= new Date().toISOString().slice(0, 10);

/** One listing page → Job (null when the page has no JobPosting data). Throws if Valiro can't be read. */
async function readListing(listingSlug: string) {
  const url = `${VALIRO_ORIGIN}/${listingSlug}`;
  const d = findJobPosting(await fetchText(url));
  return d ? normalise(d, url) : null;
}

/** All current openings, newest first. Never throws — returns [] if Valiro can't be reached. */
export const getJobs = cache(async (): Promise<Job[]> => {
  try {
    const companyHtml = await fetchText(VALIRO_COMPANY_URL);
    const slugs = listingSlugs(companyHtml);
    // 3 at a time (was 6): Valiro rate-limits bursts; fetchText retries what it refuses.
    const rows = await mapLimit(slugs, 3, async (s) => {
      try {
        return await readListing(s);
      } catch (err) {
        console.warn("[valiro] skipped", `${VALIRO_ORIGIN}/${s}`, err);
        return null;
      }
    });
    return mergeJobs(rows.filter((j): j is Job => !!j && isLive(j)));
  } catch (err) {
    console.error("[valiro] could not load jobs", err);
    return [];
  }
});

/** The listing for a slug, or, for an old or merged slug, the listing that now holds that Valiro id. */
export async function getJobBySlug(slug: string) {
  const id = Number(slug.match(/-(\d+)$/)?.[1]);
  const jobs = await getJobs();
  const hit = jobs.find((j) => j.slug === slug) ?? jobs.find((j) => j.mergedIds.includes(id));
  if (hit || !id) return hit ?? null;
  // Not in the full read. Before answering 404, check this one listing on Valiro: if the full read lost it to
  // a refused request, the job is still open and must not 404. Only a listing gone from Valiro (or expired)
  // is treated as closed.
  try {
    const listing = listingSlugs(await fetchText(VALIRO_COMPANY_URL)).find((s) => s.endsWith(`-${id}`));
    if (!listing) return null;
    const job = await readListing(listing);
    return job && isLive(job) ? job : null;
  } catch (err) {
    console.warn("[valiro] single-listing check failed", slug, err);
    return null;
  }
}

/* ── landing pages (hubs) ──────────────────────────────────────────────
 * A hub exists only with real listings behind it (doorway-page guard):
 * - city hub: >= 1 on-site listing in the city (work-from-home jobs open to that city are shown too,
 *   but can't create a city page on their own);
 * - role hub: >= 1 listing;
 * - role + city hub: >= MIN_ROLE_CITY_LISTINGS listings; otherwise it 404s and is left out of the
 *   sitemap and of every link list.
 */
export const MIN_ROLE_CITY_LISTINGS = 2;

export type Hub = { path: string; slug: string; label: string; jobs: Job[]; openings: number; latest: string };
export type RoleCityHub = Hub & { role: string; roleSlug: string; city: string; citySlug: string };

/** Openings a listing contributes to one city. */
export const openingsIn = (j: Job, city: string) => (j.cities.length > 1 ? j.openingsByCity[city] ?? 0 : j.openings);

const latestOf = (jobs: Job[]) => jobs.reduce((d, j) => (j.datePosted > d ? j.datePosted : d), "2026-01-01");

export function cityHubs(jobs: Job[]): Hub[] {
  const m = new Map<string, Hub>();
  for (const j of jobs)
    j.cities.forEach((city, i) => {
      const slug = j.citySlugs[i];
      const h = m.get(slug) ?? { path: `/jobs/in/${slug}`, slug, label: city, jobs: [], openings: 0, latest: "" };
      h.jobs.push(j);
      h.openings += openingsIn(j, city);
      m.set(slug, h);
    });
  return [...m.values()]
    .filter((h) => h.jobs.some((j) => !j.remote))
    .map((h) => ({ ...h, latest: latestOf(h.jobs) }))
    .sort((a, b) => b.openings - a.openings);
}

export function roleHubs(jobs: Job[]): Hub[] {
  const m = new Map<string, Hub>();
  for (const j of jobs) {
    const h = m.get(j.roleSlug) ?? { path: `/jobs/role/${j.roleSlug}`, slug: j.roleSlug, label: j.role, jobs: [], openings: 0, latest: "" };
    h.jobs.push(j);
    h.openings += j.openings;
    m.set(j.roleSlug, h);
  }
  return [...m.values()].map((h) => ({ ...h, latest: latestOf(h.jobs) })).sort((a, b) => b.openings - a.openings);
}

/** Role + city hubs with at least MIN_ROLE_CITY_LISTINGS listings. */
export function roleCityHubs(jobs: Job[]): RoleCityHub[] {
  const out: RoleCityHub[] = [];
  for (const r of roleHubs(jobs))
    for (const c of cityHubs(r.jobs))
      if (c.jobs.length >= MIN_ROLE_CITY_LISTINGS)
        out.push({ ...c, path: `/jobs/role/${r.slug}/${c.slug}`, role: r.label, roleSlug: r.slug, city: c.label, citySlug: c.slug });
  return out.sort((a, b) => b.openings - a.openings);
}

/** Every hub path that currently exists (sitemap, IndexNow). */
export const hubPaths = (jobs: Job[]) => [...cityHubs(jobs), ...roleHubs(jobs), ...roleCityHubs(jobs)];

/* ── search & grouping (used by /jobs and the landing pages) ───────────── */

export type JobFilters = { q?: string; location?: string; role?: string; company?: string };

/** Everyday words people search with, per role (so "warehouse" finds Pickers, "cleaning" finds Housekeeping). */
const ROLE_KEYWORDS: [RegExp, string][] = [
  [/picker|packer/i, "warehouse picking packing packer logistics godown fresher"],
  [/loader/i, "warehouse loading unloading helper labour godown"],
  [/station associate|process associate/i, "warehouse sorting hub operations logistics"],
  [/van associate/i, "delivery van helper logistics"],
  [/delivery|rider/i, "delivery boy driver bike rider courier two wheeler logistics"],
  [/housekeeping/i, "cleaning cleaner housekeeper maid facility home services"],
  [/hr recruiter/i, "hr recruitment recruiter telecaller calling work from home wfh remote"],
  [/supervisor|team leader/i, "supervisor team lead incharge warehouse"],
];

/** Lower-case and drop spaces/punctuation: "D-Mart" ≈ "dmart", "Elastic Run" ≈ "elasticrun". */
const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

function searchText(j: Job) {
  const extra = ROLE_KEYWORDS.filter(([re]) => re.test(j.role)).map(([, words]) => words);
  return [j.title, j.role, j.company, j.sourceTitle, j.industry, j.education ?? "", j.remote ? "work from home wfh remote" : "", ...extra]
    .join(" ")
    .toLowerCase();
}

export function filterJobs(jobs: Job[], f: JobFilters) {
  const esc = (v: string) => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // Short terms ("hr", "10th") must start a word; longer ones may match anywhere, ignoring spaces/hyphens.
  const has = (field: string | null, v: string) => {
    if (!field) return false;
    const t = v.toLowerCase();
    if (t.length <= 3) return new RegExp(`(^|[^a-z0-9])${esc(t)}`, "i").test(field);
    return field.toLowerCase().includes(t) || squash(field).includes(squash(t));
  };
  const q = f.q?.trim() ?? "";
  const loc = f.location?.trim() ?? "";
  // Every word of the search must match somewhere ("picker mumbai", "dmart supervisor").
  const words = q.split(/\s+/).filter(Boolean);
  return jobs.filter((j) => {
    if (q) {
      const text = searchText(j);
      const all = `${text} ${j.city} ${j.area ?? ""}`;
      if (!has(text, q) && !words.every((w) => has(all, w))) return false;
    }
    if (loc) {
      const remoteSearch = /remote|home|wfh/i.test(loc);
      const placeHit = locationVariants(loc).some((l) => [j.city, j.area, j.region, j.streetAddress, ...j.cities].some((x) => has(x, l)));
      if (!(placeHit || (remoteSearch && j.remote))) return false;
    }
    if (f.role && j.roleSlug !== slugify(f.role) && j.role !== f.role) return false;
    if (f.company && j.company !== f.company) return false;
    return true;
  });
}

export const totalOpenings = (jobs: Job[]) => jobs.reduce((n, j) => n + j.openings, 0);

/** Unique values with counts, most openings first. */
export function facet(jobs: Job[], key: (j: Job) => string) {
  const m = new Map<string, { label: string; jobs: number; openings: number }>();
  for (const j of jobs) {
    const k = key(j);
    const e = m.get(k) ?? { label: k, jobs: 0, openings: 0 };
    e.jobs += 1;
    e.openings += j.openings;
    m.set(k, e);
  }
  return [...m.values()].sort((a, b) => b.openings - a.openings);
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const UNIT: Record<string, string> = { MONTH: "month", YEAR: "year", DAY: "day", HOUR: "hour" };

/** "₹21,000 – ₹22,350 / month" or null. */
export function salaryText(j: Pick<Job, "salaryMin" | "salaryMax" | "salaryUnit">) {
  if (!j.salaryMin) return null;
  const unit = UNIT[j.salaryUnit ?? "MONTH"] ?? "month";
  return j.salaryMax && j.salaryMax !== j.salaryMin
    ? `${inr(j.salaryMin)} – ${inr(j.salaryMax)} / ${unit}`
    : `${inr(j.salaryMin)} / ${unit}`;
}

/** "Today", "1 day ago", "5 days ago". */
export function postedAgo(date: string) {
  const days = Math.floor((Date.now() - new Date(`${date}T00:00:00+05:30`).getTime()) / 86400000);
  if (days <= 0) return "Posted today";
  if (days === 1) return "Posted 1 day ago";
  if (days < 30) return `Posted ${days} days ago`;
  return `Posted ${new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}`;
}

export const placeLabel = (j: Pick<Job, "remote" | "area" | "city" | "cities">) =>
  j.remote
    ? `Work from home · ${j.cities.length > 2 ? `${j.cities.length} cities` : j.cities.join(", ")}`
    : j.area
      ? `${j.area}, ${j.city}`
      : j.city;
