import type { ArticleContent } from "../types";
import { contractVsPayrollVsPermanent } from "./contract-vs-payroll-vs-permanent";
import { pfEsiResponsibility } from "./pf-esi-responsibility";
import { karnatakaContractLabourChecklist } from "./karnataka-contract-labour-checklist";
import { earlyAttritionWarehouse } from "./early-attrition-warehouse";
import { questionsToAskAgency } from "./questions-to-ask-agency";
import { festiveSeasonPlan } from "./festive-season-plan";

/** Article bodies by slug (metadata lives in src/lib/insights.ts). */
export const ARTICLE_BODIES: Record<string, ArticleContent> = {
  "contract-staffing-vs-third-party-payroll-vs-permanent-hiring": contractVsPayrollVsPermanent,
  "pf-esi-responsibility-contract-staff": pfEsiResponsibility,
  "contract-labour-compliance-checklist-karnataka": karnatakaContractLabourChecklist,
  "reduce-early-attrition-warehouse-hires": earlyAttritionWarehouse,
  "questions-to-ask-staffing-agency": questionsToAskAgency,
  "festive-season-staffing-plan-bengaluru": festiveSeasonPlan,
};
