#!/usr/bin/env node
/**
 * Daily Valiro job check (runs from the 8 am scheduled task; safe to run by hand).
 *
 *   node scripts/check-new-jobs.mjs                       # compare with yesterday, check the live site
 *   node scripts/check-new-jobs.mjs --site http://localhost:3000
 *   node scripts/check-new-jobs.mjs --no-save             # report only, keep the old snapshot
 *
 * 1. Reads every open job from the Valiro portal with the website's own reader (src/lib/valiro.ts, same
 *    normalising, duplicate merging and expiry rules), so the result matches what the site shows.
 * 2. Compares with the last snapshot (scripts/.valiro-snapshot.json, not committed): new postings (by
 *    Valiro id), closed postings, and listings whose openings changed.
 * 3. Checks the website: every current listing should have a job page that returns 200. Pages refresh
 *    from Valiro every 30 minutes (ISR), so a post newer than that may legitimately be missing.
 * 4. Saves the new snapshot and prints a plain report. Exit code 0 always, unless Valiro can't be read (2).
 *
 * Nothing is written to Valiro or the website; no code changes are needed for new jobs to appear.
 */
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const SITE = arg("--site", "https://www.jobnexushr.com").replace(/\/$/, "");
const SAVE = !args.includes("--no-save");
const SNAPSHOT = join(root, "scripts", ".valiro-snapshot.json");

// Load src/lib/valiro.ts the same way scripts/check-valiro.mjs does.
const require = createRequire(join(root, "package.json"));
const ts = require("typescript");
const tmp = mkdtempSync(join(tmpdir(), "valiro-daily-"));
for (const name of ["valiro", "job-filters"]) {
  let js = ts.transpileModule(readFileSync(join(root, "src", "lib", `${name}.ts`), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  js = js.replace(/from "\.\/job-filters"/g, 'from "./job-filters.mjs"').replace(/import \{ cache \} from "react";/, "const cache = (fn) => fn;");
  writeFileSync(join(tmp, `${name}.mjs`), js);
}
const v = await import(pathToFileURL(join(tmp, "valiro.mjs")).href);

const jobs = await v.getJobs();
rmSync(tmp, { recursive: true, force: true });
const stamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
console.log(`Valiro job check, ${stamp} IST`);

if (jobs.length === 0) {
  console.log("Could not read any jobs from Valiro (portal down, or zero openings). Snapshot left unchanged.");
  process.exit(2);
}

const now = jobs.map((j) => ({
  ids: j.mergedIds,
  slug: j.slug,
  title: j.title,
  company: j.company,
  city: j.cities.join(", "),
  openings: j.openings,
  posted: j.datePosted?.slice(0, 10) ?? "",
}));
const prev = existsSync(SNAPSHOT) ? JSON.parse(readFileSync(SNAPSHOT, "utf8")) : null;
const prevIds = new Set(prev?.jobs.flatMap((j) => j.ids) ?? []);
const nowIds = new Set(now.flatMap((j) => j.ids));
const prevBySlug = new Map(prev?.jobs.map((j) => [j.slug, j]) ?? []);

const added = now.filter((j) => j.ids.some((id) => !prevIds.has(id)));
const closed = (prev?.jobs ?? []).filter((j) => !j.ids.some((id) => nowIds.has(id)));
const changed = now.filter((j) => prevBySlug.has(j.slug) && prevBySlug.get(j.slug).openings !== j.openings);

const line = (j) => `  - ${j.title} (${j.company}, ${j.openings} opening${j.openings === 1 ? "" : "s"}, posted ${j.posted})`;
console.log(`Open on Valiro now: ${now.length} listings, ${v.totalOpenings(jobs)} openings.`);
if (!prev) {
  console.log("First run: saved today's listings as the baseline. Tomorrow's check reports what changed.");
} else {
  console.log(`Compared with the check on ${prev.checkedAt}.`);
  if (added.length + closed.length + changed.length === 0) console.log("No updates: no new, closed or changed job posts.");
  if (added.length) console.log(`New job posts (${added.length}):\n${added.map(line).join("\n")}`);
  if (closed.length) console.log(`Closed or expired (${closed.length}):\n${closed.map(line).join("\n")}`);
  if (changed.length)
    console.log(
      `Openings changed (${changed.length}):\n${changed.map((j) => `  - ${j.title}: ${prevBySlug.get(j.slug).openings} -> ${j.openings}`).join("\n")}`
    );
}

// Is every current listing live on the website?
const missing = [];
let reachable = true;
for (const j of now) {
  try {
    const r = await fetch(`${SITE}/jobs/${j.slug}`, { method: "GET", redirect: "follow", headers: { "user-agent": "JobNexusHR-daily-check/1.0" } });
    if (r.status !== 200) missing.push(`${j.title} -> HTTP ${r.status}`);
  } catch {
    reachable = false;
    break;
  }
}
if (!reachable) console.log(`Website check skipped: ${SITE} could not be reached.`);
else if (missing.length === 0) console.log(`Website ${SITE}: all ${now.length} listings have a live job page.`);
else
  console.log(
    `Website ${SITE}: ${missing.length} listing(s) not showing yet:\n${missing.map((m) => `  - ${m}`).join("\n")}\n` +
      "  Job pages refresh from Valiro every 30 minutes; if these are still missing at the next check, the site needs a redeploy or a look at its logs."
  );

if (SAVE) writeFileSync(SNAPSHOT, JSON.stringify({ checkedAt: stamp, jobs: now }, null, 2));
