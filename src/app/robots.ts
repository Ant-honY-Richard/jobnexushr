import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Search engines and AI assistants (ChatGPT, Claude, Perplexity, Gemini, Copilot) may read the public pages.
// Training crawlers (GPTBot, Google-Extended, ClaudeBot) are allowed too: a business choice, see docs/seo/04 §11.
// Keep it that way, and never add noarchive/nocache/nosnippet anywhere (Bing/Copilot citations need them off).
const AI_BOTS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Googlebot", "Bingbot",
  "Applebot", "Applebot-Extended",
  "DuckAssistBot", "Amazonbot", "Meta-ExternalAgent", "MistralAI-User",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: AI_BOTS, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    // No `host:` line — it is Yandex-only and ignored by Google (audit #15).
  };
}
