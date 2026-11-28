import { pageMeta } from "@/lib/seo";
import { ECOMMERCE_QUICK_COMMERCE as content } from "@/content/industries/ecommerce-quick-commerce";
import { IndustryPage } from "../_components/IndustryPage";

/**
 * Industry deep page (content: src/content/industries/ecommerce-quick-commerce.tsx). Static, rebuilt every 30 minutes with
 * the job feed so the "open now" block stays current (same window as the /jobs pages). If the feed can't be
 * reached, getJobs() returns [] and the block is simply left out.
 */
export const revalidate = 1800;

export const metadata = pageMeta({ ...content.meta, path: content.path });

export default function EcommerceQuickCommercePage() {
  return <IndustryPage content={content} />;
}
