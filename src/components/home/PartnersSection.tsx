import { ChevronRight } from "lucide-react";
import BulletList from "@/components/ui/BulletList";
import ExternalLink from "@/components/ui/ExternalLink";
import SectionHeading from "@/components/ui/SectionHeading";
import { LINKS } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";

export default function PartnersSection({ dict }: { dict: Dictionary }) {
  const t = dict.home;
  const partners = [
    {
      name: "Evolaris Aviation",
      role: t.evolarisRole,
      text: t.evolarisDescription,
      features: t.evolarisFeatures,
      href: LINKS.evolaris,
    },
    {
      name: "Midwest Panel Builders",
      role: t.midwestRole,
      text: t.midwestDescription,
      features: t.midwestFeatures,
      href: LINKS.midwest,
    },
  ];

  return (
    <section id="partner" className="bg-black py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={t.partnersLabel}
          title={t.partnersTitle}
          description={t.partnersDescription}
        />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="reveal surface-card flex flex-col items-start rounded-2xl border border-neutral-800 border-t-brand-600 bg-neutral-900 p-7 lg:p-8"
            >
              <h3 className="text-xl font-bold text-white">{partner.name}</h3>
              <p className="mb-4 mt-1 font-medium text-accent">
                {partner.role}
              </p>
              <p className="mb-5 leading-relaxed text-neutral-300">
                {partner.text}
              </p>
              <BulletList items={partner.features} />
              <div className="mt-auto pt-6">
                <ExternalLink
                  href={partner.href}
                  newTabLabel={dict.ui.newTab}
                  className="inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-accent transition-colors hover:text-white"
                >
                  {partner.href.replace("https://", "")}
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </ExternalLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
