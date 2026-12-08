import type { ContactInput, FieldErrors } from "@/types";

/** Hidden schema value retained for the existing database; not shown in the form. */
export const CONTACT_TOPICS = ["Other"] as const;

export const LIMITS = {
  name: 100,
  email: 160,
  phone: 30,
  vehicle: 120,
  message: 2000,
  minMessage: 10,
} as const;

/** Minimum milliseconds between form render and submit (bots submit instantly). */
export const MIN_FILL_TIME_MS = 2500;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
const PHONE_RE = /^[+()\-.\s\d]{7,30}$/;
// Strip ASCII control chars except tab/newline/carriage return.
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(CONTROL_RE, "").trim().slice(0, max);
}

export function normalizeContact(raw: Record<string, unknown>): ContactInput {
  return {
    name: clean(raw.name, LIMITS.name),
    email: clean(raw.email, LIMITS.email).toLowerCase(),
    phone: clean(raw.phone, LIMITS.phone),
    topic: "Other",
    vehicle: "",
    message: clean(raw.message, LIMITS.message),
  };
}

export function validateContact(input: ContactInput): FieldErrors {
  const errors: FieldErrors = {};

  if (input.name.length < 2) errors.name = "Please enter your name.";

  if (input.phone && !PHONE_RE.test(input.phone)) errors.phone = "Please enter a valid phone number.";
  else if (!input.phone) errors.phone = "Please enter your phone number.";

  if (input.email && !EMAIL_RE.test(input.email)) errors.email = "Please enter a valid email address.";

  if (input.message.length < LIMITS.minMessage)
    errors.message = `Please tell us a little more (at least ${LIMITS.minMessage} characters).`;

  const linkCount = (input.message.match(/https?:\/\//gi) ?? []).length;
  if (linkCount > 2) errors.message = "Please remove links from your message.";

  return errors;
}

export type SpamCheck = { honeypot: unknown; startedAt: unknown; now?: number };

/** Returns true when the submission looks automated. */
export function isLikelySpam({ honeypot, startedAt, now = Date.now() }: SpamCheck): boolean {
  if (typeof honeypot === "string" && honeypot.trim() !== "") return true;
  const started = typeof startedAt === "number" ? startedAt : Number(startedAt);
  if (!Number.isFinite(started)) return true;
  const elapsed = now - started;
  if (elapsed < MIN_FILL_TIME_MS) return true;
  if (elapsed > 1000 * 60 * 60 * 24) return true; // stale form (> 24h)
  return false;
}
