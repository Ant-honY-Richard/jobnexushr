"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny shared flag so page content can hold its entrance animation until the logo loader
 * has started to lift ("ready"), instead of animating invisibly behind the overlay.
 * The loader is driven by an inline script (SiteLoader.tsx), which sets `window.__jnLoaderReady` and fires
 * `jn:loader-ready` when the overlay starts lifting — or straight away when there is no intro.
 * (Currently no component subscribes; kept for reuse.)
 */
const isReady = () => (window as unknown as { __jnLoaderReady?: boolean }).__jnLoaderReady === true;

const subscribe = (l: () => void) => {
  window.addEventListener("jn:loader-ready", l);
  return () => window.removeEventListener("jn:loader-ready", l);
};

/** Server + first client render are always `false`, so hydration matches. */
export function useLoaderReady() {
  return useSyncExternalStore(subscribe, isReady, () => false);
}
