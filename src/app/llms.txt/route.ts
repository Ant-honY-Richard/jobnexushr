import { LLMS_STATIC } from "@/lib/llms-static";
import { SITE_URL } from "@/lib/site";
import { facet, getJobs, placeLabel, salaryText, totalOpenings } from "@/lib/valiro";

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
    for (const city of facet(jobs, (j) => j.city)) {
      lines.push(`### Jobs in ${city.label} — ${SITE_URL}/jobs/in/${jobs.find((j) => j.city === city.label)!.citySlug}`);
      for (const j of jobs.filter((x) => x.city === city.label)) {
        const pay = salaryText(j);
        lines.push(
          `- [${j.title} – ${j.company}](${SITE_URL}/jobs/${j.slug}): ${j.openings} opening${j.openings > 1 ? "s" : ""}, ${placeLabel(j)}${pay ? `, ${pay}` : ""}, ${j.employmentType.toLowerCase()}.`
        );
      }
      lines.push("");
    }
    lines.push("### Jobs by role");
    for (const r of facet(jobs, (j) => j.role)) {
      lines.push(`- [${r.label} jobs](${SITE_URL}/jobs/role/${jobs.find((j) => j.role === r.label)!.roleSlug}): ${r.openings} openings`);
    }
  }
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=1800, stale-while-revalidate=3600" },
  });
}
