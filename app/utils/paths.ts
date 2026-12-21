export const SITE_URL = "https://www.hotelminds.io/";

export const locales = ["de", "en"] as const;
export type Locale = (typeof locales)[number];

type PageConfig = {
  slugs: Record<Locale, string>;
  lastModified: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
};

export const pages = {
  home: {
    slugs: { de: "", en: "" },
    lastModified: "2026-12-18",
    changeFrequency: "monthly",
    priority: 1.0,
  },
  existingHotelPerformance: {
    slugs: { de: "bestehende-hotels", en: "existing-hotel-performance" },
    lastModified: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  preOpening: {
    slugs: { de: "pre-opening", en: "pre-opening" },
    lastModified: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  about: {
    slugs: { de: "about", en: "about" },
    lastModified: "2026-12-18",
    changeFrequency: "yearly",
    priority: 0.7,
  },
  team: {
    slugs: { de: "team", en: "team" },
    lastModified: "2026-12-18",
    changeFrequency: "yearly",
    priority: 0.6,
  },
  imprint: {
    slugs: { de: "impressum", en: "imprint" },
    lastModified: "2026-12-18",
    changeFrequency: "yearly",
    priority: 0.2,
  },
  privacy: {
    slugs: { de: "datenschutz", en: "privacy" },
    lastModified: "2026-12-18",
    changeFrequency: "yearly",
    priority: 0.2,
  },
  terms: {
    slugs: { de: "agb", en: "terms" },
    lastModified: "2026-12-18",
    changeFrequency: "yearly",
    priority: 0.2,
  },
} as const satisfies Record<string, PageConfig>;

export type PageKey = keyof typeof pages;

export function pageUrl(key: PageKey, locale: Locale): string {
  const slug = pages[key].slugs[locale];
  return `${SITE_URL}/${locale}/${slug ? `${slug}/` : ""}`;
}