# SEO - ALUWIK Frontend

## Stan obecny

### Sitemap i robots
- `src/app/sitemap.ts` - generowana przy buildzie z `blogPosts` i `offerPages` (`lastmod` z dat wpisów bloga).
- `src/app/robots.ts` - wskazuje na `https://aluwik.pl/sitemap.xml`.
- Po wdrożeniu prześlij sitemap w Google Search Console i Bing Webmaster Tools.

### Structured data (`src/components/seo`)
- `Organization`, `HomeAndConstructionBusiness` (powiązane przez `@id`), `WebSite`, `ItemList` usług - w layoucie.
- `Service` (provider przez `@id`) i `Product` (bez ceny) - strony ofert.
- `BlogPosting` - artykuły. `FAQPage` - strona główna (Google nie pokazuje już FAQ rich results dla firm, ale schema jest poprawna).
- Dane kontaktowe w schema muszą zgadzać się z tym, co widać na stronie (telefon, adres, godziny).
- `BreadcrumbList` został usunięty ze stron, bo nie ma widocznych breadcrumbs. Komponent `Breadcrumbs.tsx` (renderuje UI + schema) jest gotowy do użycia.

### Metadane
- Każda strona ma własny `title`, `description`, canonical, Open Graph (z obrazem, `siteName`, `locale`) i Twitter Card.
- `keywords` nie są używane (Google i Bing je ignorują).

## Do zrobienia

- Treści: nowe artykuły (ostatni z 2026-05), strony pod miasta (Gdańsk, Gdynia, Starogard, Malbork), osobne strony realizacji.
- Google Business Profile: opinie, zdjęcia realizacji, spójne NAP.
- Widoczne breadcrumbs na stronach ofert i bloga (komponent `Breadcrumbs`).
- Autor wpisów bloga jako osoba (E-E-A-T) w `createBlogPostingSchema`.
- Core Web Vitals: zmierzyć w PageSpeed Insights (podejrzane: Lenis, framer-motion, `images.unoptimized`), sprawdzić `priority` na obrazach hero.
- Alt-y obrazków: uzupełnić tam, gdzie są puste lub generyczne.
- Bing Webmaster Tools + IndexNow (Bing zasila ChatGPT i Copilot).
