import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Section, SectionIntro } from "@/components/Section";
import { SplitFeature } from "@/components/SplitFeature";
import { Testimonials } from "@/components/Testimonials";
import { Gallery } from "@/components/Gallery";
import { SectionLink } from "@/components/SectionLink";
import { VendorBand } from "@/components/VendorBand";
import { CTABand } from "@/components/CTABand";
import { home } from "@/content/pages";
import { testimonials } from "@/content/testimonials";
import { portfolioCovers, recentWork } from "@/content/portfolio";
import { seo } from "@/content/seo";

export const metadata: Metadata = {
  description: seo.home.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero {...home.hero} full />

      <SplitFeature {...home.approach} side="left" spacious stretchImage />

      <Section compact>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-5">
          {portfolioCovers.map((item, index) => {
            const last = index === portfolioCovers.length - 1;
            return (
              <li key={item.slug} className={last ? "col-span-2 md:col-span-1" : ""}>
                <Link
                  href={`/portfolio#${item.slug}`}
                  className={`group relative block overflow-hidden bg-wisteria/20 ${
                    last ? "aspect-4/3 md:aspect-5/7" : "aspect-5/7"
                  }`}
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes={
                      last
                        ? "(min-width: 768px) 20vw, 100vw"
                        : "(min-width: 768px) 20vw, 50vw"
                    }
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <SplitFeature {...home.bio} side="right" />

      <Section compact surface="wisteria">
        <SectionIntro {...home.creativeApproach} />
      </Section>

      <Testimonials items={testimonials} />

      <Section>
        <SectionIntro title={home.featured.title} sprig={false} />
        <div className="mt-16">
          <Gallery images={recentWork} preview />
        </div>
        <SectionLink href="/portfolio">{home.featured.link}</SectionLink>
      </Section>

      <VendorBand />

      <CTABand {...home.cta} />
    </>
  );
}
