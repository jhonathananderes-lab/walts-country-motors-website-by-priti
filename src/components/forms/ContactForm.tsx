import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { business } from "@/data/business";
import { LIMITS, normalizeContact, validateContact } from "@/lib/validation";
import type { ContactInput, FieldErrors } from "@/types";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; reference: string }
  | { state: "error"; message: string };

export function ContactForm() {
  const startedAt = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const input: ContactInput = normalizeContact(data);
    const fieldErrors = validateContact(input);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length) {
      const first = Object.keys(fieldErrors)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus({ state: "submitting" });
    try {
      // Point this at the deployed backend (or a HighLevel workflow webhook) with
      // VITE_CONTACT_ENDPOINT. Defaults to the original API path when a compatible
      // server is present.
      const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || "/api/contact";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, company: data.company ?? "", startedAt: startedAt.current }),
      });
      const json = (await res.json().catch(() => null)) as
        | { ok: true; reference: string }
        | { ok: false; error: string; errors?: FieldErrors }
        | null;
      if (res.ok && json && json.ok) {
        setStatus({ state: "success", reference: json.reference });
        form.reset();
        return;
      }
      if (json && !json.ok && json.errors) setErrors(json.errors);
      setStatus({
        state: "error",
        message: json && !json.ok ? json.error : `Something went wrong. Please call ${business.phone.display}.`,
      });
    } catch {
      setStatus({ state: "error", message: `Network error. Please try again or call ${business.phone.display}.` });
    }
  };

  if (status.state === "success") {
    return (
      <div role="status" className="flex min-h-[28rem] flex-col justify-center border-t border-line pt-10">
        <span className="flex size-12 items-center justify-center border border-accent text-accent">
          <Check aria-hidden="true" className="size-5" strokeWidth={1.5} />
        </span>
        <h3 className="mt-8 text-3xl font-light tracking-tight uppercase">Message received.</h3>
        <p className="mt-4 max-w-md leading-relaxed text-mute">
          Thank you — your inquiry has been recorded under reference <strong className="text-bone">{status.reference}</strong>.
          We&apos;ll be in touch during business hours. For anything urgent, call{" "}
          <a className="link-line text-bone" href={business.phone.href}>
            {business.phone.display}
          </a>
          .
        </p>
        <button type="button" className="link-line mt-8 self-start text-sm text-bone" onClick={() => setStatus({ state: "idle" })}>
          Send another message
        </button>
      </div>
    );
  }

  const field = (name: keyof ContactInput) => ({
    id: `contact-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  const label = "eyebrow block";
  const errorClass = "mt-2 text-xs text-gold-light";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-8" aria-describedby="contact-form-note">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={label}>
            Name *
          </label>
          <input {...field("name")} className="field" autoComplete="name" maxLength={LIMITS.name} required />
          {errors.name ? <p id="contact-name-error" className={errorClass}>{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="contact-phone" className={label}>
            Phone Number *
          </label>
          <input {...field("phone")} type="tel" className="field" autoComplete="tel" maxLength={LIMITS.phone} required />
          {errors.phone ? <p id="contact-phone-error" className={errorClass}>{errors.phone}</p> : null}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-email" className={label}>
            Email (Optional)
          </label>
          <input {...field("email")} type="email" className="field" autoComplete="email" maxLength={LIMITS.email} />
          {errors.email ? <p id="contact-email-error" className={errorClass}>{errors.email}</p> : null}
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className={label}>
          How can we help you? *
        </label>
        <textarea {...field("message")} rows={5} className="field resize-y" maxLength={LIMITS.message} required />
        {errors.message ? <p id="contact-message-error" className={errorClass}>{errors.message}</p> : null}
      </div>

      {/* Hidden schema fields: preserved for the existing database, never shown to visitors. */}
      <input type="hidden" name="topic" value="Other" />
      <input type="hidden" name="vehicle" value="" />

      {/* Honeypot — hidden from people and assistive tech, attractive to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status.state === "error" ? (
        <p role="alert" className="border-l border-accent pl-4 text-sm text-gold-light">
          {status.message}
        </p>
      ) : null}

      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p id="contact-form-note" className="max-w-xs text-xs leading-relaxed text-mute">
          We use your details only to respond to this inquiry. Prefer to talk? Call {business.phone.display}.
        </p>
        <button type="submit" className="btn btn-solid group" disabled={status.state === "submitting"}>
          <span>{status.state === "submitting" ? "Sending…" : "Send message"}</span>
          {status.state === "submitting" ? (
            <LoaderCircle aria-hidden="true" className="size-3.5 animate-spin" />
          ) : (
            <ArrowRight aria-hidden="true" className="btn-arrow size-3.5" strokeWidth={1.5} />
          )}
        </button>
      </div>
    </form>
  );
}
