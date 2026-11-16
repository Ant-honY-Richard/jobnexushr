// Analytics events. Components call track(); the Analytics component forwards them to GA4 only
// after cookie consent. NEVER pass personal data (names, phones, emails, CV links, free text).

export type TrackParams = Record<string, string | number | boolean>;
const EVENT = "jn-track";

export function track(name: string, params: TrackParams = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { name, params } }));
}

export function onTrack(cb: (name: string, params: TrackParams) => void) {
  const h = (e: Event) => {
    const d = (e as CustomEvent<{ name: string; params: TrackParams }>).detail;
    cb(d.name, d.params);
  };
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}
