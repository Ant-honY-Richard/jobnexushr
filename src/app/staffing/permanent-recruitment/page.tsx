import { pageMeta } from "@/lib/seo";
import { DeepPage } from "@/components/sections/DeepPage";
import { PERMANENT_RECRUITMENT as content } from "@/content/services/permanent-recruitment";

/** Permanent recruitment: "how it runs" uses the kit's ladder layout (contract staffing uses the rail). */
export const metadata = pageMeta({ ...content.meta, path: content.path });

export default function PermanentRecruitmentPage() {
  return <DeepPage content={content} />;
}
