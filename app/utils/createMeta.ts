
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { SITE_URL, pageUrl, type Locale, type PageKey } from "./paths";

export async function createMeta({
  locale,
  page,
  namespace,
}: {
  locale: string;
  page: PageKey;
  namespace: string; // z.B. "about.meta"
}): Promise<Metadata> {
  const l = locale as Locale;
  const t = await getTranslations({ locale: l, namespace });
  const canonical = pageUrl(page, l);

  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical,
      languages: {
        de: pageUrl(page, "de"),
        en: pageUrl(page, "en"),
        "x-default": pageUrl(page, "de"),
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: canonical,
      siteName: "HotelMinds",
      locale: l,
      type: "website",
    },
  };
}