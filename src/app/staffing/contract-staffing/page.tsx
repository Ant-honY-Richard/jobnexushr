import { pageMeta } from "@/lib/seo";
import { DeepPage } from "@/components/sections/DeepPage";
import { CONTRACT_STAFFING as content } from "@/content/services/contract-staffing";

/**
 * Deep service page built from the content model (src/lib/page-content.ts). A static folder route wins
 * over /staffing/[slug], so deep pages live in their own folders while the older pages stay on [slug].
 */
export const metadata = pageMeta({ ...content.meta, path: content.path });

export default function ContractStaffingPage() {
  return <DeepPage content={content} />;
}
