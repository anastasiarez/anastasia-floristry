import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { ImageBand } from "@/components/ImageBand";
import { Section, SectionIntro } from "@/components/Section";
import { SplitFeature } from "@/components/SplitFeature";
import { Testimonials } from "@/components/Testimonials";
import { Gallery } from "@/components/Gallery";
import { SectionLink } from "@/components/SectionLink";
import { VendorBand } from "@/components/VendorBand";
import { CTABand } from "@/components/CTABand";
import { home } from "@/content/pages";
import { testimonials } from "@/content/testimonials";
import { recentWork } from "@/content/portfolio";
import { seo } from "@/content/seo";

export const metadata: Metadata = {
  description: seo.home.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero {...home.hero} full />

      <SplitFeature {...home.approach} side="left" spacious imageSize="third" />

      <ImageBand {...home.divider} />

      <SplitFeature {...home.bio} side="right" />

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
