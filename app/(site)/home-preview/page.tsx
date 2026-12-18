import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import { Section, SectionIntro } from "@/components/Section";
import { SplitFeature } from "@/components/SplitFeature";
import { Testimonials } from "@/components/Testimonials";
import { Gallery } from "@/components/Gallery";
import { SectionLink } from "@/components/SectionLink";
import { VendorBand } from "@/components/VendorBand";
import { CTABand } from "@/components/CTABand";
import { home } from "@/content/pages";
import { services } from "@/content/services";
import { Reveal } from "@/components/Reveal";
import { FromPrice } from "@/components/FromPrice";
import { testimonials } from "@/content/testimonials";
import { recentWork } from "@/content/portfolio";
import { sageBird } from "@/content/site";
import { seo } from "@/content/seo";

export const metadata: Metadata = {
  description: seo.home.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero {...home.hero} full />

      <SplitFeature {...home.approach} side="left" spacious />

      <Section className="relative overflow-hidden" surface="wisteria">
        <Image
          src={sageBird.src}
          alt={sageBird.alt}
          width={1200}
          height={1241}
          sizes="(min-width: 115.39rem) 90rem, (min-width: 46.16rem) 78vw, 36rem"
          className="pointer-events-none absolute left-0 top-0 z-0 h-auto w-(--size-bird-soft) -scale-x-100 select-none opacity-25"
        />
        <div className="relative z-10">
          <SectionIntro eyebrow={home.services.eyebrow} title={home.services.title} />
          <div className="mt-20">
            {/* One card per package, each with its photo, linking to its
                section on /services. Mirrors the packages, so any count works. */}
            <ul className="grid gap-12 md:grid-cols-2 md:gap-10">
              {services.map((s, i) => (
                <li key={s.slug}>
                  <Reveal delay={i * 90}>
                    <a href={`/services#${s.slug}`} className="group block">
                      <div className="relative aspect-4/5 overflow-hidden">
                        <Image
                          src={s.image}
                          alt={s.imageAlt}
                          fill
                          sizes="(min-width: 82.5rem) 36rem, (min-width: 768px) 45vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <h3 className="mt-8 text-display-2xs tracking-heading">{s.name}</h3>
                      <p className="mt-5 text-body-sm">{s.summary}</p>
                    </a>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
          <FromPrice href="/services" linkLabel={home.services.link} />
        </div>
      </Section>

      <Section>
        <SectionIntro eyebrow={home.featured.eyebrow} title={home.featured.title} />
        <div className="mt-16">
          <Gallery images={recentWork} preview />
        </div>
        <SectionLink href="/portfolio">{home.featured.link}</SectionLink>
      </Section>

      <Testimonials items={testimonials} />

      <VendorBand />

      <CTABand {...home.cta} />
    </>
  );
}
