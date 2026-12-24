import type { Metadata } from "next";
import { SITE_NAME } from "@/config/site";
import { locales, type Locale } from "@/i18n/config";

const ogLocales: Record<Locale, string> = {
  de: "de_CH",
  fr: "fr_CH",
  it: "it_CH",
};

/** Titel, Beschreibung, Canonical, Sprachalternativen und Vorschau für eine Seite. */
export function pageMetadata(
  lang: Locale,
  path: "" | `/${string}`,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [`${l}-CH`, `/${l}${path}`])),
        "x-default": path || "/",
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: ogLocales[lang],
      alternateLocale: locales
        .filter((l) => l !== lang)
        .map((l) => ogLocales[l]),
      url: `/${lang}${path}`,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
