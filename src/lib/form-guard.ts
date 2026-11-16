// Light abuse protection for the EmailJS forms (there is no server to rate-limit yet).
// Real limits must ALSO be set in the EmailJS dashboard: allowed domain = jobnexushr.com and a rate limit.

const KEY = "jn-last-submit";
const MIN_FILL_MS = 3000; // humans don't fill a form in under 3 s
const COOLDOWN_MS = 30000; // one submission per 30 s per browser

/** Returns a reason to silently drop / delay the submission, or null if it may go ahead. */
export function guardSubmission(startedAt: number): "too-fast" | "cooldown" | null {
  if (Date.now() - startedAt < MIN_FILL_MS) return "too-fast";
  try {
    const last = Number(window.sessionStorage.getItem(KEY) ?? 0);
    if (Date.now() - last < COOLDOWN_MS) return "cooldown";
  } catch {
    /* storage blocked — allow */
  }
  return null;
}

export function markSubmitted() {
  try {
    window.sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    /* ignore */
  }
}

export const COOLDOWN_MESSAGE = "You just sent a form — please wait 30 seconds before sending another.";
