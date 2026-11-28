"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Two shared IntersectionObservers for the whole site (mounted once in layout.tsx, renders nothing):
 * - Icon loops (`.jn-icon[data-icon]`, globals.css): `data-off` while the icon is out of the viewport,
 *   which pauses its CSS animation, so off-screen icons cost no style/paint work. Icons that mount later
 *   (menus, panels) are simply never paused — they are on screen while they exist.
 * - Entrances (`[data-reveal]`, e.g. BrandVisual): `data-inview` once the element comes within 30% of
 *   the viewport; CSS keeps their entrance paused until then (only while `html[data-jn-io]` is set, so
 *   without JavaScript everything just plays).
 * Plus `html[data-jn-hidden]` while the tab is hidden (pauses every icon loop), and it clears
 * `html[data-jn-wait]` (set by SiteLoader's head script so loops don't run while the page loads).
 * Re-scans after every client-side navigation.
 */
export function ViewportObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-jn-io", "");
    const onVis = () => root.toggleAttribute("data-jn-hidden", document.visibilityState === "hidden");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (typeof IntersectionObserver === "undefined") {
      root.removeAttribute("data-jn-wait");
      return;
    }
    const icons = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.toggleAttribute("data-off", !e.isIntersecting);
        // First report is in: off-screen icons are marked, so release the load-time hold (SiteLoader.tsx).
        root.removeAttribute("data-jn-wait");
      },
      { rootMargin: "64px 0px" }
    );
    const reveals = new IntersectionObserver(
      (entries, io) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-inview", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px 30% 0px" }
    );
    const iconEls = document.querySelectorAll(".jn-icon[data-icon]");
    iconEls.forEach((el) => icons.observe(el));
    if (iconEls.length === 0) root.removeAttribute("data-jn-wait");
    document.querySelectorAll("[data-reveal]:not([data-inview])").forEach((el) => reveals.observe(el));
    return () => {
      icons.disconnect();
      reveals.disconnect();
    };
  }, [pathname]);

  return null;
}
