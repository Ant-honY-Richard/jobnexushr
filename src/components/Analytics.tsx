"use client";

import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { onConsentChange, readConsent } from "@/lib/consent";
import { onTrack, type TrackParams } from "@/lib/track";

type Gtag = (...args: unknown[]) => void;

/**
 * Google Analytics 4 + lead events. Loads only when a measurement ID is set AND the visitor pressed
 * "Accept" in the cookie banner (DPDP Act / GDPR prior consent). Ads storage is always denied.
 * Events (no personal data): job_apply_click (Valiro), phone_click, email_click, whatsapp_click, employer_cta_click, candidate_cta_click,
 * <form>_start / <form>_submit for employer_form, candidate_register, job_apply, generate_lead, job_search.
 */
const subscribe = (cb: () => void) => onConsentChange(() => cb());
const getServer = () => null;

export function Analytics({ gaId }: { gaId: string }) {
  const consent = useSyncExternalStore(subscribe, readConsent, getServer);
  const enabled = Boolean(gaId) && consent === "granted";

  // Consent withdrawn after the tag loaded: clear Google cookies and reload so nothing keeps running.
  useEffect(() => {
    return onConsentChange((c) => {
      if (c !== "denied" || !(window as unknown as { gtag?: Gtag }).gtag) return;
      const host = window.location.hostname.replace(/^www\./, "");
      document.cookie.split(";").forEach((kv) => {
        const name = kv.split("=")[0].trim();
        if (!name.startsWith("_ga") && !name.startsWith("_gid")) return;
        for (const domain of ["", `; domain=.${host}`, `; domain=${window.location.hostname}`]) {
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
        }
      });
      window.location.reload();
    });
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const send = (name: string, params: TrackParams) => {
      const g = (window as unknown as { gtag?: Gtag }).gtag;
      if (g) g("event", name, { page_path: window.location.pathname, ...params });
    };
    const label = (el: Element) => (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 60);

    // Contact links + employer / candidate CTA clicks (classified by destination).
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) return send("phone_click", {});
      if (href.startsWith("mailto:")) return send("email_click", {});
      if (/wa\.me|whatsapp/i.test(href)) return send("whatsapp_click", {});
      if (/^https:\/\/valiro\.in\//.test(href)) {
        const d = (a as HTMLElement).dataset;
        return send("job_apply_click", { job_id: d.jobId ?? "", role: d.jobRole ?? "", city: d.jobCity ?? "", destination: "valiro" });
      }
      const path = href.split(/[?#]/)[0];
      if (path === "/contact" || path === "/employers") send("employer_cta_click", { link_text: label(a), destination: path });
      else if (path === "/register" || path === "/jobs" || path === "/candidates") send("candidate_cta_click", { link_text: label(a), destination: path });
    };

    // First interaction with a tracked form → "<form>_start" (once per form per page view).
    const started = new Set<string>();
    const onFocus = (e: FocusEvent) => {
      const form = (e.target as HTMLElement | null)?.closest<HTMLFormElement>("form[data-track-form]");
      const name = form?.dataset.trackForm;
      if (!name || started.has(name)) return;
      started.add(name);
      send(`${name}_start`, {});
    };

    // Job search (GET form): which filters were used — never the typed text.
    const onSubmit = (e: SubmitEvent) => {
      const form = e.target as HTMLFormElement | null;
      if (!form || form.getAttribute("aria-label") !== "Filter jobs") return;
      const fd = new FormData(form);
      send("job_search", {
        has_keyword: Boolean(String(fd.get("q") ?? "").trim()),
        has_location: Boolean(String(fd.get("location") ?? "").trim()),
        industry: String(fd.get("industry") ?? "") || "all",
        job_type: String(fd.get("type") ?? "") || "all",
      });
    };

    document.addEventListener("click", onClick);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("submit", onSubmit, true);
    const offTrack = onTrack(send); // successful submissions etc. from components
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("submit", onSubmit, true);
      offTrack();
    };
  }, [enabled]);

  if (!enabled) return null;
  // "GTM-…" = Google tag container (GA4's 2026 install snippet); "G-…" = classic gtag.js measurement ID.
  const isContainer = gaId.startsWith("GTM-");
  const src = isContainer
    ? `https://www.googletagmanager.com/gtm.js?id=${gaId}`
    : `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
  const init = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('js',new Date());${isContainer ? "dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});" : `gtag('config','${gaId}');`}`;
  return (
    <>
      <Script id="ga4-init" strategy="afterInteractive">
        {init}
      </Script>
      <Script src={src} strategy="afterInteractive" />
    </>
  );
}
