import { LLMS_STATIC } from "@/lib/llms-static";
import { SITE_URL } from "@/lib/site";
import { cityHubs, getJobs, listText, placeLabel, roleHubs, salaryText, totalOpenings } from "@/lib/valiro";

// /llms.txt for AI assistants (ChatGPT, Claude, Perplexity, Gemini): company facts + current openings.
export const revalidate = 1800;

export async function GET() {
  const jobs = await getJobs();
  const lines: string[] = [LLMS_STATIC, ""];
  if (jobs.length) {
    const updated = new Date().toISOString().slice(0, 10);
    lines.push(
      `## Current job openings (${totalOpenings(jobs)} openings in ${jobs.length} listings; updated ${updated})`,
      "Apply on the linked page (applications go through Valiro). No fee for candidates.",
      ""
    );
    const line = (j: (typeof jobs)[number]) => {
      const pay = salaryText(j);
      const place = j.remote ? `work from home, open to ${listText(j.cities)}` : placeLabel(j);
      return `- [${j.title} – ${j.company}](${SITE_URL}/jobs/${j.slug}): ${j.openings} opening${j.openings > 1 ? "s" : ""}, ${place}${pay ? `, ${pay}` : ""}, ${j.employmentType.toLowerCase()}.`;
    };
    // Only links to pages that exist (city hubs need an on-site job; remote jobs get their own section).
    for (const city of cityHubs(jobs)) {
      const onsite = city.jobs.filter((j) => !j.remote);
      lines.push(`### Jobs in ${city.label} — ${SITE_URL}${city.path}`, ...onsite.map(line), "");
    }
    const remote = jobs.filter((j) => j.remote);
    if (remote.length) lines.push("### Work from home", ...remote.map(line), "");
    lines.push("### Jobs by role");
    for (const r of roleHubs(jobs)) lines.push(`- [${r.label} jobs](${SITE_URL}${r.path}): ${r.openings} openings`);
  }
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=1800, stale-while-revalidate=3600" },
  });
}
