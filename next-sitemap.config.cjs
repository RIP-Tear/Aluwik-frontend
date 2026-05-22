/** @type {import('next-sitemap').IConfig} */
const lastModifiedByPath = {
  "/blog/fabryka-okien-aluminiowych/": "2026-03-01T00:00:00.000Z",
  "/blog/okna-aluminiowe-na-wymiar/": "2026-04-01T00:00:00.000Z",
  "/blog/montaz-fasad-aluminiowych/": "2026-05-01T00:00:00.000Z",
  "/blog/markizy-tczew/": "2026-01-05T00:00:00.000Z",
  "/blog/producent-stolarki-aluminiowej/": "2025-12-01T00:00:00.000Z",
  "/blog/szklane-scianki-dzialowe-biuro/": "2025-11-25T00:00:00.000Z",
  "/blog/ogrod-zimowy-idealny/": "2025-11-20T00:00:00.000Z",
  "/blog/drzwi-przeciwpozarowe/": "2025-11-15T00:00:00.000Z",
  "/blog/okna-tczew/": "2025-11-10T00:00:00.000Z",
  "/blog/drzwi-aluminiowe-tczew/": "2025-11-01T00:00:00.000Z",
  "/blog/zabudowy-aluminiowe/": "2025-10-20T00:00:00.000Z",
  "/blog/swietliki-dachowe-aluminiowe/": "2025-10-15T00:00:00.000Z",
  "/blog/pergole-tczew/": "2025-10-05T00:00:00.000Z",
  "/blog/tarasy-kompozytowe/": "2025-09-20T00:00:00.000Z",
  "/blog/zalety-drzwi-przesuwnych/": "2025-09-15T00:00:00.000Z",
};

module.exports = {
  siteUrl: "https://aluwik.pl",
  generateRobotsTxt: true,
  outDir: "./out",
  changefreq: "weekly",
  priority: 0.7,
  sitemapSize: 5000,
  generateIndexSitemap: false,
  exclude: ["/server-sitemap.xml"],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    additionalSitemaps: ["https://aluwik.pl/sitemap.xml"],
  },
  transform: async (config, path) => {
    const lastmod = lastModifiedByPath[path];

    // Strona główna - najwyższy priorytet
    if (path === "/") {
      return {
        loc: path,
        changefreq: "daily",
        priority: 1.0,
      };
    }

    // Strony ofert - wysoki priorytet
    if (path.startsWith("/oferta/") && path !== "/oferta/") {
      return {
        loc: path,
        changefreq: "monthly",
        priority: 0.9,
      };
    }

    // Strona oferty główna
    if (path === "/oferta/") {
      return {
        loc: path,
        changefreq: "weekly",
        priority: 0.9,
      };
    }

    // Artykuły blogowe
    if (path.startsWith("/blog/") && path !== "/blog/") {
      return {
        loc: path,
        changefreq: "monthly",
        priority: 0.7,
        ...(lastmod ? { lastmod } : {}),
      };
    }

    // Strona bloga główna
    if (path === "/blog/") {
      return {
        loc: path,
        changefreq: "weekly",
        priority: 0.8,
      };
    }

    // Strona kontaktu
    if (path === "/kontakt/") {
      return {
        loc: path,
        changefreq: "monthly",
        priority: 0.8,
      };
    }

    // Strona o firmie
    if (path === "/o-firmie/") {
      return {
        loc: path,
        changefreq: "monthly",
        priority: 0.7,
      };
    }

    // Realizacje
    if (path === "/realizacje/") {
      return {
        loc: path,
        changefreq: "weekly",
        priority: 0.8,
      };
    }

    // Pozostałe strony
    return {
      loc: path,
      changefreq: config.changefreq,
      priority: config.priority,
    };
  },
};
