import { ChevronRight } from "lucide-react";
import BulletList from "@/components/ui/BulletList";
import ExternalLink from "@/components/ui/ExternalLink";
import SectionHeading from "@/components/ui/SectionHeading";
import { LINKS } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";

const cardClass =
  "reveal surface-card rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 lg:p-7";
const linkClass =
  "mt-5 inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-accent transition-colors hover:text-white";

export default function BuildSection({ dict }: { dict: Dictionary }) {
  const t = dict.home;
  const info = [
    {
      title: t.easTitle,
      text: t.easDescription,
      cta: t.easCta,
      href: LINKS.eas,
    },
    {
      title: t.bazlTitle,
      text: t.bazlDescription,
      cta: t.bazlCta,
      href: LINKS.bazl,
    },
  ];

  return (
    <section id="service" className="bg-neutral-950 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={t.buildLabel}
          title={t.buildTitle}
          description={t.buildDescription}
        />

        <div className="mt-14 grid grid-cols-1 items-start gap-6 lg:grid-cols-[3fr_2fr] lg:gap-8">
          <div className="reveal surface-card rounded-2xl border border-neutral-800 border-t-brand-600 bg-neutral-900 p-5 sm:p-8">
            <h3 className="text-xl font-bold text-white">{t.projectTitle}</h3>
            <p className="mb-5 mt-2 text-sm leading-relaxed text-neutral-300">
              {t.projectDescription}
            </p>
            <ol className="-mx-2 divide-y divide-neutral-800">
              {t.projectSteps.map((item, index) => (
                <li key={item.step}>
                  <details className="group" open={index === 0}>
                    <summary className="flex cursor-pointer list-none items-center gap-4 rounded-lg px-2 py-4 transition-colors hover:bg-white/5 [&::-webkit-details-marker]:hidden">
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white"
                      >
                        {item.step}
                      </span>
                      <span className="flex-1 font-semibold text-white">
                        {item.title}
                      </span>
                      <ChevronRight
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-neutral-400 transition-transform group-open:rotate-90"
                      />
                    </summary>
                    <p className="pb-5 pl-[3.75rem] pr-4 text-[0.95rem] leading-relaxed text-neutral-300">
                      {item.desc}
                    </p>
                  </details>
                </li>
              ))}
            </ol>
            <ExternalLink
              href={LINKS.kits}
              newTabLabel={dict.ui.newTab}
              className={linkClass}
            >
              {t.exampleBuildGuides}
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </ExternalLink>
          </div>

          <div className="space-y-6">
            <div className={cardClass}>
              <h3 className="mb-4 font-semibold text-white">
                {t.advantagesTitle}
              </h3>
              <BulletList items={t.advantages} />
            </div>
            {info.map((item) => (
              <div key={item.title} className={cardClass}>
                <h3 className="mb-3 font-semibold text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-300">
                  {item.text}
                </p>
                <ExternalLink
                  href={item.href}
                  newTabLabel={dict.ui.newTab}
                  className={linkClass}
                >
                  {item.cta}
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </ExternalLink>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
