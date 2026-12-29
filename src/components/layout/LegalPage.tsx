import {
  CONTACT_EMAIL,
  CONTACT_PERSON,
  LOCATIONS,
  SITE_NAME,
} from "@/config/site";
import { LEGAL_UPDATED, type LegalDocument } from "@/content/legal";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export default function LegalPage({
  doc,
  lang,
  dict,
  showAllLocations = false,
}: {
  doc: LegalDocument;
  lang: Locale;
  dict: Dictionary;
  showAllLocations?: boolean;
}) {
  const updated = new Intl.DateTimeFormat(`${lang}-CH`, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(LEGAL_UPDATED));

  return (
    <article className="mx-auto w-full max-w-3xl px-4 pb-24 pt-36 sm:px-6 lg:pt-44">
      <h1 className="text-3xl font-bold tracking-tight text-white hyphens-auto sm:text-5xl">
        {doc.title}
      </h1>

      <address className="mt-10 grid gap-6 rounded-2xl border border-neutral-800 bg-neutral-900 p-6 not-italic leading-relaxed text-neutral-300 sm:grid-cols-2">
        {(showAllLocations ? LOCATIONS : LOCATIONS.slice(0, 1)).map(
          (location, index) => (
            <p key={location.city}>
              <strong className="font-semibold text-white">{SITE_NAME}</strong>
              <br />
              {index === 0 && (
                <>
                  {CONTACT_PERSON}
                  <br />
                </>
              )}
              {location.street}
              <br />
              {location.zip} {location.city}
            </p>
          ),
        )}
        <p className="sm:col-span-2">
          {dict.contact.email}:{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-accent underline underline-offset-4 hover:text-white"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </address>

      {doc.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="text-xl font-bold text-white">{section.heading}</h2>
          {section.paragraphs.map((text) => (
            <p key={text} className="mt-3 leading-relaxed text-neutral-300">
              {text}
            </p>
          ))}
        </section>
      ))}

      <p className="mt-12 text-sm text-neutral-400">
        {dict.ui.updated}: {updated}
      </p>
    </article>
  );
}
