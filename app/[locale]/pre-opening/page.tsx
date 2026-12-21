import ContactBtn from "@/app/components/buttons/ContactBtn";
import Hero from "@/app/components/Hero";
import SixBoxLayout from "@/app/components/layouts/SixBoxLayout";
import Subservices from "@/app/components/layouts/Subservices";
import Process from "@/app/components/Process";
import { createMeta } from "@/app/utils/createMeta";
import { type Locale } from "@/app/utils/paths";
import {
  AreasData,
  FinalCtaData,
  HeroData,
  ProcessData,
} from "@/app/utils/types";
import { useLocale } from "next-intl";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return createMeta({
    locale,
    page: "preOpening",
    namespace: "preOpening.meta",
  });
}

export default async function page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const t = await getTranslations("preOpening");
  const heroData = t.raw("hero") as HeroData;
  const servicesData = t.raw("services") as AreasData;
  const subServicesData = t.raw("subServices");
  const processData = t.raw("process") as ProcessData;
  const finalCtaData = t.raw("finalCta") as FinalCtaData;
  const contactBtn = await getTranslations("components.contactBtn");
  const contactBtnData = {
    text: contactBtn("text"),
  };

  const DESCRIPTION: Record<Locale, string> = {
    en: "Commercial pre-opening consulting for hotels: pricing, revenue management, PMS, booking channels, direct sales and technology setup before launch.",
    de: "HotelMinds begleitet Hotel-Neueröffnungen und Re-Openings bei Preisstrategie, Revenue Management, Systemen, Buchungsplattformen und Direktvertrieb.",
  };
  const NAME: Record<Locale, string> = {
    en: "Hotel Pre-Opening Consulting",
    de: "Pre-Opening Beratung für Hotels",
  };
  const SERVICE_TYPE: Record<Locale, string> = {
    en: "Hotel pre-opening consulting",
    de: "Hotel-Pre-Opening-Beratung",
  };

  const AUDIENCE_TYPE: Record<Locale, string> = {
    en: "Independent hotels",
    de: "Unabhängige Hotels",
  };
  const { locale } = await params;
  const l = locale as Locale;

  const serviceJsonLd = (locale: Locale) => {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `https://www.hotelminds.io/${l}/pre-opening/#service`,
      name: NAME[locale],
      serviceType: SERVICE_TYPE[locale],
      description: DESCRIPTION[locale],
      url: `https://www.hotelminds.io/${l}/pre-opening/`,
      provider: { "@id": "https://www.hotelminds.io/#organization" },
      areaServed: ["DE", "AT", "CH"],
      audience: {
        "@type": "BusinessAudience",
        audienceType: AUDIENCE_TYPE[locale],
      },
    };
  };


  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(l)) }}
      />
      <Hero
        data={heroData}
        contactBtn={contactBtnData}
        className="bg-linear-to-br from-[var(--color-offwhite)] via-[var(--color-gold)]/30 to-[var(--color-offwhite)] dark:!bg-offwhite"
      />
      {/* services */}
      <section className="px-4 md:px-16 lg:pl-32 lg:pr-8 xl:px-32 pt-16 md:pt-32 flex flex-col lg:flex-row gap-8 md:gap-16 lg:gap-8 xl:gap-16 2xl:gap-32">
        <article className="max-w-xl flex flex-col justify-between">
          <div>
            <h2>{servicesData.subheadline}</h2>
            <h1>{servicesData.headline}</h1>
            <p className="lg:pt-4">{servicesData.bullets[0].text}</p>
          </div>
          <ContactBtn className="hidden lg:flex md:w-64 lg:mt-12 xl:mt-0 3xl:mt-12 dark:bg-gold" />
        </article>
        <SixBoxLayout boxes={servicesData.bullets} />
      </section>
      {/* subservices */}
      <section className="px-4 md:px-16 lg:px-32 pt-16 lg:pt-16">
        <Subservices
          data={subServicesData}
          contactBtn={contactBtnData}
          className="border-t-1 border-cta/10 pt-12 lg:pt-16"
        />
      </section>
      {/* process */}
      <section className="px-4 md:px-16 lg:px-32 pt-16 md:pt-32 xl:pt-48">
        <h2>{processData.subheader}</h2>
        <h1 className="">{processData.headline}</h1>
        <Process data={processData} />
      </section>
      {/* final cta */}
      <section className="px-4 md:px-16 lg:px-32 pb-32 py-16 md:py-32 xl:pt-48 xl:pb-64 flex flex-col">
        <h1 className="lg:!text-5xl/14 !tracking-tight md:max-w-3xl">
          {finalCtaData.headline}
        </h1>
        <div className="md:pt-12 flex flex-col md:flex-row justify-between items-start gap-8 md:gap-32 lg:gap-40 max-w-5xl">
          <p className="max-w-xl">{finalCtaData.text}</p>
          <ContactBtn className="md:w-64 dark:bg-gold" />
        </div>
      </section>
    </div>
  );
}
