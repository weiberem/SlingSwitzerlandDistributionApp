import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isValidLocale, matchLocale } from "./i18n/config";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isValidLocale(pathname.split("/")[1])) return;

  const locale = matchLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  const response = NextResponse.redirect(url);
  // Die Weiterleitung hängt von der Browsersprache ab und darf nicht geteilt gecacht werden.
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = {
  // Alles ausser Next-Interna, API, Vercel-Interna und Dateien mit Endung.
  matcher: ["/((?!_next|_vercel|api|.*\\..*).*)"],
};
