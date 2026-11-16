import { CONTACT, SITE_URL, SOCIAL } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import type { Job } from "@/lib/valiro";

const ORG_ID = `${SITE_URL}/#organization`;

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
      "Job Nexus HR is a Bengaluru-based recruitment and staffing company offering permanent recruitment, volume staffing, managed payroll, PF/ESI statutory compliance, background verification and workforce management across India, with one account manager per client.",
    foundingDate: "2026",
    email: CONTACT.email,
    telephone: CONTACT.tel,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Bengaluru" },
      { "@type": "State", name: "Karnataka" },
      { "@type": "Country", name: "India" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: CONTACT.tel,
        email: CONTACT.email,
        areaServed: "IN",
        availableLanguage: ["English"],
      },
    ],
    sameAs: [SOCIAL.linkedin, SOCIAL.instagram],
    knowsAbout: [
      "Recruitment",
      "Staffing",
      "Volume hiring",
      "Contract staffing",
      "Payroll outsourcing",
      "PF and ESI compliance",
      "Background verification",
      "Workforce management",
      "Blue-collar hiring",
      "Warehouse and logistics staffing",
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
    "@id": `${SITE_URL}/#website`,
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

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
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
    ...(job.remote
      ? {
          jobLocationType: "TELECOMMUTE",
          applicantLocationRequirements: { "@type": "Country", name: "India" },
        }
      : {}),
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
    ...(job.education
      ? { educationRequirements: { "@type": "EducationalOccupationalCredential", credentialCategory: "high school" } }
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
