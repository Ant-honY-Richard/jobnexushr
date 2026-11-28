import { pageMeta } from "@/lib/seo";
import { RETAIL as content } from "@/content/industries/retail";
import { IndustryPage } from "../_components/IndustryPage";

/**
 * Industry deep page (content: src/content/industries/retail.tsx). Static, rebuilt every 30 minutes with
 * the job feed so the "open now" block stays current (same window as the /jobs pages). If the feed can't be
 * reached, getJobs() returns [] and the block is simply left out.
 */
export const revalidate = 1800;

export const metadata = pageMeta({ ...content.meta, path: content.path });

export default function RetailPage() {
  return <IndustryPage content={content} />;
}
