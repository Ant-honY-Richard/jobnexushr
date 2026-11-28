import type { ReactNode } from "react";

/** One source in an article's "Sources" list. `checked` is the ISO date the page or document was read. */
export type ArticleSource = {
  title: string;
  publisher: string;
  url: string;
  checked: string;
  /** What the article takes from it (sections, figures). */
  note?: string;
};

export type ArticleSection = {
  /** Anchor id (also used by the contents list). */
  id: string;
  /** H2 text. */
  title: string;
  body: ReactNode;
};

/** The body of one article: the "In brief" answer, an optional lead, H2 sections and sources. */
export type ArticleContent = {
  inBrief: ReactNode;
  lead?: ReactNode;
  sections: ArticleSection[];
  sources: ArticleSource[];
};
