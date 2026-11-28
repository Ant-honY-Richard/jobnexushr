"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { track } from "@/lib/track";
import { CONTACT } from "@/lib/site";
import { COOLDOWN_MESSAGE, precheckSubmission, sendEnquiry } from "@/lib/submit-enquiry";
import { HEADCOUNT, HIRING_NEEDS, NEED_BY_SERVICE, needForService } from "@/lib/enquiry-options";
import { submitQuickEnquiry } from "@/app/actions/contact";
import { ConsentCheckbox, consentRecord } from "@/components/ConsentCheckbox";
import { PHONE_HINT, isValidPhone } from "@/lib/phone";

type Errors = Partial<Record<"name" | "company" | "phone" | "email" | "consent", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELD =
  "block w-full rounded-xl border bg-white px-4 py-3.5 text-[16px] text-ink outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-ink/40 focus:border-green focus:shadow-[0_0_0_4px_rgba(14,149,106,0.16)] md:text-[15px]";

/** Service slug for a need label (analytics only ever gets this slug, never typed text). */
const serviceForNeed = (need: string) => Object.entries(NEED_BY_SERVICE).find(([, v]) => v === need)?.[0] ?? "not_sure";

/**
 * Short employer enquiry for service and industry pages. Same delivery path as the /contact form
 * (EmailJS + server action via lib/submit-enquiry), same honeypot, timing guard and cooldown.
 */
export function QuickEnquiryForm({ service, page }: { service?: string; page: string }) {
  const uid = useId().replace(/:/g, "");
  const idOf = (k: string) => `qe-${uid}-${k}`;
  const [errors, setErrors] = useState<Errors>({});
  const [sendError, setSendError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const startedAt = useRef(0);
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const initialNeed = needForService(service) ?? "";

  const currentService = () => {
    const need = String(new FormData(formRef.current ?? undefined).get("need") ?? "");
    return need ? serviceForNeed(need) : service || "not_sure";
  };

  function onFocus() {
    startedAt.current ||= Date.now();
    if (started.current) return;
    started.current = true;
    track("employer_form_start", { form: "quick_enquiry", service: service || "none" });
  }

  function validate(fd: FormData): Errors {
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const e: Errors = {};
    if (!v("name")) e.name = "Please enter your name.";
    if (!v("company")) e.company = "Please enter your company name.";
    if (!v("phone")) e.phone = "Please enter a phone number we can call.";
    else if (!isValidPhone(v("phone"))) e.phone = `Please check the phone number — ${PHONE_HINT}.`;
    if (v("email") && !EMAIL_RE.test(v("email"))) e.email = "That email address doesn't look right.";
    if (!fd.get("consent")) e.consent = "Please tick the box so we can use these details to reply.";
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setSendError(null);
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const found = validate(fd);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`#${idOf(first)}`)?.focus();
      return;
    }
    const check = precheckSubmission(fd, startedAt.current);
    if (check === "drop") return setSent(true);
    if (check === "cooldown") return setSendError(COOLDOWN_MESSAGE);

    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const svc = currentService();
    fd.set("page", page);
    setPending(true);
    try {
      await sendEnquiry(
        {
          formType: "quick enquiry",
          name: v("name"),
          replyTo: v("email"),
          fields: {
            "Inquiry type": "I'm hiring (quick enquiry)",
            Page: page,
            Name: v("name"),
            Company: v("company"),
            Phone: v("phone"),
            Email: v("email"),
            "Hiring need": v("need"),
            Headcount: v("headcount"),
            Message: v("message"),
            Consent: consentRecord(),
          },
        },
        () => submitQuickEnquiry(fd)
      );
      setSent(true);
      track("employer_form_submit", { form: "quick_enquiry", service: svc });
      track("generate_lead", { form: "quick_enquiry", inquiry_type: "employer", service: svc });
    } catch (err) {
      console.error(err);
      setSendError("Your enquiry didn't go through. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div role="status" className="flex min-h-[420px] flex-col justify-center bg-white p-8 text-center sm:p-12">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green text-white">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M5 12.5 10 17l9-10" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="editorial mt-6 text-[1.9rem] leading-tight tracking-[-0.03em] text-ink">Thank you — we have it.</h3>
        <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-ink/75">
          A person at Job Nexus HR will reply within one business day to understand the roles.
        </p>
      </div>
    );
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${idOf(k)}-error`} className="mt-1.5 text-[13px] font-medium text-red-800">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Errors) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${idOf(k)}-error` : undefined,
  });
  const border = (k: keyof Errors) => (errors[k] ? "border-red-700/60" : "border-ink/15");

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      onFocus={onFocus}
      onInput={onFocus}
      aria-label="Quick employer enquiry"
      className="bg-white p-6 sm:p-8 lg:p-10"
    >
      {/* Honeypot: hidden from people; bots that fill it are dropped silently */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <div>
          <Label htmlFor={idOf("name")}>Your name</Label>
          <input id={idOf("name")} name="name" autoComplete="name" maxLength={200} className={`${FIELD} ${border("name")}`} {...a11y("name")} />
          {err("name")}
        </div>
        <div>
          <Label htmlFor={idOf("company")}>Company</Label>
          <input id={idOf("company")} name="company" autoComplete="organization" maxLength={200} className={`${FIELD} ${border("company")}`} {...a11y("company")} />
          {err("company")}
        </div>
        <div>
          <Label htmlFor={idOf("phone")}>Phone</Label>
          <input id={idOf("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} className={`${FIELD} ${border("phone")}`} {...a11y("phone")} />
          {err("phone")}
        </div>
        <div>
          <Label htmlFor={idOf("email")} optional>
            Work email
          </Label>
          <input id={idOf("email")} name="email" type="email" autoComplete="email" maxLength={200} className={`${FIELD} ${border("email")}`} {...a11y("email")} />
          {err("email")}
        </div>
        <div>
          <Label htmlFor={idOf("need")} optional>
            What do you need
          </Label>
          <div className="relative">
            <select id={idOf("need")} name="need" defaultValue={initialNeed} className={`${FIELD} cursor-pointer appearance-none pr-10 border-ink/15`}>
              <option value="">Choose one</option>
              {HIRING_NEEDS.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
            <Chevron />
          </div>
        </div>
        <div>
          <Label htmlFor={idOf("headcount")} optional>
            How many people
          </Label>
          <div className="relative">
            <select id={idOf("headcount")} name="headcount" defaultValue="" className={`${FIELD} cursor-pointer appearance-none border-ink/15 pr-10`}>
              <option value="">Choose a range</option>
              {HEADCOUNT.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
            <Chevron />
          </div>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor={idOf("message")} optional>
            Anything else we should know
          </Label>
          <textarea
            id={idOf("message")}
            name="message"
            rows={3}
            maxLength={3000}
            placeholder="Roles, locations, shifts, when you need people to start…"
            className={`${FIELD} resize-y border-ink/15 leading-relaxed`}
          />
        </div>
      </div>

      <div className="mt-6">
        <ConsentCheckbox id={idOf("consent")} purpose="reply to my enquiry and discuss my requirement" />
        {err("consent")}
      </div>

      {sendError && (
        <p role="alert" className="mt-5 rounded-xl border border-red-700/30 bg-red-700/5 px-4 py-3 text-[14px] text-red-800">
          {sendError} If it keeps failing, call{" "}
          <a href={`tel:${CONTACT.tel}`} className="underline">
            {CONTACT.phone}
          </a>{" "}
          or email{" "}
          <a href={`mailto:${CONTACT.email}`} className="underline">
            {CONTACT.email}
          </a>
          .
        </p>
      )}
      {Object.keys(errors).length > 0 && (
        <p role="alert" className="sr-only">
          Please fix {Object.keys(errors).length === 1 ? "the highlighted field" : `the ${Object.keys(errors).length} highlighted fields`}.
        </p>
      )}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={pending}
          aria-busy={pending}
          data-cursor="cta"
          className="group inline-flex min-h-12 items-center justify-center gap-4 border border-ink bg-ink px-6 py-4 text-[15px] font-medium text-off-white transition-colors duration-500 hover:border-green hover:bg-green hover:text-ink disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send enquiry"} <span className="btn-arrow">→</span>
        </button>
        <p className="text-[13px] text-muted">
          Prefer to talk?{" "}
          <a href={`tel:${CONTACT.tel}`} className="font-medium text-ink underline underline-offset-2 hover:text-green">
            {CONTACT.phone}
          </a>
          {" · "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-green">
            Privacy
          </Link>
        </p>
      </div>
    </form>
  );
}

function Label({ htmlFor, children, optional }: { htmlFor: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] font-semibold text-ink/85">
      {children}
      {optional ? <span className="font-normal text-muted"> (optional)</span> : <span className="text-dark-green"> *</span>}
    </label>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 12 12" className="pointer-events-none absolute right-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink/60" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
