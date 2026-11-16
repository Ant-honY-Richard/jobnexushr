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
  city: string;
  citySlug: string;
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

async function fetchText(url: string) {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "text/html" },
    next: { revalidate: REVALIDATE_SECONDS, tags: ["valiro-jobs"] },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Valiro ${res.status} for ${url}`);
  return res.text();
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

function normalise(d: JsonLdJob, sourceUrl: string): Job | null {
  const id = Number(d.identifier?.value ?? sourceUrl.match(/-(\d+)$/)?.[1]);
  if (!Number.isFinite(id) || !d.title) return null;

  const loc = Array.isArray(d.jobLocation) ? d.jobLocation[0] : d.jobLocation;
  const addr = loc?.address ?? {};
  const remote = d.jobLocationType === "TELECOMMUTE";
  const city = tidyPlace(addr.addressLocality || "India");
  const sourceTitle = decodeEntities(d.title).replace(/\s*[—–]\s*/g, " – ").trim();
  const role = tidyPlace(d.occupationalCategory || sourceTitle.split(/ Job in | – | - /)[0]);
  const company = (d.hiringOrganization?.name || "Job Nexus HR").trim();
  const street = addr.streetAddress?.trim() || null;

  // Area: short street values are area names ("BTM Layout"); otherwise use "(Bhiwandi)" from the title.
  let area: string | null = null;
  if (!remote) {
    if (street && street.length <= 40 && !/interview/i.test(street)) area = tidyPlace(street);
    else area = sourceTitle.match(/\(([^)]+)\)/)?.[1]?.trim() ?? null;
    if (area && area.toLowerCase() === city.toLowerCase()) area = null;
  }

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

  const title = remote ? `Work From Home ${role} Job (${city})` : `${role} Job in ${area ? `${area}, ` : ""}${city}`;
  const companyKey = company.toLowerCase();
  const companyShort = companyKey === "job nexus hr private limited" ? "job-nexus-hr" : slugify(company);
  const slug = slugify(`${role} job ${remote ? "work from home" : area ?? ""} ${city} ${companyShort}`) + `-${id}`;
  const valiroUrl = d.url?.startsWith(VALIRO_ORIGIN) ? d.url : sourceUrl;

  return {
    id,
    slug,
    title,
    sourceTitle,
    role,
    roleSlug: slugify(role),
    company: companyKey === "job nexus hr private limited" ? "Job Nexus HR" : company,
    city,
    citySlug: slugify(city),
    region: addr.addressRegion?.trim() || null,
    area,
    streetAddress: street && !/interview/i.test(street) ? street : null,
    postalCode: addr.postalCode?.trim() || null,
    remote,
    salaryMin: salaryMin && salaryMin > 0 ? salaryMin : null,
    salaryMax: salaryMax && salaryMax > 0 ? salaryMax : null,
    salaryUnit: salaryMin ? unit ?? "MONTH" : null,
    employmentType: EMPLOYMENT_LABEL[empRaw ?? ""] ?? "Full time",
    datePosted: d.datePosted ?? new Date().toISOString().slice(0, 10),
    validThrough: d.validThrough ?? null,
    openings: Math.max(1, Number(d.totalJobOpenings) || 1),
    education: education ? education.replace(/^high school$/i, "10th pass or above") : null,
    industry: INDUSTRY_BY_COMPANY[companyKey] ?? "Staffing",
    descriptionHtml,
    summary,
    valiroUrl,
    applyUrl: withUtm(valiroUrl, { id }),
  };
}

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

/** All current openings, newest first. Never throws — returns [] if Valiro can't be reached. */
export const getJobs = cache(async (): Promise<Job[]> => {
  try {
    const companyHtml = await fetchText(VALIRO_COMPANY_URL);
    const slugs = [...new Set(companyHtml.match(/job-listings-[a-z0-9-]+/g) ?? [])];
    const rows = await mapLimit(slugs, 6, async (s) => {
      const url = `${VALIRO_ORIGIN}/${s}`;
      try {
        const d = findJobPosting(await fetchText(url));
        return d ? normalise(d, url) : null;
      } catch (err) {
        console.warn("[valiro] skipped", url, err);
        return null;
      }
    });

    const today = new Date().toISOString().slice(0, 10);
    const live = rows.filter((j): j is Job => !!j && (!j.validThrough || j.validThrough.slice(0, 10) >= today));

    // Merge duplicate postings (same role, company, place and pay) into one listing.
    const merged = new Map<string, Job>();
    for (const j of live.sort((a, b) => a.id - b.id)) {
      const key = [j.role, j.company, j.city, j.area, j.remote, j.salaryMin, j.salaryMax].join("|").toLowerCase();
      const prev = merged.get(key);
      if (prev) {
        prev.openings += j.openings;
        if (j.datePosted > prev.datePosted) prev.datePosted = j.datePosted;
      } else merged.set(key, { ...j });
    }
    return [...merged.values()].sort((a, b) => b.datePosted.localeCompare(a.datePosted) || b.id - a.id);
  } catch (err) {
    console.error("[valiro] could not load jobs", err);
    return [];
  }
});

export async function getJobBySlug(slug: string) {
  const id = Number(slug.match(/-(\d+)$/)?.[1]);
  const jobs = await getJobs();
  return jobs.find((j) => j.slug === slug) ?? jobs.find((j) => j.id === id) ?? null;
}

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
      const placeHit = locationVariants(loc).some((l) => [j.city, j.area, j.region, j.streetAddress].some((x) => has(x, l)));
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

export const placeLabel = (j: Pick<Job, "remote" | "area" | "city">) =>
  j.remote ? `Work from home · ${j.city}` : j.area ? `${j.area}, ${j.city}` : j.city;
