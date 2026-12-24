import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AircraftSection from "@/components/home/AircraftSection";
import BuildSection from "@/components/home/BuildSection";
import ConfiguratorSection from "@/components/home/ConfiguratorSection";
import ContactSection from "@/components/home/ContactSection";
import Hero from "@/components/home/Hero";
import PartnersSection from "@/components/home/PartnersSection";
import WhySection from "@/components/home/WhySection";
import {
  CONTACT_EMAIL,
  LINKS,
  LOCATIONS,
  SITE_NAME,
  SITE_URL,
} from "@/config/site";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const { meta } = await getDictionary(lang);
  return {
    ...pageMetadata(lang, "", meta.title, meta.description),
    title: { absolute: meta.title },
  };
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logos/sling-aircraft-switzerland.svg`,
    description: dict.meta.description,
    email: CONTACT_EMAIL,
    sameAs: [LINKS.instagram],
    address: LOCATIONS.map((location) => ({
      "@type": "PostalAddress",
      streetAddress: location.street,
      postalCode: location.zip,
      addressLocality: location.city,
      addressCountry: "CH",
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
        }}
      />
      <Hero dict={dict} />
      <AircraftSection dict={dict} />
      <WhySection t={dict.whySling} />
      <BuildSection dict={dict} />
      <ConfiguratorSection dict={dict} />
      <PartnersSection dict={dict} />
      <ContactSection lang={lang} dict={dict} />
    </>
  );
}
