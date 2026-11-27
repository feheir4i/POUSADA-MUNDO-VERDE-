import type { Metadata, Viewport } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";
import { FAQ_DATA, SITE_CONFIG, SPACES_SECTION } from "@/lib/data";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#11221B",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: SITE_CONFIG.seo.title,
  description: SITE_CONFIG.seo.description,
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
  },
  icons: {
    icon: SITE_CONFIG.logoPath,
    apple: SITE_CONFIG.logoPath,
  },
  keywords: [...SITE_CONFIG.seo.keywords],
  authors: [{ name: SITE_CONFIG.brandName }],
  creator: SITE_CONFIG.brandName,
  publisher: SITE_CONFIG.brandName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    url: SITE_CONFIG.siteUrl,
    type: "website",
    locale: "pt_BR",
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: SITE_CONFIG.ogImagePath,
        width: SITE_CONFIG.ogImageWidth,
        height: SITE_CONFIG.ogImageHeight,
        alt: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.brandSubtitle}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    images: [SITE_CONFIG.ogImagePath],
  },
};

const LODGING_AMENITIES = [
  "Piscina ao ar livre com vista para o mar",
  "Café da manhã continental e opções sem glúten incluso",
  "Estacionamento privativo gratuito",
  "Wi-Fi gratuito",
  "Bar da piscina",
  "Aceita pets (pet-friendly)",
  "Ar-condicionado em todas as unidades",
  "Varanda ou terraço privativo com rede",
  "Serviço de massagem sob agendamento",
  "Transfer aeroporto sob consulta",
];

const ROOM_ITEMS = SPACES_SECTION.items
  .filter((item) => item.id !== "gastronomia-comodidades")
  .map((item) => {
    const areaMatch = item.context.match(/(\d+)\s*m²/);
    return {
      "@type": "HotelRoom",
      name: item.title,
      description: item.detail,
      ...(areaMatch
        ? {
            floorSize: {
              "@type": "QuantitativeValue",
              value: Number(areaMatch[1]),
              unitCode: "MTK",
            },
          }
        : {}),
    };
  });

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": SITE_CONFIG.seo.schemaType,
      "@id": `${SITE_CONFIG.siteUrl}/#lodging`,
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
      hasMap: SITE_CONFIG.mapsUrl,
      logo: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.logoPath}`,
      image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.ogImagePath}`,
      description: SITE_CONFIG.seo.description,
      telephone: `+${SITE_CONFIG.whatsappNumber}`,
      email: SITE_CONFIG.companyEmail,
      priceRange: SITE_CONFIG.seo.priceRange,
      currenciesAccepted: "BRL",
      paymentAccepted: SITE_CONFIG.seo.paymentAccepted,
      petsAllowed: true,
      checkinTime: "14:00",
      checkoutTime: "12:00",
      foundingDate: "2001",
      founder: {
        "@type": "Person",
        name: "Lars Dalsgaard Thomsen",
      },
      numberOfRooms: 20,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rua do Telégrafo",
        addressLocality: SITE_CONFIG.cityName,
        addressRegion: "BA",
        addressCountry: "BR",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: `+${SITE_CONFIG.whatsappNumber}`,
        contactType: "reservations",
        areaServed: "BR",
        availableLanguage: ["Portuguese"],
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: SITE_CONFIG.host.rating,
        bestRating: SITE_CONFIG.host.bestRating,
        worstRating: 1,
        reviewCount: SITE_CONFIG.host.reviewCount,
      },
      amenityFeature: LODGING_AMENITIES.map((name) => ({
        "@type": "LocationFeatureSpecification",
        name,
        value: true,
      })),
      containsPlace: ROOM_ITEMS,
      sameAs: [SITE_CONFIG.instagramUrl],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.siteUrl}/#website`,
      url: SITE_CONFIG.siteUrl,
      name: SITE_CONFIG.brandName,
      publisher: { "@id": `${SITE_CONFIG.siteUrl}/#lodging` },
      inLanguage: "pt-BR",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_CONFIG.siteUrl}/#faq`,
      mainEntity: FAQ_DATA.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

const safeJsonLd = JSON.stringify(jsonLd)
  .replace(/</g, "\\u003c")
  .replace(/>/g, "\\u003e")
  .replace(/&/g, "\\u0026")
  .replace(/\u2028/g, "\\u2028")
  .replace(/\u2029/g, "\\u2029");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${outfit.variable} ${playfairDisplay.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-[#F7F4EE] text-[#16231C] antialiased selection:bg-[#0F6B74] selection:text-white"
      >
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#11221B] focus:text-[#D7E2A5] focus:border focus:border-[#D7E2A5]/40 focus:text-sm focus:font-semibold"
        >
          Ir para o conteúdo principal
        </a>
        {children}
      </body>
    </html>
  );
}
