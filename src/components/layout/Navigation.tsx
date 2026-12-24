"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import { clsx } from "clsx";
import Button from "@/components/ui/Button";
import { LINKS, SITE_NAME } from "@/config/site";
import { localeNames, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

export default function Navigation({
  lang,
  nav,
  ui,
}: {
  lang: Locale;
  nav: Dictionary["nav"];
  ui: Dictionary["ui"];
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const langButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isScrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 20,
    () => false,
  );

  const pathWithoutLocale = pathname.replace(/^\/[^/]+/, "");
  const links = [
    { href: `/${lang}#flugzeuge`, label: nav.aircraft },
    { href: `/${lang}#ueber-uns`, label: nav.about },
    { href: `/${lang}#service`, label: nav.service },
    { href: `/${lang}#kontakt`, label: nav.contact },
  ];

  const closeAll = () => {
    setMenuOpen(false);
    setLangOpen(false);
  };

  useEffect(() => {
    if (!menuOpen && !langOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      (menuOpen ? menuButtonRef : langButtonRef).current?.focus();
      setMenuOpen(false);
      setLangOpen(false);
    };
    // Schliesst die Menüs bei Klick oder Tab-Wechsel nach ausserhalb.
    const onLeave = (event: Event) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
        setLangOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onLeave);
    document.addEventListener("focusin", onLeave);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onLeave);
      document.removeEventListener("focusin", onLeave);
    };
  }, [menuOpen, langOpen]);

  return (
    <header ref={navRef} className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden="true"
        className={clsx(
          "pointer-events-none absolute inset-x-0 top-0",
          menuOpen
            ? "h-full border-b border-white/10 bg-black"
            : isScrolled
              ? "h-full border-b border-white/10 bg-black/95 shadow-lg shadow-black/40"
              : "h-[150%] bg-gradient-to-b from-black/85 via-black/50 to-transparent",
        )}
      />

      <nav
        aria-label={ui.mainNavigation}
        className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex h-20 items-center justify-between gap-4 lg:h-24">
          <Link href={`/${lang}`} onClick={closeAll} className="shrink-0">
            <Image
              src="/logos/sling-aircraft-switzerland.svg"
              alt={SITE_NAME}
              width={850}
              height={442}
              unoptimized
              loading="eager"
              className="h-14 w-auto lg:h-[4.5rem]"
            />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2.5 text-[0.95rem] font-medium text-neutral-200 transition-colors hover:bg-white/10 hover:text-white xl:px-4"
              >
                {link.label}
              </Link>
            ))}

            <div className="relative mx-2">
              <button
                ref={langButtonRef}
                type="button"
                aria-expanded={langOpen}
                aria-controls="sprachmenue"
                aria-label={`${ui.language}: ${localeNames[lang]}`}
                onClick={() => setLangOpen((open) => !open)}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm text-neutral-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Globe aria-hidden="true" className="h-4 w-4" />
                {lang.toUpperCase()}
                <ChevronDown
                  aria-hidden="true"
                  className={clsx(
                    "h-3.5 w-3.5 transition-transform",
                    langOpen && "rotate-180",
                  )}
                />
              </button>
              <ul
                id="sprachmenue"
                hidden={!langOpen}
                className="absolute right-0 top-full mt-2 w-36 rounded-xl border border-neutral-700 bg-neutral-900 p-1 shadow-xl shadow-black/50"
              >
                {locales.map((l) => (
                  <li key={l}>
                    <Link
                      href={`/${l}${pathWithoutLocale}`}
                      hrefLang={l}
                      lang={l}
                      aria-current={l === lang ? "true" : undefined}
                      onClick={closeAll}
                      className={clsx(
                        "block rounded-lg px-4 py-2.5 text-sm transition-colors",
                        l === lang
                          ? "bg-brand-600 font-semibold text-white"
                          : "text-neutral-200 hover:bg-white/10 hover:text-white",
                      )}
                    >
                      {localeNames[l]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              href={LINKS.configurator}
              newTabLabel={ui.newTab}
              size="sm"
              className="whitespace-nowrap"
            >
              {nav.cta}
            </Button>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobilmenue"
            aria-label={menuOpen ? ui.closeMenu : ui.openMenu}
            onClick={() => setMenuOpen((open) => !open)}
            className="-mr-2 cursor-pointer rounded-lg p-3 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-6 w-6" />
            ) : (
              <Menu aria-hidden="true" className="h-6 w-6" />
            )}
          </button>
        </div>

        <div
          id="mobilmenue"
          hidden={!menuOpen}
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-white/10 pb-6 pt-3 lg:hidden"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeAll}
              className="block rounded-lg px-3 py-3.5 text-lg font-medium text-neutral-100 hover:bg-white/10"
            >
              {link.label}
            </Link>
          ))}
          <Button
            href={LINKS.configurator}
            newTabLabel={ui.newTab}
            size="lg"
            className="mt-3 w-full"
          >
            {nav.cta}
          </Button>
          <ul
            aria-label={ui.language}
            className="mt-5 flex gap-2 border-t border-white/10 pt-5"
          >
            {locales.map((l) => (
              <li key={l} className="flex-1">
                <Link
                  href={`/${l}${pathWithoutLocale}`}
                  hrefLang={l}
                  lang={l}
                  aria-current={l === lang ? "true" : undefined}
                  onClick={closeAll}
                  className={clsx(
                    "block rounded-lg px-2 py-3 text-center text-sm font-medium",
                    l === lang
                      ? "bg-white text-black"
                      : "bg-neutral-800 text-neutral-200 hover:bg-neutral-700",
                  )}
                >
                  {localeNames[l]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
