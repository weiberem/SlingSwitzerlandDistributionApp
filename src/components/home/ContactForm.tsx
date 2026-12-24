"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle, Mail, Send } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { CONTACT_EMAIL } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LIMITS, SUBJECTS, type ContactError } from "@/lib/contact";

const inputClass =
  "w-full rounded-lg border border-neutral-500 bg-neutral-800 px-4 py-3 text-base text-white placeholder-neutral-400 outline-none transition-colors focus:border-white focus:ring-2 focus:ring-white/30 user-invalid:border-accent";

function Field({
  id,
  label,
  required,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-neutral-200"
      >
        {label}
        {required && " *"}
      </label>
      {children}
    </div>
  );
}

type Status =
  | { state: "idle" | "sending" | "sent" }
  | { state: "error"; error: ContactError; mailto: string };

export default function ContactForm({
  lang,
  t,
  subjects,
  form,
  modelLabel,
  noModelLabel,
  models,
}: {
  lang: Locale;
  t: Dictionary["contact"];
  subjects: Record<(typeof SUBJECTS)[number], string>;
  form: Dictionary["form"];
  modelLabel: string;
  noModelLabel: string;
  models: { id: string; name: string }[];
}) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const resultRef = useRef<HTMLDivElement>(null);
  const sending = status.state === "sending";

  const finish = (next: Status) => {
    setStatus(next);
    // Ergebnis ankündigen und in den sichtbaren Bereich holen.
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(event.currentTarget);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const subject = text("subject") as (typeof SUBJECTS)[number];
    const modelName = models.find((m) => m.id === text("model"))?.name;

    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      [subjects[subject], modelName].filter(Boolean).join(" – "),
    )}&body=${encodeURIComponent(
      [
        text("message"),
        "",
        `${text("firstName")} ${text("lastName")}`,
        text("email"),
        text("phone"),
      ].join("\r\n"),
    )}`;

    setStatus({ state: "sending" });
    let error: ContactError = "send_failed";
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: text("firstName"),
          lastName: text("lastName"),
          email: text("email"),
          phone: text("phone"),
          subject,
          model: text("model"),
          message: text("message"),
          consent: data.get("consent") === "on",
          reference: text("reference"),
          lang,
        }),
        signal: AbortSignal.timeout(35_000),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        error?: ContactError;
      };
      if (response.ok && result.ok) return finish({ state: "sent" });
      if (result.error) error = result.error;
    } catch {
      // Netzwerkfehler oder Zeitüberschreitung: wie ein fehlgeschlagener Versand behandeln.
    }
    finish({ state: "error", error, mailto });
  };

  if (status.state === "sent") {
    return (
      <div
        ref={resultRef}
        tabIndex={-1}
        role="status"
        className="py-12 text-center outline-none"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-900/40">
          <CheckCircle aria-hidden="true" className="h-8 w-8 text-green-400" />
        </div>
        <h3 className="mb-2 text-2xl font-bold text-white">{t.sent}</h3>
        <p className="mx-auto max-w-md text-neutral-300">{t.sentDesc}</p>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="mt-6 cursor-pointer py-2 text-sm font-medium text-accent hover:text-white"
        >
          {t.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <>
      <h3 className="text-2xl font-bold text-white">{t.form}</h3>
      <p className="mb-6 mt-1 text-sm text-neutral-400">{form.required}</p>
      <noscript>
        <p className="mb-6 rounded-lg border border-accent p-4 text-neutral-200">
          {form.noscript} {CONTACT_EMAIL}.
        </p>
      </noscript>

      <form
        onSubmit={handleSubmit}
        method="post"
        action="/api/contact"
        className="space-y-5"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field id="firstName" label={t.firstName} required>
            <input
              id="firstName"
              name="firstName"
              type="text"
              required
              autoComplete="given-name"
              maxLength={LIMITS.firstName}
              className={inputClass}
            />
          </Field>
          <Field id="lastName" label={t.lastName} required>
            <input
              id="lastName"
              name="lastName"
              type="text"
              required
              autoComplete="family-name"
              maxLength={LIMITS.lastName}
              className={inputClass}
            />
          </Field>
          <Field id="email" label={t.email} required>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              maxLength={LIMITS.email}
              className={inputClass}
            />
          </Field>
          <Field id="phone" label={t.phone}>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={LIMITS.phone}
              className={inputClass}
            />
          </Field>
          <Field id="subject" label={t.subject} required>
            <select
              id="subject"
              name="subject"
              required
              defaultValue=""
              className={inputClass}
            >
              <option value="" disabled>
                {t.selectSubject}
              </option>
              {SUBJECTS.map((key) => (
                <option key={key} value={key}>
                  {subjects[key]}
                </option>
              ))}
            </select>
          </Field>
          <Field id="model" label={modelLabel}>
            <select
              id="model"
              name="model"
              defaultValue=""
              className={inputClass}
            >
              <option value="">{noModelLabel}</option>
              {models.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.name}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field id="message" label={t.message} required>
          <textarea
            id="message"
            name="message"
            required
            rows={6}
            maxLength={LIMITS.message}
            placeholder={t.messagePlaceholder}
            className={`${inputClass} resize-y`}
          />
        </Field>

        {/* Honeypot gegen Spam-Bots, für Menschen unsichtbar */}
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <label htmlFor="reference">Reference</label>
          <input
            id="reference"
            name="reference"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            required
            id="consent"
            name="consent"
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-brand-600"
          />
          <label htmlFor="consent" className="text-sm text-neutral-300">
            {form.consentBefore}
            <Link
              href={`/${lang}/datenschutz`}
              target="_blank"
              className="text-accent underline underline-offset-4 hover:text-white"
            >
              {form.consentLink}
            </Link>
            {form.consentAfter} *
          </label>
        </div>

        {status.state === "error" && (
          <div
            ref={resultRef}
            tabIndex={-1}
            role="alert"
            className="rounded-lg border border-accent bg-brand-950/60 p-5 outline-none"
          >
            <p className="flex items-center gap-2 font-semibold text-white">
              <AlertCircle
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-accent"
              />
              {form.errorTitle}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-200">
              {status.error === "invalid"
                ? form.errorInvalid
                : status.error === "rate_limited"
                  ? form.errorRateLimited
                  : form.errorSend}
            </p>
            {status.error !== "invalid" && (
              <a
                href={status.mailto}
                className={buttonClasses({
                  variant: "white",
                  size: "sm",
                  className: "mt-4",
                })}
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
                {form.emailInstead}
              </a>
            )}
          </div>
        )}

        <button
          type="submit"
          aria-disabled={sending}
          className={buttonClasses({
            size: "lg",
            className: `w-full cursor-pointer sm:w-auto ${sending ? "opacity-60" : ""}`,
          })}
        >
          <Send aria-hidden="true" className="h-4 w-4" />
          {sending ? form.sending : t.send}
        </button>
      </form>
    </>
  );
}
