"use server";

import { revalidatePath } from "next/cache";

/**
 * Server actions for employer/contact enquiries. Saved to `contact_submissions` when a database exists;
 * the client also emails every submission through EmailJS (`lib/submit-enquiry.ts`), and the visitor
 * sees success if either one works. `src/db` is imported lazily so builds never need DATABASE_URL.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: FormDataEntryValue | null, max: number): string | null {
  const v = typeof value === "string" ? value.trim().slice(0, max) : "";
  return v || null;
}

async function save(row: { name: string; email: string; phone: string | null; company: string | null; subject: string | null; message: string }) {
  const [{ db }, { contactSubmissions }] = await Promise.all([import("@/db"), import("@/db/schema")]);
  await db.insert(contactSubmissions).values(row);
}

/** /contact form: name, valid email and message required (unchanged behaviour). */
export async function submitContact(formData: FormData) {
  const name = clean(formData.get("name"), 200);
  const email = clean(formData.get("email"), 200);
  const message = clean(formData.get("message"), 5000);
  if (!name || !email || !message || !EMAIL_RE.test(email)) {
    throw new Error("Invalid submission");
  }
  await save({
    name,
    email,
    phone: clean(formData.get("phone"), 50),
    company: clean(formData.get("company"), 200),
    subject: clean(formData.get("subject"), 300),
    message,
  });
  revalidatePath("/contact");
}

/** QuickEnquiry (service and industry pages): name, company and phone required; email optional but must be valid. */
export async function submitQuickEnquiry(formData: FormData) {
  const name = clean(formData.get("name"), 200);
  const company = clean(formData.get("company"), 200);
  const phone = clean(formData.get("phone"), 50);
  const email = clean(formData.get("email"), 200);
  if (!name || !company || !phone || !/^[+\d][\d\s-]{6,19}$/.test(phone) || (email && !EMAIL_RE.test(email))) {
    throw new Error("Invalid submission");
  }
  const need = clean(formData.get("need"), 120);
  const headcount = clean(formData.get("headcount"), 60);
  const note = clean(formData.get("message"), 3000);
  const message = [need && `Need: ${need}`, headcount && `Headcount: ${headcount}`, note && `Message: ${note}`].filter(Boolean).join("\n");
  await save({
    name,
    email: email ?? "",
    phone,
    company,
    subject: `Quick enquiry — ${clean(formData.get("page"), 120) ?? "website"}`,
    message: message || "(no message)",
  });
}
