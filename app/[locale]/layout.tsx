import { Inter, Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/Footer";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "@/app/i18n/routing";
import ScrollToTopBtn from "../components/buttons/ScrollToTopBtn";
import { type Locale } from "@/app/utils/paths";
import { Metadata } from "next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hotelminds.io"),
  // no alternates.canonical here: a canonical in the layout is inherited by every page
};

const ORG_DESCRIPTION: Record<Locale, string> = {
  en: "Hotel consulting company in Munich for independent hotels: revenue management, pricing, booking platforms (OTAs) such as Booking.com and Expedia, direct sales, and the commercial setup of new hotels before opening.",
  de: "Hotelberatung aus München für unabhängige Hotels: Revenue Management, Preisstrategie, Buchungsplattformen (OTAs) wie Booking.com und Expedia, Direktvertrieb und das kommerzielle Setup neuer Hotels vor der Eröffnung.",
};

function orgJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": "https://www.hotelminds.io/#organization",
        name: "HotelMinds",
        legalName: "HotelMinds UG (haftungsbeschränkt)",
        url: "https://www.hotelminds.io/",
        logo: "https://www.hotelminds.io/icon.png",
        image: "https://www.hotelminds.io/icon.png",
        description: ORG_DESCRIPTION[locale],
        email: "hello@hotelminds.io",
        telephone: "+491791769307",
        vatID: "DE465045560",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Leopoldstraße 31",
          postalCode: "80802",
          addressLocality: "München",
          addressCountry: "DE",
        },
        areaServed: ["DE", "AT", "CH"],
        knowsAbout: [
          "Hotel revenue management",
          "Hotel pricing strategy",
          "Hotel distribution",
          "OTA management (Booking.com, Expedia)",
          "Direct booking strategy",
          "Hotel pre-opening",
          "PMS, channel manager and booking engine setup",
        ],
        founder: { "@id": "https://www.hotelminds.io/#cristian-pop" },
      },
      {
        "@type": "Person",
        "@id": "https://www.hotelminds.io/#cristian-pop",
        name: "Cristian Pop",
        jobTitle: "Founder and Managing Director",
        worksFor: { "@id": "https://www.hotelminds.io/#organization" },
        description:
          "10 years of hospitality and travel-tech experience, including more than seven years at Booking.com, working with hotels on distribution, pricing and online sales.",
        url: "https://www.hotelminds.io/en/about/",
      },
      {
        "@type": "WebSite",
        "@id": "https://www.hotelminds.io/#website",
        url: "https://www.hotelminds.io/",
        name: "HotelMinds",
        inLanguage: ["de", "en"],
        publisher: { "@id": "https://www.hotelminds.io/#organization" },
      },
    ],
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const l = locale as Locale;

  // Alle Messages für den Client-Provider laden
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd(l)) }}
        />
        {/* 3. messages an den Provider übergeben */}
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ScrollToTopBtn />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
