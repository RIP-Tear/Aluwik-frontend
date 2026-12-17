import type { MetadataRoute } from "next";
import { blogPosts, blogSlugs } from "@/utils/blogPosts";
import { offerSlugs } from "@/utils/offerPages";

export const dynamic = "force-static";

const BASE_URL = "https://aluwik.pl";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["/", "/oferta/", "/blog/", "/realizacje/", "/o-firmie/", "/kontakt/", "/regulamin/"];

  return [
    ...staticPages.map(path => ({ url: `${BASE_URL}${path}` })),
    ...offerSlugs.map(slug => ({ url: `${BASE_URL}/oferta/${slug}/` })),
    ...blogSlugs.map(slug => {
      const date = blogPosts[slug].date;
      return {
        url: `${BASE_URL}/blog/${slug}/`,
        ...(date ? { lastModified: new Date(date) } : {}),
      };
    }),
  ];
}
