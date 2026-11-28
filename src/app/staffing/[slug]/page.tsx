import { notFound, permanentRedirect } from "next/navigation";

/**
 * Every service now has its own static route folder built from the content model
 * (src/content/services/*), and static folders win over this dynamic route. What is left here:
 * retired slugs → permanent (308) redirect, anything else → 404.
 * Background verification is a step inside hiring, not a service (owner decision 2026-11-17).
 */
const RETIRED: Record<string, string> = { bgv: "/staffing" };

export const dynamicParams = false;

export async function generateStaticParams() {
  return Object.keys(RETIRED).map((slug) => ({ slug }));
}

export default async function RetiredServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const to = RETIRED[slug];
  if (to) permanentRedirect(to);
  notFound();
}
