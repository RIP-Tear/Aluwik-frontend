import type { Metadata } from "next";
import { Navbar } from "@/components/molecules/navbar/Navbar";
import ContactTemplate from "@/templates/ContactTemplate";
import { Footer } from "@/components/molecules/footer/Footer";
import HolidayNavbar from "@/components/molecules/holiday-navbar/HolidayNavbar";

export const metadata: Metadata = {
  title: "Kontakt - producent stolarki aluminiowej Tczew",
  description:
    "Skontaktuj się z ALUWIK - producentem stolarki aluminiowej w Tczewie. Telefon: 609 604 571, 886 347 417. Adres: Aleja Solidarności 8, 83-110 Tczew. Zapytaj o wycenę!",
  alternates: {
    canonical: "https://aluwik.pl/kontakt/",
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
    title: "Kontakt - ALUWIK Tczew",
    description:
      "Telefon: 609 604 571, 886 347 417. Adres: Aleja Solidarności 8, 83-110 Tczew.",
    url: "https://aluwik.pl/kontakt/",
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://aluwik.pl/og-image.jpg"],
    title: "Kontakt - ALUWIK Tczew",
    description: "Skontaktuj się z nami: 609 604 571, Tczew",
  },
};

export default function ContactPage() {
  return (
    <>
      <HolidayNavbar />
      <Navbar />
      <ContactTemplate />
      <Footer />
    </>
  );
}
