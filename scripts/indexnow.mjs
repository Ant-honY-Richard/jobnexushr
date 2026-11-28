#!/usr/bin/env node
/**
 * IndexNow submitter — tells Bing (and Yandex, Seznam, Naver, Yep…) which URLs changed.
 * Google does NOT use IndexNow; it reads sitemap.xml (Search Console).
 *
 * Run it yourself AFTER a production deploy (never at build time, never from CI without review):
 *
 *   node scripts/indexnow.mjs                 # submit every URL in the live sitemap
 *   node scripts/indexnow.mjs --dry-run       # list what would be sent, send nothing
 *   node scripts/indexnow.mjs --since 2026-11-16   # only URLs whose <lastmod> is on/after that date
 *   node scripts/indexnow.mjs https://www.jobnexushr.com/jobs/x https://…   # specific URLs
 *                                               # (also use this for removed/expired job URLs,
 *                                               #  so Bing recrawls them and sees the 404)
 *
 * Options / env:
 *   SITE_URL      default https://www.jobnexushr.com (must match the host the key file is served on)
 *   INDEXNOW_KEY  default the key below; must equal the contents of public/<key>.txt
 *
 * The key is public by design: it is served at https://www.jobnexushr.com/<key>.txt.
 * Responses: 200 ok · 202 accepted, key being checked · 400 bad request · 403 key not valid ·
 * 422 URLs don't belong to the host · 429 too many requests (wait, don't resend the whole site).
 *
 * Note (this PC): AVG Web Shield intercepts HTTPS; if Node fails with a certificate error, run it
 * from another machine or set NODE_EXTRA_CA_CERTS to the AVG root certificate.
 */

const SITE_URL = (process.env.SITE_URL || "https://www.jobnexushr.com").replace(/\/$/, "");
const KEY = process.env.INDEXNOW_KEY || "83e5ba4f9017c85bf254ea3da93277da";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_URLS = 10000;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const sinceIdx = args.indexOf("--since");
const since = sinceIdx >= 0 ? args[sinceIdx + 1] : null;
const explicit = args.filter((a, i) => /^https?:\/\//.test(a) && i !== sinceIdx + 1);

async function sitemapUrls() {
  const res = await fetch(`${SITE_URL}/sitemap.xml`, { headers: { "User-Agent": "JobNexusHR-indexnow/1.0" } });
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  const xml = await res.text();
  const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
    loc: m[1].match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim(),
    lastmod: m[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim() ?? null,
  }));
  return entries
    .filter((e) => e.loc && (!since || (e.lastmod && e.lastmod.slice(0, 10) >= since)))
    .map((e) => e.loc);
}

async function main() {
  const host = new URL(SITE_URL).host;
  const urls = [...new Set(explicit.length ? explicit : await sitemapUrls())].filter((u) => new URL(u).host === host);
  if (!urls.length) {
    console.log("Nothing to submit.");
    return;
  }
  const keyLocation = `${SITE_URL}/${KEY}.txt`;
  console.log(`${urls.length} URL(s) for ${host}; key file ${keyLocation}`);

  if (dryRun) {
    urls.forEach((u) => console.log("  " + u));
    console.log("Dry run: nothing sent.");
    return;
  }

  // Check the key file is live first — otherwise IndexNow answers 403.
  const keyRes = await fetch(keyLocation);
  const keyText = keyRes.ok ? (await keyRes.text()).trim() : "";
  if (keyText !== KEY) throw new Error(`Key file ${keyLocation} is missing or wrong (status ${keyRes.status}). Deploy first.`);

  for (let i = 0; i < urls.length; i += MAX_URLS) {
    const urlList = urls.slice(i, i + MAX_URLS);
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key: KEY, keyLocation, urlList }),
    });
    console.log(`IndexNow: HTTP ${res.status} for ${urlList.length} URL(s) ${await res.text()}`);
    if (res.status >= 400) process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exitCode = 1;
});
