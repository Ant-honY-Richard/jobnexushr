import { COOLDOWN_MESSAGE, guardSubmission, markSubmitted } from "@/lib/form-guard";
import { deliver, sendSubmissionEmail } from "@/lib/emailjs";

/**
 * Shared client-side delivery for employer enquiry forms (ContactForm, QuickEnquiry).
 * One path for every lead: honeypot + timing/cooldown guard → EmailJS and the server action side by side
 * (`deliver`: success if either works) → cooldown marked.
 */

export { COOLDOWN_MESSAGE };

/** "drop" = bot (honeypot filled or filled faster than a person can) → pretend it worked; "cooldown" = show COOLDOWN_MESSAGE. */
export function precheckSubmission(formData: FormData, startedAt: number): "drop" | "cooldown" | null {
  if (String(formData.get("website") ?? "")) return "drop";
  const guard = guardSubmission(startedAt || Date.now());
  if (guard === "too-fast") return "drop";
  if (guard === "cooldown") return "cooldown";
  return null;
}

/** Emails the submission and saves it through the server action; throws only if both fail. */
export async function sendEnquiry(email: Parameters<typeof sendSubmissionEmail>[0], save: () => Promise<unknown>) {
  await deliver(() => sendSubmissionEmail(email), save);
  markSubmitted();
}
