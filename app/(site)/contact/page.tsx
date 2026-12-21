import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Section, SectionIntro } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { contactPage } from "@/content/pages";
import { headerPhoto, site } from "@/content/site";
import { seo } from "@/content/seo";

export const metadata: Metadata = {
  title: seo.contact.title,
  description: seo.contact.description,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Hero
        titleTop={contactPage.heading.title}
        image={headerPhoto.image}
        imageAlt={headerPhoto.imageAlt}
      />

      <Section width="content">
        <SectionIntro body={contactPage.intro.body} />

        <div id="inquiry" className="mt-16 border border-ink/10 border-t-2 border-t-evergreen bg-cream/60 px-6 py-10 md:px-12 md:py-14">
          <ContactForm />
        </div>

        <p className="mt-16 text-center text-body-sm">
          {contactPage.emailLead}{" "}
          <a href={`mailto:${site.contact.email}`} className="link-underline text-evergreen">
            {site.contact.email}
          </a>
        </p>
      </Section>
    </>
  );
}
