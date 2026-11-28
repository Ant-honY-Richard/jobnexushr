import type { ArticleSource } from "../types";

/** Primary sources read for the launch articles (all checked on 17 November 2026). */
const CHECKED = "2026-11-17";

export const SRC = {
  cossText: {
    title: "The Code on Social Security, 2020 (No. 36 of 2020), Gazette text",
    publisher: "Ministry of Labour & Employment",
    url: "https://www.labour.gov.in/static/uploads/2025/07/b0620548445580767b5c0d18c95c26f7.pdf",
    checked: CHECKED,
  },
  cossCommencement: {
    title: "S.O. 5319(E), 21 November 2025: commencement of the Code on Social Security, 2020",
    publisher: "Ministry of Labour & Employment (Gazette of India)",
    url: "https://www.labour.gov.in/static/uploads/2025/12/b602569a9cd014c49d91472b6a22b24c.pdf",
    checked: CHECKED,
  },
  cossCorrigendum: {
    title: "S.O. 5936(E), 19 December 2025: corrigendum to S.O. 5319(E)",
    publisher: "Ministry of Labour & Employment (Gazette of India)",
    url: "https://www.labour.gov.in/static/uploads/2026/01/639a9f531898f5a767b1e45e762c2d87.pdf",
    checked: CHECKED,
  },
  oshText: {
    title: "The Occupational Safety, Health and Working Conditions Code, 2020 (No. 37 of 2020), Gazette text",
    publisher: "Ministry of Labour & Employment",
    url: "https://www.labour.gov.in/static/uploads/2025/07/e0971b414d2951d58dd958ecec9c8c09.pdf",
    checked: CHECKED,
  },
  oshCommencement: {
    title: "S.O. 5321(E), 21 November 2025: commencement of the OSH Code, 2020",
    publisher: "Ministry of Labour & Employment (Gazette of India)",
    url: "https://www.labour.gov.in/static/uploads/2025/12/68ed1ca2d97e2849c07e9972370577b6.pdf",
    checked: CHECKED,
  },
  moleCodes: {
    title: "Labour Codes: Codes, Central Rules 2026 and notifications",
    publisher: "Ministry of Labour & Employment",
    url: "https://www.labour.gov.in/offerings/schemes-and-services/details/labour-codes-gzNzQzMtQWa",
    checked: CHECKED,
  },
  epfoCeilingFaq: {
    title: "FAQs: Revision of EPFO statutory wage ceiling (S.O. 5109(E), 17 September 2026)",
    publisher: "Employees’ Provident Fund Organisation",
    url: "https://pmvbry-cdn.epfindia.gov.in/wp-content/uploads/2026/09/EPFO_Wage_Ceiling_FAQs.pdf",
    checked: CHECKED,
  },
  moleCeilingRelease: {
    title: "Cabinet approves higher EPFO wage ceiling of Rs. 25,000 (press release, 16 September 2026)",
    publisher: "Ministry of Labour & Employment / PIB",
    url: "https://www.labour.gov.in/static/uploads/2026/09/4f607a88c5342aeb980c6b999997caab.pdf",
    checked: CHECKED,
  },
  esicCoverage: {
    title: "ESIC: Coverage",
    publisher: "Employees’ State Insurance Corporation",
    url: "https://www.esic.gov.in/coverage",
    checked: CHECKED,
  },
  karnatakaCodes: {
    title: "New labour rules and bills (list of Codes and Karnataka draft rules)",
    publisher: "Labour Commissionerate, Government of Karnataka",
    url: "https://karmikaspandana.karnataka.gov.in/16/new-labour-rules-and-bills/kn",
    checked: CHECKED,
  },
  karnatakaOshDraft: {
    title: "Draft Occupational Safety, Health and Working Conditions (Karnataka) Rules, 2026 (No. LD 245 LET 2021, 23 January 2026)",
    publisher: "Government of Karnataka (Karnataka Gazette)",
    url: "https://karmikaspandana.karnataka.gov.in/uploads/media_to_upload1769512711.pdf",
    checked: CHECKED,
  },
} satisfies Record<string, ArticleSource>;

/** Copy of a source with a note on what the article uses from it. */
export const cite = (s: ArticleSource, note: string): ArticleSource => ({ ...s, note });
