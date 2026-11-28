#!/usr/bin/env node
/**
 * Self-check for the Valiro job normalisation in src/lib/valiro.ts (no network, no database).
 *
 *   node scripts/check-valiro.mjs
 *
 * Transpiles valiro.ts + job-filters.ts with the project's TypeScript into a temp folder and runs
 * fixed cases. Add a case here whenever a data bug is fixed.
 */
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(join(root, "package.json"));
const ts = require("typescript");

const out = mkdtempSync(join(tmpdir(), "valiro-check-"));
for (const name of ["valiro", "job-filters"]) {
  const src = readFileSync(join(root, "src", "lib", `${name}.ts`), "utf8");
  let js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  js = js.replace(/from "\.\/job-filters"/g, 'from "./job-filters.mjs"');
  // React's cache() only matters inside a request; a pass-through is enough here.
  js = js.replace(/import \{ cache \} from "react";/, "const cache = (fn) => fn;");
  writeFileSync(join(out, `${name}.mjs`), js);
}
const v = await import(pathToFileURL(join(out, "valiro.mjs")).href);

let failed = 0;
const check = (name, actual, expected) => {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok ? "" : `\n      expected ${JSON.stringify(expected)}\n      got      ${JSON.stringify(actual)}`}`);
};

const posting = (o) => ({
  "@type": "JobPosting",
  datePosted: "2026-11-16",
  validThrough: "2026-12-16",
  employmentType: "FULL_TIME",
  description: "<p>Job description.</p>",
  ...o,
});

// 1. Valiro job 660: streetAddress "Madurai", addressLocality "Chennai", PIN 600053 (Chennai).
const madurai = v.normalise(
  posting({
    title: "Station Associate — Madurai, Chennai",
    hiringOrganization: { name: "Elastic Run" },
    identifier: { value: "660" },
    occupationalCategory: "Station Associate",
    totalJobOpenings: 10,
    jobLocation: { address: { addressCountry: "IN", addressLocality: "Chennai", streetAddress: "Madurai", addressRegion: "Tamil Nadu", postalCode: "600053" } },
  }),
  "https://valiro.in/job-listings-station-associate-madurai-chennai-elastic-run-chennai-experience-not-specified-660"
);
check("660 city is Chennai, not 'Madurai, Chennai'", [madurai.city, madurai.area, madurai.streetAddress, madurai.title], ["Chennai", null, null, "Station Associate Job in Chennai"]);
check("660 slug", madurai.slug, "station-associate-job-chennai-elastic-run-660");

// 2. Area that is a different city AND the PIN says so → that city wins.
check("PIN decides the city", v.resolvePlace("Chennai", "Madurai", "625001"), { city: "Madurai", area: null, conflict: true });
// 3. Real areas and satellite towns are kept.
check("BTM Layout stays an area", v.resolvePlace("Bengaluru", "BTM Layout", "560076"), { city: "Bengaluru", area: "BTM Layout", conflict: false });
check("Bhiwandi, Mumbai stays", v.resolvePlace("Mumbai", "Bhiwandi", "421302"), { city: "Mumbai", area: "Bhiwandi", conflict: false });

// 4. Six remote postings (same role, company, pay; one per city) → one listing.
const wfh = (id, city, n) =>
  v.normalise(
    posting({
      title: `Work From Home HR Recruiter Job in ${city} - English, Hindi + State Language - Rs 10K-25K`,
      description: `<p>Open to all metro cities.</p><p>Work From Home HR Recruiter Job in ${city} - English, Hindi + State Language - Rs 10K-25K</p><p>Duties.</p>`,
      hiringOrganization: { name: "Job Nexus HR Private Limited" },
      identifier: { value: String(id) },
      occupationalCategory: "HR Recruiter",
      totalJobOpenings: n,
      jobLocationType: "TELECOMMUTE",
      baseSalary: { currency: "INR", value: { minValue: 10000, maxValue: 25000, unitText: "MONTH" } },
      jobLocation: { address: { addressCountry: "IN", addressLocality: city } },
    }),
    `https://valiro.in/x-${id}`
  );
const merged = v.mergeJobs([wfh(642, "Bengaluru", 5), wfh(643, "Bengaluru", 5), wfh(649, "Pune", 5), wfh(650, "Chennai", 5), wfh(645, "Mumbai", 15)]);
check("WFH postings merge into one", merged.length, 1);
const m = merged[0];
check("merged openings summed", m.openings, 35);
check("merged cities (most openings first)", m.cities, ["Mumbai", "Bengaluru", "Chennai", "Pune"]);
check("merged keeps every id for 308s", m.mergedIds, [642, 643, 645, 649, 650]);
check("merged title/slug are city-neutral", [m.title, m.slug], ["Work From Home HR Recruiter Job", "hr-recruiter-job-work-from-home-job-nexus-hr-642"]);
check("merged description lists the cities, drops the per-city title line", [m.descriptionHtml.includes("Mumbai, Bengaluru, Chennai and Pune"), /HR Recruiter Job in Bengaluru/.test(m.descriptionHtml)], [true, false]);

// 5. On-site postings in different cities are NOT merged.
const pick = (id, city) =>
  v.normalise(posting({ title: `Picker — ${city}`, hiringOrganization: { name: "Elastic Run" }, identifier: { value: String(id) }, occupationalCategory: "Picker", jobLocation: { address: { addressLocality: city } } }), `https://valiro.in/y-${id}`);
check("on-site jobs in two cities stay separate", v.mergeJobs([pick(1, "Mumbai"), pick(2, "Pune")]).length, 2);

// 6. Thin-hub guard: a role+city with one listing has no hub.
const jobs = [pick(1, "Mumbai"), pick(2, "Mumbai"), pick(3, "Pune")];
check("role+city hubs need 2 listings", v.roleCityHubs(jobs).map((h) => h.path), ["/jobs/role/picker/mumbai"]);
check("remote-only city gets no city hub", v.cityHubs(merged).length, 0);

rmSync(out, { recursive: true, force: true });
console.log(failed ? `\n${failed} check(s) failed` : "\nAll checks passed");
process.exitCode = failed ? 1 : 0;
