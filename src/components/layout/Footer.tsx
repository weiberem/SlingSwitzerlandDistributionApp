import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";
import ExternalLink from "@/components/ui/ExternalLink";
import { CONTACT_EMAIL, LINKS, LOCATIONS, SITE_NAME } from "@/config/site";
import { aircraft } from "@/data/aircraft";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const linkClass =
  "inline-block py-1.5 text-sm transition-colors hover:text-white hover:underline underline-offset-4";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
        {title}
      </h2>
      <ul>{children}</ul>
    </div>
  );
}

export default function Footer({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary;
}) {
  const internal = (href: string, label: string) => (
    <li key={label}>
      <Link href={`/${lang}${href}`} className={linkClass}>
        {label}
      </Link>
    </li>
  );

  return (
    <footer className="bg-black text-neutral-300">
      <div className="h-1 bg-gradient-to-r from-brand-700 via-brand-500 to-brand-700" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-neutral-800 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-12">
          <div>
            <Link href={`/${lang}`} className="mb-6 inline-block">
              <Image
                src="/logos/sling-aircraft-switzerland.svg"
                alt={SITE_NAME}
                width={850}
                height={442}
                unoptimized
                className="h-20 w-auto"
              />
            </Link>
            <p className="mb-6 max-w-sm text-sm leading-relaxed">
              {dict.footer.description}
            </p>
            <ul className="space-y-3 text-sm">
              {LOCATIONS.map((location) => (
                <li key={location.city} className="flex items-start gap-3">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  />
                  <span>
                    <span className="block text-neutral-400">
                      {dict.home.airfield} {location.airfield}
                    </span>
                    {location.street}, {location.zip} {location.city}
                  </span>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-3 py-1 transition-colors hover:text-white"
                >
                  <Mail
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-accent"
                  />
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <ExternalLink
                  href={LINKS.instagram}
                  newTabLabel={dict.ui.newTab}
                  className="flex items-center gap-3 py-1 transition-colors hover:text-white"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0 text-accent" />
                  @sling_aircraft_switzerland
                </ExternalLink>
              </li>
            </ul>
          </div>

          <Column title={dict.footer.aircraft}>
            {aircraft.map((plane) => internal(`#${plane.id}`, plane.name))}
            <li>
              <ExternalLink
                href={LINKS.configurator}
                newTabLabel={dict.ui.newTab}
                className={linkClass}
              >
                {dict.nav.configurator}
              </ExternalLink>
            </li>
          </Column>

          <Column title={dict.footer.company}>
            {internal("#ueber-uns", dict.footer.about)}
            {internal("#service", dict.footer.serviceAndMaintenance)}
            {internal("#kontakt", dict.nav.contact)}
          </Column>

          <Column title={dict.footer.legal}>
            {internal("/impressum", dict.footer.imprint)}
            {internal("/datenschutz", dict.footer.privacy)}
          </Column>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 py-8 text-center text-sm text-neutral-400 sm:flex-row sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {SITE_NAME}. {dict.footer.rights}
          </p>
          <p>{dict.footer.dealerOf} The Airplane Factory (TAF)</p>
        </div>
      </div>
    </footer>
  );
}
