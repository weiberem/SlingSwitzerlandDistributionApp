export interface AircraftSpec {
  label: string;
  value: string;
}

export interface AircraftVideo {
  videoId: string;
  startSeconds: number;
  endSeconds: number;
}

export type QuickSpecKey =
  | "usefulLoad"
  | "range"
  | "climb"
  | "cruise"
  | "fuel"
  | "seats";

/** Kennzahl auf der Modellkarte. Die Beschriftung steht übersetzt in den Dictionaries (cards). */
export interface QuickSpec {
  key: QuickSpecKey;
  value: number;
  unit: string;
}

export type AircraftId = "sling-tsi" | "sling-high-wing" | "sling-2";

export interface Aircraft {
  id: AircraftId;
  name: string;
  description: string;
  longDescription: string;
  seats: number;
  specs: AircraftSpec[];
  quickSpecs: QuickSpec[];
  heroColor: string;
  features: string[];
  video: AircraftVideo;
  externalUrl: string;
  image: string;
}

export const aircraft: Aircraft[] = [
  {
    id: "sling-tsi",
    name: "Sling TSi",
    description:
      "Viersitziger Tiefdecker mit turbogeladenem Rotax 916iS (160 PS). Das Flaggschiff für anspruchsvolle Piloten.",
    longDescription:
      "Der Sling TSi setzt neue Massstäbe in der Klasse der leichten Reiseflugzeuge. Mit dem turbogeladenen Rotax 916iS Motor (160 PS) und Constant-Speed-Propeller erreicht er beeindruckende Reisegeschwindigkeiten. Die hochmoderne Garmin-Avionik, die Premium-Kabine in Leder und die Möglichkeit zur Single Lever Power Control (SLPC) machen den TSi zum ultimativen Reiseflugzeug. In der Schweiz als Kit nach der Eigenbau-Regel (51%) unter BAZL-Aufsicht zugelassen. Benötigen Sie Unterstützung beim Bau? Wir helfen Ihnen gerne – kontaktieren Sie uns.",
    seats: 4,
    specs: [
      { label: "Motor", value: "Rotax 916iS Turbo (160 PS)" },
      { label: "Bauweise", value: "Ganzmetall (Aluminium)" },
      { label: "Konfiguration", value: "Tiefdecker, Tricycle" },
      { label: "Kraftstoff", value: "198 L (Standard)" },
      { label: "Spannweite", value: "9.5 m" },
      { label: "Propeller", value: "MT MTV-6 Constant-Speed" },
      { label: "MTOW", value: "920 kg" },
      { label: "Zulassung CH", value: "Eigenbau (51%-Regel)" },
    ],
    quickSpecs: [
      { key: "usefulLoad", value: 430, unit: "kg" },
      { key: "range", value: 1000, unit: "NM" },
      { key: "climb", value: 940, unit: "ft/min" },
      { key: "cruise", value: 155, unit: "KTAS" },
      { key: "fuel", value: 28, unit: "l/h" },
      { key: "seats", value: 4, unit: "" },
    ],
    heroColor: "from-brand-900 to-brand-800",
    video: { videoId: "LbO28tBc1hU", startSeconds: 20, endSeconds: 40 },
    externalUrl: "https://slingaircraft.com/aircraft/sling-tsi/",
    image: "/images/aircraft/sling-tsi/sling-tsi-01.jpg",
    features: [
      "Rotax 916iS Turbomotor (160 PS)",
      "Garmin AXIS 11.6\" Dual Display",
      "MT Propeller mit Single Lever Power Control (SLPC)",
      "Garmin GTX 45R ADS-B Transponder",
      "BRS Rettungsfallschirm optional",
      "Premium-Lederausstattung",
      "Aithre / Mountain High Sauerstoffsystem optional",
      "Als Schleppflugzeug für Segelflugzeuge geeignet",
      "Quickbuild-Optionen verfügbar",
    ],
  },
  {
    id: "sling-high-wing",
    name: "Sling High Wing",
    description:
      "Viersitziger Hochdecker mit Rotax 916iS (160 PS) und Carbon-Composite-Rumpf. Hervorragende Sicht und STOL-Fähigkeiten.",
    longDescription:
      "Der Sling High Wing vereint modernste Bauweise mit den Vorteilen eines Hochdeckers. Mit einem einteiligen Carbon-Composite-Rumpf, dem Rotax 916iS Turbomotor (160 PS) und vier Sitzen bietet er Vielseitigkeit für anspruchsvolle Einsätze. Die hervorragende Sicht nach unten, die robusten Fahrwerksbeine und die STOL-Fähigkeiten machen ihn ideal für Bergfliegerei, Beobachtungsflüge und Abenteuer. In der Schweiz als Kit nach der Eigenbau-Regel (51%) unter BAZL-Aufsicht zugelassen. Benötigen Sie Unterstützung beim Bau? Wir helfen Ihnen gerne – kontaktieren Sie uns.",
    seats: 4,
    specs: [
      { label: "Motor", value: "Rotax 916iS Turbo (160 PS)" },
      { label: "Bauweise", value: "Composite-Rumpf / Metall-Flügel" },
      { label: "Konfiguration", value: "Hochdecker, Tricycle oder Taildragger" },
      { label: "Kraftstoff", value: "198 L (Standard)" },
      { label: "Spannweite", value: "9.9 m" },
      { label: "Propeller", value: "MT MTV-6 Constant-Speed" },
      { label: "MTOW", value: "920 kg" },
      { label: "Zulassung CH", value: "Eigenbau (51%-Regel)" },
    ],
    quickSpecs: [
      { key: "usefulLoad", value: 490, unit: "kg" },
      { key: "range", value: 900, unit: "NM" },
      { key: "climb", value: 679, unit: "ft/min" },
      { key: "cruise", value: 145, unit: "KTAS" },
      { key: "fuel", value: 28, unit: "l/h" },
      { key: "seats", value: 4, unit: "" },
    ],
    heroColor: "from-neutral-800 to-brand-950",
    video: { videoId: "LbO28tBc1hU", startSeconds: 40, endSeconds: 55 },
    externalUrl: "https://slingaircraft.com/aircraft/sling-hw/",
    image: "/images/aircraft/sling-hw/sling-hw-01.webp",
    features: [
      "Rotax 916iS Turbomotor (160 PS)",
      "Carbon-Composite-Rumpfmittelteil",
      "Garmin AXIS 11.6\" Dual Display",
      "MT Propeller mit Single Lever Power Control (SLPC)",
      "BRS Rettungsfallschirm optional",
      "Exzellente Sicht nach unten",
      "STOL-Fähigkeiten",
      "Als Schleppflugzeug für Segelflugzeuge geeignet",
      "Quickbuild-Optionen verfügbar",
    ],
  },
  {
    id: "sling-2",
    name: "Sling 2",
    description:
      "Zweisitziger Tiefdecker mit Rotax 912iS. Ideal als Trainingsflugzeug, für Reisen zu zweit und den Einstieg in die Fliegerei.",
    longDescription:
      "Der Sling 2 ist ein zweisitziger Tiefdecker in Ganzmetallbauweise, angetrieben vom bewährten Rotax 912iS (100 PS). Er besticht durch hervorragende Flugeigenschaften, niedrige Betriebskosten und ein attraktives Design. In der Schweiz wird der Sling 2 als Kit nach der Eigenbau-Regel (51%) unter BAZL-Aufsicht gebaut und zugelassen. Benötigen Sie Unterstützung beim Bau? Wir helfen Ihnen gerne – kontaktieren Sie uns.",
    seats: 2,
    specs: [
      { label: "Motor", value: "Rotax 912iS (100 PS)" },
      { label: "Bauweise", value: "Ganzmetall (Aluminium)" },
      { label: "Konfiguration", value: "Tiefdecker, Tricycle" },
      { label: "Kraftstoff", value: "120 L (Standard)" },
      { label: "Spannweite", value: "9.5 m" },
      { label: "Länge", value: "6.6 m" },
      { label: "MTOW", value: "600 kg" },
      { label: "Zulassung CH", value: "Eigenbau (51%-Regel)" },
    ],
    quickSpecs: [
      { key: "usefulLoad", value: 280, unit: "kg" },
      { key: "range", value: 830, unit: "NM" },
      { key: "climb", value: 875, unit: "ft/min" },
      { key: "cruise", value: 117, unit: "KTAS" },
      { key: "fuel", value: 15, unit: "l/h" },
      { key: "seats", value: 2, unit: "" },
    ],
    heroColor: "from-neutral-900 to-neutral-800",
    video: { videoId: "LbO28tBc1hU", startSeconds: 7, endSeconds: 20 },
    externalUrl: "https://slingaircraft.com/aircraft/sling-2/",
    image: "/images/aircraft/sling-2/sling-2-01.jpg",
    features: [
      "Ganzmetall-Bauweise (Aluminium)",
      "Rotax 912iS Einspritzmotor (100 PS)",
      "Garmin AXIS 11.6\" Display",
      "Garmin Autopilot optional",
      "Magnum 601 Rettungsfallschirm optional",
      "Long Range Tanks optional",
      "Als Schleppflugzeug für Segelflugzeuge geeignet",
      "Quickbuild-Optionen verfügbar",
      "Eigenbau-Zulassung in der Schweiz (BAZL)",
    ],
  },
];

export function getAircraftById(id: string): Aircraft | undefined {
  return aircraft.find((a) => a.id === id);
}
