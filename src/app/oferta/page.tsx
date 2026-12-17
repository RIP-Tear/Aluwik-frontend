import type { Metadata } from "next";
import OfferPageClient from "./OfferPageClient";

export const metadata: Metadata = {
  title: "Oferta stolarki aluminiowej - okna, drzwi, fasady",
  description:
    "Poznaj pełną ofertę ALUWIK: okna aluminiowe, drzwi, fasady, ogrody zimowe, świetliki dachowe i więcej. Wysokiej jakości stolarka aluminiowa z profilami Aluprof i Ponzio.",
  alternates: {
    canonical: "https://aluwik.pl/oferta/",
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: "ALUWIK",
    images: [
      {
        url: "https://aluwik.pl/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Okna, drzwi i ogrody zimowe od ALUWIK",
      },
    ],
    title: "Oferta ALUWIK - Kompleksowa stolarka aluminiowa",
    description:
      "Okna, drzwi, fasady, ogrody zimowe. Profile Aluprof i Ponzio. Sprawdź naszą ofertę!",
    url: "https://aluwik.pl/oferta/",
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://aluwik.pl/og-image.jpg"],
    title: "Oferta ALUWIK - Kompleksowa stolarka aluminiowa",
    description: "Okna, drzwi, fasady, ogrody zimowe z profili Aluprof i Ponzio.",
  },
};

export default function OfferPage() {
  return <OfferPageClient />;
}
