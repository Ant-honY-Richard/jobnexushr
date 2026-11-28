import { CONTACT, SITE_URL } from "@/lib/site";

// RFC 9116 security contact. Expires is one year ahead of each build/revalidation, so it never goes stale.
export const revalidate = 86400;

export function GET() {
  const expires = new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString().replace(/\.\d+Z$/, "Z");
  const body = [`Contact: mailto:${CONTACT.email}`, `Expires: ${expires}`, "Preferred-Languages: en", `Canonical: ${SITE_URL}/.well-known/security.txt`, ""].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
