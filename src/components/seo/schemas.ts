// Product/Service Schema helpers for offer pages

const BASE_URL = "https://aluwik.pl";

export const createProductSchema = ({
  name,
  description,
  image,
  url,
  category = "Stolarka aluminiowa",
}: {
  name: string;
  description: string;
  image: string;
  url: string;
  category?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name,
  description,
  image: `${BASE_URL}${image}`,
  url: `${BASE_URL}${url}`,
  brand: {
    "@type": "Brand",
    name: "ALUWIK",
  },
  manufacturer: {
    "@type": "Organization",
    name: "ALUWIK",
    url: BASE_URL,
  },
  category,
  additionalProperty: [
    {
      "@type": "PropertyValue",
      name: "Material",
      value: "Aluminium",
    },
    {
      "@type": "PropertyValue",
      name: "Producent profili",
      value: "Aluprof, Ponzio",
    },
  ],
});

export const createServiceSchema = ({
  name,
  description,
  url,
  serviceType = "Produkcja i montaż stolarki aluminiowej",
}: {
  name: string;
  description: string;
  url: string;
  serviceType?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType,
  name,
  description,
  url: `${BASE_URL}${url}`,
  provider: { "@id": `${BASE_URL}/#localbusiness` },
  areaServed: {
    "@type": "State",
    name: "Pomorskie",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Oferta ALUWIK",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
          description,
        },
      },
    ],
  },
});

export const createFAQSchema = (
  questions: Array<{ question: string; answer: string }>
) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
});

export const createBlogPostingSchema = ({
  title,
  description,
  image,
  url,
  datePublished,
  dateModified,
  author = "ALUWIK",
}: {
  title: string;
  description: string;
  image: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: title,
  description,
  image: image.startsWith("http") ? image : `${BASE_URL}${image}`,
  url: `${BASE_URL}${url}`,
  datePublished,
  dateModified: dateModified || datePublished,
  author: {
    "@type": "Organization",
    name: author,
    url: BASE_URL,
  },
  publisher: {
    "@type": "Organization",
    name: "ALUWIK",
    url: BASE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${BASE_URL}/logos/logo.svg`,
    },
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${BASE_URL}${url}`,
  },
  inLanguage: "pl-PL",
});
