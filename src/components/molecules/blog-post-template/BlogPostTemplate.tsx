import HeroText from "@/components/molecules/hero-text/HeroText";
import PageSection from "@/components/atoms/page-section/PageSection";
import { Heading } from "@/components/atoms/heading/Heading";
import { Text } from "@/components/atoms/text/Text";
import { Button } from "@/components/atoms/button/Button";
import Image from "next/image";
import { blogPosts } from "@/utils/mock/blogPosts";
import { MoveUpRight } from "lucide-react";

const offerLinkByPostSlug: Record<string, { href: string; label: string }> = {
  "fabryka-okien-aluminiowych": {
    href: "/oferta/okna-aluminiowe",
    label: "Zobacz ofertę okien aluminiowych",
  },
  "okna-aluminiowe-na-wymiar": {
    href: "/oferta/okna-aluminiowe",
    label: "Sprawdź okna aluminiowe na wymiar",
  },
  "montaz-fasad-aluminiowych": {
    href: "/oferta/fasady",
    label: "Zobacz ofertę fasad aluminiowych",
  },
  "producent-stolarki-aluminiowej": {
    href: "/oferta",
    label: "Poznaj pełną ofertę ALUWIK",
  },
  "szklane-scianki-dzialowe-biuro": {
    href: "/oferta/scianka-dzialowa-szklana",
    label: "Zobacz ścianki działowe szklane",
  },
  "swietliki-dachowe-aluminiowe": {
    href: "/oferta/swietliki-dachowe",
    label: "Sprawdź świetliki dachowe",
  },
  "zabudowy-aluminiowe": {
    href: "/oferta/zabudowania-zewnetrzne",
    label: "Zobacz zabudowania aluminiowe",
  },
  "okna-tczew": {
    href: "/oferta/okna-aluminiowe",
    label: "Sprawdź ofertę okien aluminiowych",
  },
  "drzwi-aluminiowe-tczew": {
    href: "/oferta/drzwi-aluminiowe",
    label: "Zobacz drzwi aluminiowe",
  },
  "pergole-tczew": {
    href: "/oferta/zadaszenia-tarasow",
    label: "Poznaj zadaszenia tarasów",
  },
  "ogrod-zimowy-idealny": {
    href: "/oferta/ogrody-zimowe",
    label: "Zobacz ogrody zimowe",
  },
  "zalety-drzwi-przesuwnych": {
    href: "/oferta/systemy-drzwi-przesuwanych",
    label: "Sprawdź systemy drzwi przesuwnych",
  },
  "drzwi-przeciwpozarowe": {
    href: "/oferta/drzwi-przeciwpozarowe",
    label: "Zobacz drzwi przeciwpożarowe",
  },
};

type BlogPostSection = {
  heading: string;
  text?: string;
  bulletList?: string[];
  numberedList?: string[];
};

type BlogPostTemplateProps = {
  slug: string;
  title: string;
  highlightWords: string[];
  heroImage: { src: string; alt: string };
  sections: BlogPostSection[];
};

const BlogPostTemplate = ({
  slug,
  title,
  highlightWords,
  heroImage,
  sections,
}: BlogPostTemplateProps) => {
  const relatedPosts = blogPosts.filter(post => post.href !== slug).slice(0, 3);
  const relatedOffer = offerLinkByPostSlug[slug];

  return (
    <>
      <HeroText label={title} highlightWords={highlightWords} />

      <PageSection className="bg-black text-white">
        <div className="flex flex-col lg:flex-row gap-10 mb-5 sm:mb-[50px]">
          {/* Lewa kolumna */}
          <div className="lg:w-3/4 space-y-8 leading-relaxed my-10">
            {sections.map((section, index) => (
              <div key={`${section.heading}-${index}`} className="space-y-4">
                <Heading label={section.heading} as="h2" size={24} className="text-orangeAccent" />
                
                {section.text && <Text text={section.text} size={16} />}
                
                {section.bulletList && (
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    {section.bulletList.map((item, idx) => (
                      <li key={idx} className="text-white text-[16px] leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                
                {section.numberedList && (
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    {section.numberedList.map((item, idx) => (
                      <li key={idx} className="text-white text-[16px] leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            ))}
          </div>

          {/* Prawa kolumna */}
          <div className="lg:w-1/4 flex flex-col gap-6 mt-0 sm:mt-10">
            <div className="relative w-full h-[250px] rounded-xl overflow-hidden border-2 border-orangeAccent">
              <Image src={heroImage.src} alt={heroImage.alt} fill className="object-cover" />
            </div>

            {relatedOffer && (
              <div className="rounded-xl border border-orangeAccent bg-white p-4">
                <Heading
                  label="Powiązana oferta"
                  as="h4"
                  size={18}
                  className="mb-3 text-orangeAccent"
                />
                <Button label={relatedOffer.label} color="black" size={14} href={relatedOffer.href} />
              </div>
            )}

            <div className="border border-orangeAccent" />

            {/* Related posts (lokalnie osadzone) */}
            <div className="space-y-4">
              <Heading label="Zobacz inne posty" as="h4" size={18} className="text-orangeAccent" />
              <div className="grid gap-4">
                {relatedPosts.map(post => (
                  <div
                    key={post.href}
                    className="relative flex flex-col border border-orangeAccent bg-white rounded-xl overflow-hidden hover:shadow-md transition"
                  >
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <Text
                        as="span"
                        text={post.title}
                        size={14}
                        className="text-orangeAccent leading-snug mb-3"
                      />
                      <div className="flex justify-end mt-4">
                        <Button
                          label="Czytaj"
                          color="black"
                          size={14}
                          icon={<MoveUpRight size={14} />}
                          href={`/blog/${post.href}`}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageSection>
    </>
  );
};

export default BlogPostTemplate;
