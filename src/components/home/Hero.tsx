import Image from "next/image";
import { ArrowDown, ArrowRight, Star } from "lucide-react";
import Button from "@/components/ui/Button";
import HeroVideo from "@/components/home/HeroVideo";
import { LINKS } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";
import poster from "../../../public/images/aircraft/sling-hw/sling-hw-01.webp";

const delay = (seconds: number) =>
  ({ "--delay": `${seconds}s` }) as React.CSSProperties;

export default function Hero({ dict }: { dict: Dictionary }) {
  const t = dict.home;

  return (
    <section
      id="hero"
      className="relative flex min-h-svh flex-col justify-between overflow-hidden border-b-[6px] border-brand-600 bg-black"
    >
      <Image
        src={poster}
        alt=""
        fill
        sizes="100vw"
        preload
        fetchPriority="high"
        placeholder="blur"
        className="object-cover object-[35%_40%] sm:object-center"
      />
      <HeroVideo
        pauseLabel={dict.ui.pauseVideo}
        playLabel={dict.ui.playVideo}
      />
      {/* Abdunklung oben und unten, damit der Text auf jedem Bild lesbar bleibt */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.85)_0%,rgb(0_0_0/0.6)_30%,rgb(0_0_0/0.35)_50%,rgb(0_0_0/0.9)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 hidden h-[130%] w-[200px] origin-top-right rotate-12 border-l-[3px] border-brand-500/50 bg-brand-900/35 lg:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-32 sm:px-6 lg:px-8 lg:pt-40">
        <h1 className="rise max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
          Dream. Build. <span className="text-accent">Fly.</span>
        </h1>
        <p
          className="rise mt-6 inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-black/60 px-4 py-2 text-sm font-medium text-white"
          style={delay(0.15)}
        >
          <Star aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
          {t.heroBadge}
        </p>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 pt-40 sm:px-6 lg:px-8">
        <p
          className="rise max-w-2xl text-base leading-relaxed text-neutral-100 sm:text-lg"
          style={delay(0.3)}
        >
          {t.heroDescription}
        </p>
        <div
          className="rise mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
          style={delay(0.45)}
        >
          <Button
            href={LINKS.configurator}
            newTabLabel={dict.ui.newTab}
            size="lg"
          >
            {t.configuratorCta}
            <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </Button>
          <Button href="#flugzeuge" variant="outline" size="lg">
            {t.heroCtaSecondary}
          </Button>
          <Button href="#kontakt" variant="outline" size="lg">
            {t.heroCtaPrimary}
          </Button>
        </div>
      </div>

      <a
        href="#flugzeuge"
        aria-label={dict.ui.scrollDown}
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 rounded-full border border-white/40 bg-black/40 p-2.5 text-white transition-colors hover:bg-black lg:block"
      >
        <ArrowDown aria-hidden="true" className="h-5 w-5" />
      </a>
    </section>
  );
}
