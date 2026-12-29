import { Award, Shield, Wrench } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/dictionaries";

export default function WhySection({ t }: { t: Dictionary["whySling"] }) {
  const features = [
    { icon: Award, title: t.design, text: t.designDesc },
    { icon: Shield, title: t.safety, text: t.safetyDesc },
    { icon: Wrench, title: t.swiss, text: t.swissDesc },
  ];

  return (
    <section
      id="ueber-uns"
      className="relative overflow-clip bg-black py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1.5 bg-brand-600 lg:w-2"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={t.label}
          title={t.title}
          description={t.description}
        />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {features.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="reveal surface-card rounded-2xl border border-neutral-800 bg-neutral-900/60 p-7 lg:p-8"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600/25">
                <Icon aria-hidden="true" className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-3 text-lg font-bold text-white">{title}</h3>
              <p className="leading-relaxed text-neutral-300">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
