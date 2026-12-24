import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { LINKS } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";

export default function ConfiguratorSection({ dict }: { dict: Dictionary }) {
  const t = dict.home;

  return (
    <section
      id="konfigurator"
      className="relative overflow-clip bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent,transparent_40px,rgb(255_255_255/0.03)_40px,rgb(255_255_255/0.03)_41px)]"
      />
      <div className="reveal relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white/90">
          {t.configuratorLabel}
        </p>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {t.configuratorTitle}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/90">
          {t.configuratorDescription}
        </p>
        <Button
          href={LINKS.configurator}
          newTabLabel={dict.ui.newTab}
          variant="white"
          size="lg"
          className="mt-10"
        >
          {t.configuratorCta}
          <ArrowRight aria-hidden="true" className="h-5 w-5" />
        </Button>
      </div>
    </section>
  );
}
