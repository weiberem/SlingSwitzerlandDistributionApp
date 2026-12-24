import type { Metadata } from "next";
import { SITE_NAME } from "@/config/site";
import { localeNames, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { inter } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `404 | ${SITE_NAME}`,
  robots: { index: false },
};

export default async function GlobalNotFound() {
  const texts = await Promise.all(
    locales.map(async (lang) => ({
      lang,
      title: (await getDictionary(lang)).ui.notFoundTitle,
    })),
  );

  return (
    <html lang="de-CH" className={`${inter.variable} h-full`}>
      <body className="flex min-h-full items-center font-sans antialiased">
        <main className="mx-auto w-full max-w-xl px-6 py-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/sling-aircraft-switzerland.svg"
            alt={SITE_NAME}
            width={231}
            height={120}
          />
          <h1 className="mt-10 text-6xl font-bold text-accent">404</h1>
          <ul className="mt-6 space-y-4">
            {texts.map(({ lang, title }) => (
              <li key={lang} lang={lang} className="text-lg text-white">
                {title}.{" "}
                <a href={`/${lang}`} className="text-accent underline">
                  {localeNames[lang]}
                </a>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  );
}
