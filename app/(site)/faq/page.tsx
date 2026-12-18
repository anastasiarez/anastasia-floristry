import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Section, SectionIntro } from "@/components/Section";
import { CTABand } from "@/components/CTABand";
import { faqs } from "@/content/faq";
import { seo } from "@/content/seo";
import { faqPage, home } from "@/content/pages";
import { headerPhoto } from "@/content/site";

export const metadata: Metadata = {
  title: seo.faq.title,
  description: seo.faq.description,
  alternates: { canonical: "/faq" },
};

/**
 * FAQPage structured data.
 *
 * This is what puts answers into Google's answer boxes and makes the page
 * quotable by AI assistants. The schema must contain the same text the user
 * sees, so it is generated from the same source as the visible list.
 */
function FaqSchema() {
  const json = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export default function FaqPage() {
  return (
    <>
      <Hero
        titleTop={faqPage.title}
        eyebrow={faqPage.eyebrow}
        image={headerPhoto.image}
        imageAlt={headerPhoto.imageAlt}
      />

      <Section width="content">
        <SectionIntro body={faqPage.body} />

        {/* Plain dl rather than accordions: every answer is in the initial
            HTML with no interaction needed, which is what crawlers and AI
            assistants read. */}
        <dl className="mt-16 space-y-12">
          {faqs.map((f, i) => (
            <div key={f.question} className="border-t border-evergreen/20 pt-10 first:border-t-0 first:pt-0">
              {/* A heading inside the dt: screen readers can jump question to
                  question, and the dl keeps the question/answer pairing. */}
              <dt className="flex items-baseline gap-4">
                <span aria-hidden="true" className="eyebrow shrink-0 text-mauve-tx">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="text-display-2xs tracking-heading">{f.question}</h2>
              </dt>
              <dd className="mt-5">{f.answer}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CTABand {...home.cta} />
      <FaqSchema />
    </>
  );
}
