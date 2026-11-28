import type { ReactNode } from "react";
import type { IconName } from "@/components/icons/JNIcon";
import type { VisualKey } from "@/lib/visuals";

/**
 * Content model for deep service and industry pages (master plan §4 template):
 * H1 + intro → problem → what is included → (optional variants) → how it runs → who it suits →
 * what you get in writing → FAQs → related services and articles → enquiry form.
 *
 * A page file fills one `DeepPageContent` object and renders it with <DeepPage content={…} /> (or composes
 * the section components from `@/components/sections` itself when it needs a custom layout).
 * Rules for copy: plain English (spec §4.2); no prices, percentages, statistics, client names, timelines or
 * guarantees; never state or imply a CLRA licence is held.
 */

export type TextItem = {
  title: string;
  /** One or two sentences. */
  body: ReactNode;
};

export type DeepPageContent = {
  /** Which kind of page — sets the breadcrumb parent and JSON-LD. */
  kind: "service" | "industry";
  /** URL slug (service slug from lib/services.ts or industry slug from lib/industries.ts). */
  slug: string;
  /** Canonical path, e.g. "/staffing/contract-staffing". */
  path: string;
  meta: {
    /** ≤ 60 characters, used as-is. */
    title: string;
    /** 120–155 characters. */
    description: string;
  };
  /** Short label used in breadcrumbs and the hero pill. */
  label: string;
  /** The page's only H1 — service/industry + city. JSX allowed for the green accent. */
  h1: ReactNode;
  /** Plain-text version of the H1 (Service JSON-LD name, breadcrumbs). */
  h1Text: string;
  /** 1–3 sentences under the H1. */
  intro: ReactNode;
  /** Optional framed visual in the hero (photo slot + fallback icon). */
  visual?: { asset: VisualKey; icon: IconName };

  problem: {
    eyebrow?: string;
    heading: ReactNode;
    lead?: ReactNode;
    /** 3–4 points. */
    points: TextItem[];
  };
  included: {
    eyebrow?: string;
    heading: ReactNode;
    intro?: ReactNode;
    items: (TextItem & { icon?: IconName })[];
  };
  /** Optional sub-models of the service (e.g. temporary and seasonal staffing). Each gets an `id` anchor. */
  variants?: {
    eyebrow?: string;
    heading: ReactNode;
    intro?: ReactNode;
    items: { id: string; tag: string; title: string; body: ReactNode; points: string[] }[];
  };
  steps: {
    eyebrow?: string;
    heading: ReactNode;
    intro?: ReactNode;
    /** "rail" = numbered horizontal track; "ladder" = sticky heading + tall numbered list. Vary per page. */
    layout?: "rail" | "ladder";
    items: TextItem[];
  };
  suits: {
    eyebrow?: string;
    heading: ReactNode;
    intro?: ReactNode;
    /** `industry` = slug from lib/industries.ts → adds a link to that industry page. */
    items: (TextItem & { industry?: string })[];
  };
  inWriting: {
    eyebrow?: string;
    heading: ReactNode;
    intro?: ReactNode;
    /** What the client gets in writing. No numbers, no licence claims. */
    items: TextItem[];
    /** Small print under the sheet. */
    note?: ReactNode;
  };
  /** Client-side responsibilities, in general terms (optional, shown inside the in-writing section). */
  clientKeeps?: { heading: string; items: string[]; note?: ReactNode };
  faqs: {
    eyebrow?: string;
    heading?: ReactNode;
    /** `a` may be JSX; give `text` (plain answer) when it is, so it can go into FAQPage JSON-LD. */
    items: FaqItem[];
  };
  /** Service slugs (lib/services.ts). */
  related: string[];
  /** Insight slugs (lib/insights.ts) — only published ones are shown. */
  articles: string[];
  /** Pre-selects "What do you need" in the enquiry form. Defaults to `slug` for service pages. */
  enquiryService?: string;
};

export type FaqItem = { q: string; a: ReactNode; text?: string };
