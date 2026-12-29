import { Mail, MapPin, Plane, Users, Wrench } from "lucide-react";
import ContactForm from "@/components/home/ContactForm";
import SectionHeading from "@/components/ui/SectionHeading";
import { buttonClasses } from "@/components/ui/Button";
import { CONTACT_EMAIL, LOCATIONS } from "@/config/site";
import { aircraft } from "@/data/aircraft";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const cardClass =
  "surface-card rounded-2xl border border-neutral-800 bg-neutral-900 p-6";

export default function ContactSection({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary;
}) {
  const t = dict.home;
  const tc = dict.contact;
  const teaser = dict.contactTeaser;
  const hours = [
    { day: tc.monFri, time: "08:00 – 18:00" },
    { day: tc.sat, time: tc.byAppointment },
    { day: tc.sun, time: tc.closed },
  ];
  const services = [
    { icon: Plane, title: teaser.testflight, text: teaser.testflightDesc },
    { icon: Users, title: teaser.consulting, text: teaser.consultingDesc },
    { icon: Wrench, title: teaser.fullService, text: teaser.fullServiceDesc },
  ];

  return (
    <section id="kontakt" className="bg-neutral-950 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={teaser.label}
          title={t.contactTitle}
          description={t.contactDescription}
        />

        <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-5">
          <div className="surface-card relative overflow-hidden rounded-2xl border border-neutral-800 border-t-brand-600 bg-neutral-900 p-5 sm:p-8 lg:col-span-3">
            <ContactForm
              lang={lang}
              t={tc}
              form={dict.form}
              modelLabel={t.aircraftModel}
              noModelLabel={t.noSpecificModel}
              models={aircraft.map(({ id, name }) => ({ id, name }))}
              subjects={{
                purchase: tc.purchase,
                testflight: tc.testflight,
                configurator: tc.configDiscuss,
                "kit-support": t.kitSupport,
                service: tc.serviceInquiry,
                parts: tc.parts,
                other: tc.other,
              }}
            />
          </div>

          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white">
              <h3 className="mb-2 text-lg font-bold">{tc.bookTestflight}</h3>
              <p className="mb-5 leading-relaxed text-white/95">
                {t.bookTestflightDesc}
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(tc.testflight)}`}
                className={buttonClasses({ variant: "white", size: "sm" })}
              >
                <Plane aria-hidden="true" className="h-4 w-4" />
                {t.sendInquiry}
              </a>
            </div>

            <div className={cardClass}>
              <h3 className="mb-4 font-bold text-white">{tc.contactData}</h3>
              <ul className="space-y-4">
                {LOCATIONS.map((location) => (
                  <li key={location.city} className="flex items-start gap-3">
                    <MapPin
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    />
                    <span className="text-neutral-200">
                      <span className="block text-sm text-neutral-400">
                        {t.airfield} {location.airfield}
                      </span>
                      {location.street}, {location.zip} {location.city}
                    </span>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="flex items-start gap-3 text-neutral-200 transition-colors hover:text-white"
                  >
                    <Mail
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    />
                    <span>
                      <span className="block text-sm text-neutral-400">
                        {tc.email}
                      </span>
                      <span className="underline underline-offset-4">
                        {CONTACT_EMAIL}
                      </span>
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            <div className={cardClass}>
              <h3 className="mb-4 font-bold text-white">{tc.availability}</h3>
              <dl className="space-y-2.5">
                {hours.map(({ day, time }) => (
                  <div key={day} className="flex justify-between gap-4">
                    <dt className="text-neutral-400">{day}</dt>
                    <dd className="text-right text-neutral-200">{time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <ul className={`${cardClass} space-y-5`}>
              {services.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-start gap-3">
                  <Icon
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  />
                  <span>
                    <strong className="block font-semibold text-white">
                      {title}
                    </strong>
                    <span className="text-sm text-neutral-300">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
