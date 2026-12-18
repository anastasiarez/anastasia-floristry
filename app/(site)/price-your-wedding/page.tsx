import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Section, SectionIntro } from "@/components/Section";
import { ProposalCalculator } from "@/components/ProposalCalculator";
import { CTABand } from "@/components/CTABand";
import { calculatorPage, home } from "@/content/pages";
import { seo } from "@/content/seo";

export const metadata: Metadata = {
  title: seo.priceYourWedding.title,
  description: seo.priceYourWedding.description,
  alternates: { canonical: "/price-your-wedding" },
};

export default function PriceYourWeddingPage() {
  return (
    <>
      <Hero
        eyebrow={calculatorPage.hero.eyebrow}
        titleTop={calculatorPage.hero.title}
        subtitle={calculatorPage.hero.subtitle}
        image={calculatorPage.hero.image}
        imageAlt={calculatorPage.hero.imageAlt}
      />

      <Section width="content">
        <SectionIntro body={calculatorPage.intro.body} />
        <div className="mt-16">
          <ProposalCalculator />
        </div>
      </Section>

      <CTABand {...home.cta} />
    </>
  );
}
