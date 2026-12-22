import type { Metadata } from "next";
import { SectionLink } from "@/components/SectionLink";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { CTABand } from "@/components/CTABand";
import { portfolioPage, home } from "@/content/pages";
import { galleries, galleryCopy } from "@/content/portfolio";
import { testimonials } from "@/content/testimonials";
import { seo } from "@/content/seo";

export const metadata: Metadata = {
  title: seo.portfolio.title,
  description: seo.portfolio.description,
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <Hero
        titleTop={portfolioPage.hero.title}
        image={portfolioPage.hero.image}
        imageAlt={portfolioPage.hero.imageAlt}
      />

      {galleries.map((gallery) => (
        <Section key={gallery.slug} id={gallery.slug} compact>
          <div className="mb-16 text-center">
            <span aria-hidden="true" className="brand-sprig mx-auto mb-6 w-28 text-mauve" />
            <h2 className="text-display-xs">{gallery.title}</h2>
            <p className="mt-5 text-body uppercase tracking-heading text-evergreen">
              <a
                href={gallery.venue.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-block"
              >
                {gallery.venue.name}
                <span className="sr-only"> {galleryCopy.newTab}</span>
              </a>
            </p>
          </div>
          <Gallery images={gallery.images} />
          <SectionLink href="/contact">{portfolioPage.galleryEnquire}</SectionLink>
        </Section>
      ))}

      <Testimonials items={testimonials} />

      <CTABand {...home.cta} />
    </>
  );
}
