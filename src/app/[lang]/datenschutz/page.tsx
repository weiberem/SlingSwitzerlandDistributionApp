import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPage from "@/components/layout/LegalPage";
import { privacy } from "@/content/legal";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const { title, description } = privacy[lang];
  return pageMetadata(lang, "/datenschutz", title, description);
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  return <LegalPage doc={privacy[lang]} lang={lang} dict={dict} />;
}
