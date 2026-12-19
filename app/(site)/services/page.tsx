import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Section, SectionIntro } from "@/components/Section";
import { SplitFeature } from "@/components/SplitFeature";
import { ImageBand } from "@/components/ImageBand";
import { NumberedCards } from "@/components/NumberedCards";
import { Testimonials } from "@/components/Testimonials";
import { CTABand } from "@/components/CTABand";
import { Reveal } from "@/components/Reveal";
import { servicesPage, home } from "@/content/pages";
import { services, process } from "@/content/services";
import { testimonials } from "@/content/testimonials";
import { seo } from "@/content/seo";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: seo.services.title,
  description: seo.services.description,
  alternates: { canonical: "/services" },
};

/**
 * Service structured data, one entry per offering.
 *
 * Lets search engines and AI assistants answer "does X do elopements" or
 * "who does wedding florals near Guelph" with this business as the
 * source, rather than only matching on the page text.
 */
function ServicesSchema() {
  const json = services.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.summary,
    serviceType: s.name,
    areaServed: site.location.serviceArea,
    provider: {
      "@type": "Florist",
      name: site.name,
      url: site.url,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.location.city,
        addressRegion: site.location.regionCode,
        addressCountry: site.location.countryCode,
      },
    },
  }));

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export default function ServicesPage() {
  return (
    <>
      <Hero
        titleTop={servicesPage.hero.title}
        subtitle={servicesPage.hero.subtitle}
        image={servicesPage.hero.image}
        imageAlt={servicesPage.hero.imageAlt}
      />

      <Section width="content" compact>
        <SectionIntro body={servicesPage.intro.body} />
      </Section>

      {/* One detail block per service, alternating sides. */}
      {services.map((service, i) => (
        <SplitFeature
          key={service.slug}
          id={service.slug}
          title={service.name}
          body={service.body}
          bullets={service.includes}
          image={service.image}
          imageAlt={service.imageAlt}
          side={i % 2 === 0 ? "left" : "right"}
          mat={i % 2 === 0 ? "sandstone" : "wisteria"}
        />
      ))}

      <Section width="content" compact>
        <Reveal className="border border-ink/10 border-t-2 border-t-evergreen bg-cream/60 px-6 py-12 text-center md:px-14 md:py-16">
          <span aria-hidden="true" className="brand-sprig mx-auto mb-5 w-28 text-mauve" />
          <p className="eyebrow text-evergreen">{servicesPage.calculator.eyebrow}</p>
          <h2 className="mt-7 text-display-xs">{servicesPage.calculator.title}</h2>
          <p className="mt-7">{servicesPage.calculator.body}</p>
          <Link href={servicesPage.calculator.href} className="eyebrow btn mt-10">
            {servicesPage.calculator.link}
          </Link>
        </Reveal>
      </Section>

      <ImageBand {...servicesPage.band} height="sm" />

      <Section>
        <SectionIntro eyebrow={servicesPage.process.eyebrow} title={servicesPage.process.title} />
        <div className="mt-16">
          <NumberedCards items={process} />
        </div>
      </Section>

      <Testimonials items={testimonials} />

      <CTABand {...home.cta} />
      <ServicesSchema />
    </>
  );
}
