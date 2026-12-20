import type { MetadataRoute } from "next";
import { pages, locales, pageUrl, type PageKey } from "@/app/utils/paths";

export default function sitemap(): MetadataRoute.Sitemap {
  const keys = Object.keys(pages) as PageKey[];

  return keys.flatMap((key) =>
    locales.map((locale) => ({
      url: pageUrl(key, locale),
      lastModified: pages[key].lastModified,
      changeFrequency: pages[key].changeFrequency,
      priority: pages[key].priority,
      alternates: {
        languages: {
          de: pageUrl(key, "de"),
          en: pageUrl(key, "en"),
        },
      },
    }))
  );
}