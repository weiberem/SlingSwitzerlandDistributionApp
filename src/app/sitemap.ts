import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/impressum", "/datenschutz"].flatMap((path) =>
    locales.map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      changeFrequency: path ? ("yearly" as const) : ("monthly" as const),
      priority: path ? 0.2 : 1,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [`${l}-CH`, `${SITE_URL}/${l}${path}`]),
        ),
      },
    })),
  );
}
