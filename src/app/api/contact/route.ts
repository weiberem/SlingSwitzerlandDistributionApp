import nodemailer from "nodemailer";
import { CONTACT_EMAIL, SITE_NAME } from "@/config/site";
import { aircraft } from "@/data/aircraft";
import { locales } from "@/i18n/config";
import {
  parseContactRequest,
  type ContactError,
  type Subject,
} from "@/lib/contact";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_BODY_BYTES = 40_000;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

const SUBJECT_LABELS: Record<Subject, string> = {
  purchase: "Kaufinteresse / Beratung",
  testflight: "Probeflug",
  configurator: "Konfiguration besprechen",
  "kit-support": "Kit-Bau Unterstützung",
  service: "Service & Wartung",
  parts: "Ersatzteile",
  other: "Sonstiges",
};

// Bremst einfache Formular-Spammer. Der Zähler gilt pro Server-Instanz und ist
// damit kein vollständiger Schutz; Honeypot und Origin-Prüfung ergänzen ihn.
const hits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t > RATE_WINDOW_MS)) hits.delete(k);
    }
    if (hits.size > 5000) hits.clear();
  }
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) return true;
  recent.push(now);
  hits.set(key, recent);
  return false;
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function fail(status: number, error: ContactError, fields?: string[]) {
  return Response.json(
    { ok: false, error, ...(fields ? { fields } : {}) },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail(403, "forbidden");
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return fail(415, "invalid");
  }
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return fail(413, "too_large");
  }
  const raw = await request.text();
  if (Buffer.byteLength(raw) > MAX_BODY_BYTES) return fail(413, "too_large");

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, "invalid");
  }

  // Honeypot: Menschen sehen das Feld nicht, Bots füllen es aus.
  if ((body as { reference?: unknown } | null)?.reference) {
    return fail(400, "invalid");
  }

  const parsed = parseContactRequest(
    body,
    aircraft.map((a) => a.id),
    locales,
  );
  if (!parsed.ok) return fail(400, "invalid", parsed.fields);

  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("[contact] SMTP_HOST, SMTP_USER oder SMTP_PASS fehlt");
    return fail(503, "not_configured");
  }

  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown";
  if (isRateLimited(ip)) return fail(429, "rate_limited");

  const data = parsed.data;
  const name = `${data.firstName} ${data.lastName}`;
  const model = aircraft.find((a) => a.id === data.model)?.name;
  const port = Number(process.env.SMTP_PORT) || 465;

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: true,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 8_000,
      greetingTimeout: 8_000,
      socketTimeout: 12_000,
    });
    await transport.sendMail({
      from: { name: `${SITE_NAME} Website`, address: SMTP_USER },
      to: process.env.CONTACT_TO || CONTACT_EMAIL,
      replyTo: { name, address: data.email },
      subject: `Website-Anfrage: ${SUBJECT_LABELS[data.subject]}${model ? ` (${model})` : ""} – ${name}`,
      text: [
        `Betreff:  ${SUBJECT_LABELS[data.subject]}`,
        `Modell:   ${model ?? "–"}`,
        `Name:     ${name}`,
        `E-Mail:   ${data.email}`,
        `Telefon:  ${data.phone || "–"}`,
        `Sprache:  ${data.lang.toUpperCase()}`,
        "",
        data.message,
        "",
        "--",
        "Gesendet über das Kontaktformular der Website. Antworten gehen direkt an die anfragende Person.",
      ].join("\n"),
      disableFileAccess: true,
      disableUrlAccess: true,
    });
  } catch (error) {
    // Bewusst ohne Personendaten protokollieren.
    console.error(
      "[contact] Versand fehlgeschlagen:",
      (error as { code?: string }).code ?? "unbekannt",
    );
    return fail(502, "send_failed");
  }

  return Response.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
}
