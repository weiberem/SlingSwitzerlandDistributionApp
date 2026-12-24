import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ExternalLink from "@/components/ui/ExternalLink";
import SectionHeading from "@/components/ui/SectionHeading";
import { buttonClasses } from "@/components/ui/Button";
import { LINKS } from "@/config/site";
import { aircraft } from "@/data/aircraft";
import type { Dictionary } from "@/i18n/dictionaries";

const number = new Intl.NumberFormat("de-CH");

export default function AircraftSection({ dict }: { dict: Dictionary }) {
  const { cards, home, ui } = dict;

  return (
    <section id="flugzeuge" className="bg-neutral-950 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={dict.aircraft.label}
          title={dict.aircraft.title}
          description={dict.aircraft.description}
        />

        <div className="mt-14 space-y-8">
          {aircraft.map((plane) => (
            <article
              key={plane.id}
              id={plane.id}
              className="reveal surface-card group relative scroll-mt-8 overflow-hidden rounded-2xl border border-neutral-800 border-t-brand-600 bg-neutral-900 transition-colors hover:border-brand-600"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-60 overflow-hidden sm:h-80 lg:h-auto lg:min-h-[380px]">
                  <Image
                    src={plane.image}
                    alt={plane.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                  <h3 className="text-2xl font-bold text-white sm:text-3xl">
                    {/* after: macht die ganze Karte klickbar */}
                    <ExternalLink
                      href={plane.externalUrl}
                      newTabLabel={ui.newTab}
                      className="after:absolute after:inset-0 after:content-['']"
                    >
                      {plane.name}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="ml-1.5 inline h-5 w-5 text-neutral-400 transition-colors group-hover:text-accent"
                      />
                    </ExternalLink>
                  </h3>
                  <p className="mt-2 text-base font-medium text-accent">
                    {cards.taglines[plane.id]}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {plane.quickSpecs.map((spec) => (
                      <div
                        key={spec.key}
                        className="flex flex-col rounded-lg bg-neutral-800/60 px-3 py-3"
                      >
                        <dt className="text-xs text-neutral-300 sm:text-sm">
                          {cards[spec.key]}
                        </dt>
                        <dd className="mt-0.5 text-xl font-bold tabular-nums text-white">
                          {number.format(spec.value)}
                          {spec.unit && (
                            <span className="ml-1 text-sm font-medium text-neutral-300">
                              {spec.unit}
                            </span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="relative z-10 mt-7 flex flex-wrap gap-3 self-start">
                    <ExternalLink
                      href={LINKS.configurator}
                      newTabLabel={ui.newTab}
                      className={buttonClasses({ size: "sm" })}
                    >
                      {home.configureNow}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </ExternalLink>
                    <ExternalLink
                      href={LINKS.manuals}
                      newTabLabel={ui.newTab}
                      className={buttonClasses({
                        variant: "outline",
                        size: "sm",
                      })}
                    >
                      {home.manuals}
                    </ExternalLink>
                    <ExternalLink
                      href={LINKS.kits}
                      newTabLabel={ui.newTab}
                      className={buttonClasses({
                        variant: "outline",
                        size: "sm",
                      })}
                    >
                      {home.buildGuide}
                    </ExternalLink>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
