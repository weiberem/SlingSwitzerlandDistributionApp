import { lang as rootLang } from "next/root-params";
import Button from "@/components/ui/Button";
import { defaultLocale, isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default async function NotFound() {
  const param = await rootLang();
  const lang =
    typeof param === "string" && isValidLocale(param) ? param : defaultLocale;
  const { ui, home } = await getDictionary(lang);

  return (
    <section className="mx-auto flex min-h-[80vh] max-w-3xl flex-col justify-center px-4 pb-20 pt-36 sm:px-6">
      <title>{`404 – ${ui.notFoundTitle}`}</title>
      <p className="text-6xl font-bold text-accent">404</p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {ui.notFoundTitle}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-neutral-300">
        {ui.notFoundText}
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Button href={`/${lang}`}>{ui.backHome}</Button>
        <Button href={`/${lang}#kontakt`} variant="outline">
          {home.heroCtaPrimary}
        </Button>
      </div>
    </section>
  );
}
