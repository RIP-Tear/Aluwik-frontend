import React from "react";

const BASE_URL = "https://aluwik.pl";

interface JsonLdProps {
  data: Record<string, any>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// Organization Schema
export const organizationSchema = {
  "@context": "https://schema.org",
  "@id": `${BASE_URL}/#organization`,
  "@type": "Organization",
  name: "ALUWIK",
  url: BASE_URL,
  logo: `${BASE_URL}/logos/logo.svg`,
  description:
    "ALUWIK to producent wysokiej jakości stolarki aluminiowej: okien, drzwi, fasad i ogrodów zimowych.",
  foundingDate: "2010",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Aleja Solidarności 8",
    addressLocality: "Tczew",
    postalCode: "83-110",
    addressCountry: "PL",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+48-609-604-571",
      contactType: "customer service",
      areaServed: "PL",
      availableLanguage: "Polish",
    },
    {
      "@type": "ContactPoint",
      telephone: "+48-886-347-417",
      contactType: "sales",
      areaServed: "PL",
      availableLanguage: "Polish",
    },
  ],
  sameAs: [
    "https://www.facebook.com/profile.php?id=61577515076852",
    "https://www.instagram.com/aluwik_pl/",
  ],
};

// LocalBusiness Schema
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${BASE_URL}/#localbusiness`,
  parentOrganization: { "@id": `${BASE_URL}/#organization` },
  areaServed: { "@type": "AdministrativeArea", name: "Województwo pomorskie" },
  hasMap: "https://www.google.com/maps/search/?api=1&query=54.0892,18.7767",
  sameAs: [
    "https://www.facebook.com/profile.php?id=61577515076852",
    "https://www.instagram.com/aluwik_pl/",
  ],
  name: "ALUWIK - Stolarka Aluminiowa",
  image: `${BASE_URL}/logos/logo.svg`,
  description:
    "Producent stolarki aluminiowej w Tczewie. Oferujemy okna, drzwi, fasady i ogrody zimowe z profili Aluprof i Ponzio.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Aleja Solidarności 8",
    addressLocality: "Tczew",
    addressRegion: "Pomorskie",
    postalCode: "83-110",
    addressCountry: "PL",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 54.0892,
    longitude: 18.7767,
  },
  url: BASE_URL,
  telephone: "+48-609-604-571",
  priceRange: "$$",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "16:00",
    },
  ],
};

// Website Schema
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  url: BASE_URL,
  name: "ALUWIK",
  description: "Producent stolarki aluminiowej",
  publisher: {
    "@id": `${BASE_URL}/#organization`,
  },
  inLanguage: "pl-PL",
};

export const serviceCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Oferta ALUWIK",
  itemListOrder: "https://schema.org/ItemListUnordered",
  numberOfItems: 5,
  itemListElement: [
    {
      "@type": "Service",
      position: 1,
      name: "Okna aluminiowe",
      url: `${BASE_URL}/oferta/okna-aluminiowe/`,
      provider: { "@id": `${BASE_URL}/#localbusiness` },
    },
    {
      "@type": "Service",
      position: 2,
      name: "Drzwi aluminiowe",
      url: `${BASE_URL}/oferta/drzwi-aluminiowe/`,
      provider: { "@id": `${BASE_URL}/#localbusiness` },
    },
    {
      "@type": "Service",
      position: 3,
      name: "Fasady aluminiowe",
      url: `${BASE_URL}/oferta/fasady/`,
      provider: { "@id": `${BASE_URL}/#localbusiness` },
    },
    {
      "@type": "Service",
      position: 4,
      name: "Ogrody zimowe",
      url: `${BASE_URL}/oferta/ogrody-zimowe/`,
      provider: { "@id": `${BASE_URL}/#localbusiness` },
    },
    {
      "@type": "Service",
      position: 5,
      name: "Systemy przesuwne",
      url: `${BASE_URL}/oferta/systemy-drzwi-przesuwanych/`,
      provider: { "@id": `${BASE_URL}/#localbusiness` },
    },
  ],
};

// Breadcrumb utility function
export const createBreadcrumbSchema = (items: Array<{ name: string; url: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});
