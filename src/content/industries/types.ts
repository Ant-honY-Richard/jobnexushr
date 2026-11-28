import type { ReactNode } from "react";
import type { DeepPageContent, TextItem } from "@/lib/page-content";

/**
 * Content model for the industry deep pages (`kind: "industry"`). It reuses the shared parts of
 * DeepPageContent (meta, hero, problem, in writing, FAQs, related) and swaps "what is included / who it
 * suits" for the industry sections: roles, live openings, how we staff a site, services that apply and
 * the "across India" reach section. Rendered by src/app/industries/_components/IndustryPage.tsx.
 *
 * Copy rules (master plan §1, spec §4.2): no prices, percentages, statistics, client names, timelines,
 * guarantees or licence claims. Positioning is pan-India, run from the Bengaluru head office: the head
 * term ("... in India") goes in the title/H1. Never invent branches, city counts or where we have placed people.
 */
export type IndustryContent = Pick<
  DeepPageContent,
  "slug" | "path" | "meta" | "label" | "h1" | "h1Text" | "intro" | "visual" | "problem" | "inWriting" | "faqs" | "related" | "articles"
> & {
  kind: "industry";
  /** Service JSON-LD name and serviceType, e.g. "Warehouse staffing". */
  serviceType: string;
  roles: {
    eyebrow?: string;
    heading: ReactNode;
    intro?: ReactNode;
    /** Role names that appear in the live job feed for this industry. */
    hiringNow: { label: string; roles: string[] };
    /** Obviously adjacent roles, phrased as "roles we recruit for". */
    alsoRecruit: { label: string; roles: string[] };
  };
  /** Copy for the live openings block (omitted entirely when the feed has no matching openings). */
  openings: { heading: ReactNode; intro: ReactNode };
  /** "How we staff a site" — a different layout on each page. */
  staffing:
    | { layout: "ladder"; eyebrow?: string; heading: ReactNode; intro?: ReactNode; items: TextItem[] }
    | { layout: "phases"; eyebrow?: string; heading: ReactNode; intro?: ReactNode; items: { tag: string; title: string; points: string[] }[] }
    | { layout: "tracks"; eyebrow?: string; heading: ReactNode; intro?: ReactNode; tracks: { title: string; body: string; items: string[] }[] };
  /** Services that apply, each with descriptive anchor text. Slugs from lib/services.ts. */
  services: { heading: ReactNode; intro?: ReactNode; items: { slug: string; anchor: string; body: ReactNode }[] };
  /** "Across India" section: how location shapes hiring for this kind of site, wherever it is. */
  reach: {
    heading: ReactNode;
    paragraphs: ReactNode[];
    /** Optional general-geography list: where this kind of site is found (never "where we placed people"). */
    places?: { area: string; detail: string }[];
    placesLabel?: string;
  };
  /** Pre-selects "What do you need" in the enquiry form (service slug). */
  enquiryService?: string;
};
