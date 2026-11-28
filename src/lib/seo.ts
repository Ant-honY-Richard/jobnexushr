import type { Metadata } from "next";
import { CONTACT, LEGAL, SITE_URL, SOCIAL } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import type { Job } from "@/lib/valiro";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SITE_NAME = "Job Nexus HR";
export const DEFAULT_OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: "Job Nexus HR — Better Talent. Brighter Futures." };

/** Absolute URL for a site path ("/" → the site root, the same URL as the home canonical). */
export const absoluteUrl = (path: string) =>
  /^https?:/.test(path) ? path : path === "/" || path === "" ? SITE_URL : `${SITE_URL}${path}`;

type OgImage = { url: string; width?: number; height?: number; alt?: string };

/**
 * Complete metadata for one page. Next.js replaces (does not merge) `openGraph` / `twitter` objects,
 * so every page should go through this to get its own og:title / og:url and the share image.
 *
 *   export const metadata = pageMeta({
 *     title: "Payroll Outsourcing Services in India | Job Nexus HR",   // ≤ 60 chars, used as-is
 *     description: "…120–155 characters…",
 *     path: "/payroll",
 *   });
 *
 * - `title` is used as-is (the root layout template is "%s"); add "| Job Nexus HR" yourself when it fits.
 * - `image` defaults to /og.png (1200×630); pass a site path or absolute URL plus size/alt.
 * - `noindex` → `robots: noindex, follow` and no canonical (filtered/utility pages).
 * - `type: "article"` for articles (pair with articleSchema()).
 */
export function pageMeta({
  title,
  description,
  path,
  image,
  noindex = false,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: OgImage | string;
  noindex?: boolean;
  type?: "website" | "article";
}): Metadata {
  const img: OgImage = typeof image === "string" ? { url: image, alt: title } : (image ?? DEFAULT_OG_IMAGE);
  const imgUrl = absoluteUrl(img.url);
  return {
    title,
    description,
    // noindex pages get no canonical at all (null also clears the layout's home canonical).
    // Indexable pages: canonical + en-IN hreflang (one English site for India; x-default is the same URL).
    ...(noindex
      ? { robots: { index: false, follow: true }, alternates: { canonical: null } }
      : { alternates: { canonical: path, languages: { "en-IN": path, "x-default": path } } }),
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      locale: "en_IN",
      type,
      images: [{ url: imgUrl, ...(img.width ? { width: img.width } : {}), ...(img.height ? { height: img.height } : {}), alt: img.alt ?? title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [imgUrl] },
  };
}

/** Metadata for 404s (unknown URLs, expired jobs, thin hubs): Next.js adds the single noindex; no canonical, no OG. */
export const NOT_FOUND_META: Metadata = {
  title: "Page not found | Job Nexus HR",
  description: null,
  alternates: { canonical: null },
  robots: null,
  openGraph: null,
  twitter: null,
};

/** First option that fits `max` characters (titles: ≤ 60 so Google doesn't truncate them). */
export function fitTitle(options: string[], max = 60) {
  return options.find((o) => o.length <= max) ?? options[options.length - 1];
}

/**
 * Meta description from sentences in priority order: each is added only while the total stays ≤ max
 * (aim for 120–155). The first sentence is shortened at a word boundary if it alone is too long.
 */
export function fitDescription(parts: (string | false | null | undefined)[], max = 155) {
  let out = "";
  for (const p of parts) {
    if (!p) continue;
    const next = out ? `${out} ${p}` : p;
    if (next.length <= max) out = next;
    else if (!out) out = `${p.slice(0, max - 1).replace(/[\s,;:–-]+\S*$/, "")}…`;
  }
  return out;
}

/** Company-level structured data: who we are, what we do, where, and how to reach us. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "EmploymentAgency"],
    "@id": ORG_ID,
    name: "Job Nexus HR",
    legalName: "Job Nexus HR Private Limited",
    alternateName: ["JobNexusHR", "Job Nexus HR Pvt Ltd"],
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/og.png`,
    slogan: "Better Talent. Brighter Futures.",
    description:
      "Job Nexus HR is a recruitment and staffing company serving employers across India from its head office in Bengaluru, offering contract staffing, bulk hiring, permanent recruitment, managed payroll, PF/ESI statutory compliance and workforce management, with one account manager per client.",
    foundingDate: "2026",
    email: CONTACT.email,
    telephone: CONTACT.tel,
    // Registered office (same line as the legal pages and footer: one NAP everywhere).
    address: {
      "@type": "PostalAddress",
      streetAddress: "#686, Ground Floor, 22nd Cross, L R Nagar, Viveknagar",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560047",
      addressCountry: "IN",
    },
    areaServed: { "@type": "Country", name: "India" },
    ...(LEGAL.cin ? { identifier: { "@type": "PropertyValue", propertyID: "CIN", value: LEGAL.cin } } : {}),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: CONTACT.tel,
        email: CONTACT.email,
        areaServed: "IN",
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: CONTACT.tel,
        email: CONTACT.email,
        areaServed: "IN",
        availableLanguage: ["English"],
      },
    ],
    // Official profiles only (the Valiro company page is where every job is posted and applied for).
    sameAs: [SOCIAL.linkedin, SOCIAL.instagram, SOCIAL.valiro],
    knowsAbout: [
      "Recruitment",
      "Staffing",
      "Volume hiring",
      "Contract staffing",
      "Payroll outsourcing",
      "PF and ESI compliance",
      "Workforce management",
      "Blue-collar hiring",
      "Warehouse and logistics staffing",
      "E-commerce and quick-commerce staffing",
      "Retail staffing",
      "Third-party payroll",
      "Temporary and seasonal staffing",
      "Contract labour compliance in India",
      "Pan-India recruitment",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Recruitment and staffing services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.body, url: `${SITE_URL}${s.href}` },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "Job Nexus HR",
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "India" },
  };
}

/** Breadcrumb trail. "Home" (or path "/") always points at the site root, the same URL as the home canonical. */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.name.toLowerCase() === "home" ? SITE_URL : absoluteUrl(it.path),
    })),
  };
}

/**
 * FAQPage for genuine, visible Q&A only. Google no longer shows FAQ rich results (2026), but answer
 * engines still read it. Don't use it for boilerplate repeated across many pages.
 */
export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.answer } })),
  };
}

export type ArticleAuthor =
  | { type: "Person"; name: string; url?: string; jobTitle?: string; sameAs?: string[] }
  | { type: "Organization" };

/**
 * Article / BlogPosting. `author` defaults to the company; prefer a named person with a bio page:
 * { type: "Person", name: "…", url: "/about/…", jobTitle: "…" }. Dates are ISO 8601 ("2026-11-17").
 */
export function articleSchema({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  author = { type: "Organization" },
  image = DEFAULT_OG_IMAGE.url,
  type = "Article",
}: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  author?: ArticleAuthor;
  image?: string;
  type?: "Article" | "BlogPosting" | "NewsArticle";
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#article`,
    headline: headline.slice(0, 110),
    description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished,
    dateModified: dateModified ?? datePublished,
    image: [absoluteUrl(image)],
    inLanguage: "en-IN",
    author:
      author.type === "Person"
        ? {
            "@type": "Person",
            name: author.name,
            ...(author.url ? { url: absoluteUrl(author.url) } : {}),
            ...(author.jobTitle ? { jobTitle: author.jobTitle } : {}),
            ...(author.sameAs?.length ? { sameAs: author.sameAs } : {}),
            worksFor: { "@id": ORG_ID },
          }
        : { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
    },
  };
}

/** WebPage (or AboutPage / ContactPage / CollectionPage) linked into the site + organisation graph. */
export function webPageSchema({
  name,
  description,
  path,
  type = "WebPage",
  dateModified,
}: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  dateModified?: string;
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    ...(dateModified ? { dateModified } : {}),
  };
}

const EMPLOYMENT_TYPE: Record<string, string> = {
  "full time": "FULL_TIME",
  "part time": "PART_TIME",
  contract: "CONTRACTOR",
  temporary: "TEMPORARY",
  internship: "INTERN",
};

/**
 * Google-for-Jobs data for one opening (from Valiro). Applying happens on Valiro, so directApply is false.
 * Only real, current openings get this — expired ones 404 and leave the sitemap.
 */
/** Maps a posting's education text to a Google JobPosting credentialCategory, or null when unclear. */
function credentialCategory(education: string | null) {
  if (!education) return null;
  const e = education.toLowerCase();
  if (/post ?grad|master|mba|m\.?tech|m\.?com|\bpg\b/.test(e)) return "postgraduate degree";
  if (/graduate|degree|bachelor|b\.?tech|b\.?com|b\.?sc|\bbe\b|\bba\b/.test(e)) return "bachelor degree";
  if (/diploma|iti|associate/.test(e)) return "associate degree";
  if (/certif/.test(e)) return "professional certificate";
  if (/10th|12th|sslc|puc|high school|secondary|matric/.test(e)) return "high school";
  return null;
}

export function jobPostingSchema(job: Job) {
  const url = `${SITE_URL}/jobs/${job.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    "@id": `${url}#jobposting`,
    title: job.remote ? `Work From Home ${job.role}` : job.role,
    description: job.descriptionHtml || `<p>${job.summary}</p>`,
    datePosted: job.datePosted,
    ...(job.validThrough ? { validThrough: job.validThrough } : {}),
    employmentType: EMPLOYMENT_TYPE[job.employmentType.toLowerCase()] ?? "FULL_TIME",
    industry: job.industry,
    occupationalCategory: job.role,
    totalJobOpenings: job.openings,
    identifier: { "@type": "PropertyValue", name: "Job Nexus HR", value: String(job.id) },
    url,
    directApply: false,
    hiringOrganization:
      job.company === "Job Nexus HR"
        ? { "@type": "Organization", "@id": ORG_ID, name: "Job Nexus HR", sameAs: SITE_URL, logo: `${SITE_URL}/logo.png` }
        : { "@type": "Organization", name: job.company },
    // 100% remote: Google requires applicantLocationRequirements and then jobLocation is optional — left out
    // so a work-from-home job open to several cities isn't pinned to one of them.
    ...(job.remote
      ? {
          jobLocationType: "TELECOMMUTE",
          applicantLocationRequirements: { "@type": "Country", name: "India" },
        }
      : {
          jobLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              ...(job.streetAddress ? { streetAddress: job.streetAddress } : job.area ? { streetAddress: job.area } : {}),
              addressLocality: job.city,
              ...(job.region ? { addressRegion: job.region } : {}),
              ...(job.postalCode ? { postalCode: job.postalCode } : {}),
              addressCountry: "IN",
            },
          },
        }),
    ...(job.salaryMin
      ? {
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: "INR",
            value: {
              "@type": "QuantitativeValue",
              ...(job.salaryMax && job.salaryMax !== job.salaryMin
                ? { minValue: job.salaryMin, maxValue: job.salaryMax }
                : { value: job.salaryMin }),
              unitText: job.salaryUnit ?? "MONTH",
            },
          },
        }
      : {}),
    // Only Google's accepted categories, mapped from what the posting actually asks for (never guessed).
    ...(credentialCategory(job.education)
      ? { educationRequirements: { "@type": "EducationalOccupationalCredential", credentialCategory: credentialCategory(job.education) } }
      : {}),
  };
}

/** A list of job pages (used on /jobs and the landing pages). */
export function jobListSchema(name: string, jobs: Job[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: jobs.length,
    itemListElement: jobs.slice(0, 100).map((j, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/jobs/${j.slug}`,
      name: `${j.title} – ${j.company}`,
    })),
  };
}
