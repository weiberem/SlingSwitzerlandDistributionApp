/** Gemeinsame Regeln für das Kontaktformular (Browser und Server). */
export const SUBJECTS = [
  "purchase",
  "testflight",
  "configurator",
  "kit-support",
  "service",
  "parts",
  "other",
] as const;
export type Subject = (typeof SUBJECTS)[number];

export const LIMITS = {
  firstName: 80,
  lastName: 80,
  email: 254,
  phone: 40,
  message: 5000,
} as const;

export interface ContactRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: Subject;
  model: string;
  message: string;
  consent: true;
  lang: string;
}

export type ContactError =
  | "invalid"
  | "forbidden"
  | "too_large"
  | "rate_limited"
  | "not_configured"
  | "send_failed";

const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

/** Einzeilige Felder: Steuerzeichen (auch Zeilenumbrüche) entfernen, damit nichts in Mail-Header gelangt. */
function line(value: unknown, max: number): string | null {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") return null;
  const clean = value.replace(/[\p{Cc}\p{Cf}\u2028\u2029]+/gu, " ").trim();
  return clean.length > max ? null : clean;
}

export function parseContactRequest(
  input: unknown,
  modelIds: readonly string[],
  langs: readonly string[],
): { ok: true; data: ContactRequest } | { ok: false; fields: string[] } {
  const body = (
    typeof input === "object" && input !== null ? input : {}
  ) as Record<string, unknown>;
  const fields: string[] = [];

  const firstName = line(body.firstName, LIMITS.firstName);
  const lastName = line(body.lastName, LIMITS.lastName);
  const email = line(body.email, LIMITS.email);
  const phone = line(body.phone, LIMITS.phone);
  const message =
    typeof body.message === "string"
      ? body.message.replace(/\r\n?/g, "\n").replace(/[^\P{Cc}\n\t]/gu, "").trim()
      : "";
  const subject = SUBJECTS.find((s) => s === body.subject);
  const model = body.model ? modelIds.find((id) => id === body.model) : "";
  const lang = langs.find((l) => l === body.lang);

  if (!firstName) fields.push("firstName");
  if (!lastName) fields.push("lastName");
  if (!email || !EMAIL.test(email)) fields.push("email");
  if (phone === null) fields.push("phone");
  if (!subject) fields.push("subject");
  if (model === undefined) fields.push("model");
  if (!message || message.length > LIMITS.message) fields.push("message");
  if (body.consent !== true) fields.push("consent");

  if (
    fields.length ||
    !firstName ||
    !lastName ||
    !email ||
    phone === null ||
    !subject ||
    model === undefined
  ) {
    return { ok: false, fields };
  }
  return {
    ok: true,
    data: {
      firstName,
      lastName,
      email,
      phone,
      subject,
      model,
      message,
      consent: true,
      lang: lang ?? "de",
    },
  };
}
