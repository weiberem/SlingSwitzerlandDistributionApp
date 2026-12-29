import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPage from "@/components/layout/LegalPage";
import { imprint } from "@/content/legal";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const { title, description } = imprint[lang];
  return pageMetadata(lang, "/impressum", title, description);
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  return <LegalPage doc={imprint[lang]} lang={lang} dict={dict} showAllLocations />;
}
