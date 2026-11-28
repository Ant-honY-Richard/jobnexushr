import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Caveat, IBM_Plex_Sans, IBM_Plex_Sans_Condensed } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CursorGate } from "@/components/CursorGate";
import { SiteLoader } from "@/components/SiteLoader";
import { ViewportObserver } from "@/components/ViewportObserver";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { GA_ID, GSC_VERIFICATION, SITE_URL } from "@/lib/site";
import { Analytics } from "@/components/Analytics";
import { CookieBanner } from "@/components/CookieBanner";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema, pageMeta, websiteSchema } from "@/lib/seo";

// Fonts are self-hosted by next/font at build time: no render-blocking request to Google, no visitor IP sent.
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-plex-sans" });
// Condensed cut of the same family for labels, figures and the live hiring board (sentence case, never all caps).
const plexCondensed = IBM_Plex_Sans_Condensed({ subsets: ["latin"], weight: ["500", "600"], display: "swap", variable: "--font-plex-condensed" });
const caveat = Caveat({ subsets: ["latin"], weight: ["500", "600"], display: "swap", variable: "--font-caveat", preload: false });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf9f7",
};

// Home-page defaults (the home page has no metadata export of its own). Every other page sets its own
// title, description, canonical and Open Graph through pageMeta() in lib/seo.ts.
const HOME_TITLE = "Pan-India Staffing & Recruitment Company | Job Nexus HR";
const HOME_DESCRIPTION =
  "Job Nexus HR is a staffing and recruitment company hiring across India from its Bengaluru head office: contract, volume and permanent hiring, payroll and PF/ESI.";

export const metadata: Metadata = {
  ...pageMeta({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" }),
  title: { default: HOME_TITLE, template: "%s" },
  applicationName: "Job Nexus HR",
  metadataBase: new URL(SITE_URL),
  // No nosnippet/noarchive/nocache anywhere: AI search (Bing/Copilot, Google AI features) needs snippets.
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  ...(GSC_VERIFICATION ? { verification: { google: GSC_VERIFICATION } } : {}),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: SiteLoader's head script sets html[data-jn-wait] before React hydrates (by design).
    // It only silences attribute differences on <html> itself, not on any child.
    <html lang="en-IN" className={`${plexSans.variable} ${plexCondensed.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </head>
      <body className="bg-off-white text-ink antialiased selection:bg-green selection:text-off-white">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteLoader />
        <CursorGate />
        <Navbar />
        <main id="main" tabIndex={-1} className="relative outline-none">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <ViewportObserver />
        <CookieBanner />
        <Analytics gaId={GA_ID} />
      </body>
    </html>
  );
}
