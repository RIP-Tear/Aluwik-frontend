import React from "react";
import "./globals.css";
import { Michroma } from "next/font/google";
import ClientLayout from "@/components/providers/ClientLayout";
import Script from "next/script";
import type { Metadata } from "next";
import {
  JsonLd,
  organizationSchema,
  localBusinessSchema,
  websiteSchema,
  serviceCatalogSchema,
} from "@/components/seo/JsonLd";

const michroma = Michroma({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aluwik.pl"),
  title: {
    template: "%s | ALUWIK",
    default: "ALUWIK | Producent stolarki aluminiowej",
  },
  description:
    "ALUWIK to producent wysokiej jakości stolarki aluminiowej: okien, drzwi, fasad i ogrodów zimowych. Oferujemy trwałe rozwiązania z profili Aluprof i Ponzio dla klientów indywidualnych i firm.",
  keywords: [
    "aluwik",
    "aluwik tczew",
    "producent aluwik",
    "stolarka aluminiowa",
    "okna aluminiowe",
    "drzwi aluminiowe",
    "fasady aluminiowe",
    "ogrody zimowe",
    "pergole aluminiowe",
    "systemy przesuwne aluminiowe",
    "producent stolarki aluminiowej",
    "producent stolarki aluminiowej Tczew",
    "okna aluminiowe Tczew",
    "drzwi aluminiowe Tczew",
    "pergole tarasowe Tczew",
    "ogrody zimowe Tczew",
    "systemy okienno-drzwiowe aluminiowe",
    "aluminiowe drzwi przeciwpożarowe",
    "aluminiowe fasady przeciwpożarowe",
    "Aluprof",
    "Ponzio",
    "profile aluminiowe Aluprof",
    "systemy Ponzio",
    "montaż stolarki aluminiowej",
    "produkcja stolarki aluminiowej",
    "okna aluminiowe z montażem",
    "drzwi aluminiowe na wymiar",
    "fasady aluminiowe producent",
    "stolarka aluminiowa pomorskie",
    "okna Tczew",
    "drzwi Tczew",
    "zadaszenia tarasu pomorskie",
    "systemy przesuwne pomorskie",
  ],
  authors: [{ name: "ALUWIK" }],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://aluwik.pl/",
    languages: {
      pl: "https://aluwik.pl/",
    },
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "https://aluwik.pl/",
    siteName: "ALUWIK",
    title: "ALUWIK | Stolarka aluminiowa dla domu i biznesu",
    description:
      "Sprawdź naszą ofertę okien, drzwi, fasad i ogrodów zimowych z aluminium. ALUWIK - nowoczesne systemy dla wymagających.",
    images: [
      {
        url: "https://aluwik.pl/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Okna, drzwi i ogrody zimowe od ALUWIK",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    description: "Okna, drzwi, fasady i ogrody zimowe z aluminium - od producenta ALUWIK.",
    images: ["https://aluwik.pl/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  manifest: "/site.webmanifest",
  other: {
    "facebook-domain-verification": "9t36g5864gcep8fccwgmk2vtutodrp",
    "theme-color": "#E1E1E6",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <head>
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <JsonLd data={organizationSchema} />
        <JsonLd data={localBusinessSchema} />
        <JsonLd data={websiteSchema} />
        <JsonLd data={serviceCatalogSchema} />
      </head>
      <body className={michroma.className}>
        {GA_ID && (
          <>
            <Script
              id="ga4-src"
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            />
            <Script
              id="ga4-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}', { page_path: window.location.pathname });
                `,
              }}
            />
          </>
        )}
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
