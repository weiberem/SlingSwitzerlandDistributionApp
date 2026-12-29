/** Zentrale Stammdaten. Domain, E-Mail, Standorte und externe Links nur hier ändern. */
export const SITE_NAME = "Sling Aircraft Switzerland";
export const SITE_URL = "https://www.slingaircraft.ch";
export const CONTACT_EMAIL = "info@slingaircraft.ch";
export const CONTACT_PERSON = "Rémy Weibel";

export const LOCATIONS = [
  {
    airfield: "Thun (LSZW)",
    street: "Flugplatzstrasse",
    zip: "3603",
    city: "Thun",
  },
  {
    airfield: "Zweisimmen (LSTZ)",
    street: "Hangar 7",
    zip: "3770",
    city: "Zweisimmen",
  },
] as const;

export const LINKS = {
  configurator: "https://slingaircraftconfig.app",
  manuals: "https://slingaircraft.com/technical-documents/aircraft-manuals/",
  kits: "https://slingaircraft.com/aircraft/sling-kits/",
  eas: "https://experimental.ch",
  bazl: "https://www.bazl.admin.ch/de/entwicklung-herstellung-musterzulassung-anderungen",
  evolaris: "https://evolaris-aviation.ch",
  midwest: "https://midwestpanels.com",
  instagram: "https://instagram.com/sling_aircraft_switzerland",
} as const;
