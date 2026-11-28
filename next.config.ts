import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content Security Policy — only the origins the site really uses:
 * Google tag / Analytics (after cookie consent) and EmailJS (form delivery).
 * 'unsafe-inline' is needed for Next.js's inline bootstrap scripts and the consent-gated gtag snippet;
 * 'unsafe-eval' only in development (React refresh).
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com",
  "font-src 'self' data:",
  "connect-src 'self' https://api.emailjs.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  // Build directory is configurable so a verification build (NEXT_DIST_DIR=.next-verify) never touches
  // the .next folder a running `next dev` is using.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // sitemap.xml is ISR (30 min) but `next start` serves metadata routes with max-age=0; give shared
      // caches/CDNs the same 30-minute window as the job pages (matches /llms.txt).
      { source: "/sitemap.xml", headers: [{ key: "Cache-Control", value: "public, max-age=0, s-maxage=1800, stale-while-revalidate=3600" }] },
    ];
  },
  // /jobs with a search filter → the dynamic /jobs/search route (query string is passed through).
  // Plain /jobs (and /jobs?utm_…) stays a cached ISR page.
  async rewrites() {
    return {
      beforeFiles: ["q", "location", "role", "company"].map((key) => ({
        source: "/jobs",
        has: [{ type: "query" as const, key }],
        destination: "/jobs/search",
      })),
    };
  },
};

export default nextConfig;
