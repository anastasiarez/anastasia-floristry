/**
 * TESTIMONIALS
 *
 * Used by the rotating testimonial band. Quotes are excerpts from real Google
 * reviews of Anastasia Floristry, each linked back to the full review on
 * Google. Keep them short here and update them if the Google listing changes.
 */

export type Testimonial = {
  quote: string;
  /** Reviewer name as it appears on Google. */
  author: string;
  /** Optional context line, e.g. venue or event type. */
  context?: string;
  /** Direct Google share link to this review. */
  url: string;
};

export const testimonials: Testimonial[] = [
  {
    quote: `Anastasia was absolutely amazing to work with! She went above and beyond anything we could have ever expected, and we couldn't be happier with how everything turned out.`,
    author: "Sarina Ferreira",
    url: "https://maps.app.goo.gl/euNteKpMqeXhuxDj7",
  },
  {
    quote: `We chose to support a local small business for our wedding, and it was one of the best decisions we made. Anastasia completely exceeded our expectations with the most breathtaking florals.`,
    author: "Megan Roy",
    url: "https://maps.app.goo.gl/msPouCcmYXPDPhWX9",
  },
  {
    quote: `Anastasia completely blew us away with our stunning wedding florals! I will never forget walking into the reception room for the first time- my jaw dropped! I had never seen work like this in person, it was like something out of a magazine!`,
    author: "Emily Nieuwenhuis",
    url: "https://maps.app.goo.gl/USgomwACGVUCfizD6",
  },
  {
    quote: `Anastasia was truly a dream to work with for our wedding. From our very first phone call, we were blown away by the vision board she created for us, and it immediately showed how thoughtful, creative, and detail-oriented she is.`,
    author: "Guliana Dupler",
    url: "https://maps.app.goo.gl/X62RQbAZtfYBKvzp7",
  },
  {
    quote: `Anastasia was an absolute dream to work with from start to finish.`,
    author: "Hayley McMillan",
    url: "https://maps.app.goo.gl/6EunjFm2ZZAAtMEKA",
  },
];

/** Fixed labels around the testimonial band. */
export const testimonialsCopy = {
  accent: "kind words",
  /** Visible link on each review slide. */
  link: "Read the full review on Google",
  /** Arrow buttons in the testimonial carousel. */
  prev: "Previous review",
  next: "Next review",
  /** Read after each link by screen readers. */
  newTab: "(opens in a new tab)",
  dotLabel: (n: number, total: number) => `Show testimonial ${n} of ${total}`,
};
