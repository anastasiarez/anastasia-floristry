import { pricing, services } from "./services";
import { headerPhoto } from "./site";

/**
 * PAGE COPY
 *
 * Every piece of user-facing text that is not a service, gallery or
 * testimonial. All placeholder, written to the right length per slot.
 */

/** The temporary holding page shown at "/" while the full site is rebuilt. */
export const holding = {
  /** Browser tab title and search snippet for the holding page. */
  metaTitle: `We are reimagining our website`,
  metaDescription: `Anastasia Floristry is reimagining its website. Please find us on Instagram.`,
  /** Two short lines, shown stacked. */
  heading: [`We are reimagining`, `our website.`],
  /** The word "Instagram" after this is the link. */
  instagramLead: `Please find us on`,
  instagramLink: `Instagram`,
  /** Describes the logo image for screen readers. */
  logoAlt: `Anastasia Floristry, Weddings & Events`,
  logoLinkLabel: `Anastasia Floristry on Instagram`,
};

export const home = {
  featured: {
    title: "Our recent work",
    link: "See the portfolio",
  },
  hero: {
    // The looping video's poster is also the still fallback (and what reduced
    // motion, or no JavaScript, shows). The film moves from the reception
    // tables in front of the library shelves to a close-up of the blooms.
    image: "/video/hero-poster.jpg",
    imageAlt:
      "A candlelit wedding reception table with blush and ivory floral centerpieces and glass candleholders in front of dark wood library shelves",
    video: "/video/hero.mp4",
    titleLines: [
      { before: "Wedding ", accent: "florals", after: " that look" },
      { before: "and feel just ", accent: "like you" },
    ],
    subtitle: "Artful · Romantic · Refined",
    cta: { label: "begin your experience", href: "/contact#inquiry" },
    scrim: true,
  },
  approach: {
    eyebrow: "Welcome",
    title: "Flowers that belong to the day they were made for",
    body: [
      `Your inspiration is only the beginning. You want a florist who understands your vision, brings fresh ideas to the table and gives you the confidence that every detail will be taken care of. We are here for you.`,
      `At Anastasia Floristry, we design romantic, abundant wedding florals inspired by your aesthetic, your venue and the beauty of the season. From the initial concept to the final installation, we create with love, perfect the details and genuinely care about you.`,
      { lead: `Our goal is simple`, rest: `: for you to enjoy the experience, trust the process and walk into a room that takes your breath away.` },
      `Based in Waterloo Region, we design weddings and events across Southern Ontario`,
    ],
    cta: { label: "Let's get started", href: "/services" },
    image: "/images/home/approach.jpg",
    imageAlt: "A smiling bride in a white lace gown and veil holding a bouquet of blush pink and white blooms outside a stone building",
  },
  divider: {
    image: "/images/home/divider.jpg",
    imageAlt:
      "A brick hall with stone arches set for a wedding reception, long tables of white linen and green bottles on either side of a central table dressed with blush and white flowers and greenery",
  },
  bio: {
    title: "Hi, I am Anastasia",
    body: [
      `I grew up in rural Ukraine, where gardens were part of everyday life and flowers were simply there. That love stayed with me through years of corporate work, until I finally gave in to it and came back to flowers.`,
      `As a floral designer, I get to spend my days creating beauty and building real connections with the people I design for. Those connections are what let me shape flowers that feel personal, like they belong to your story rather than a template.`,
      { lead: `My style is romantic, generous and a little wild`, rest: `, inspired by the garden and by what is at its best in the season. Whether a day calls for loose, abundant arrangements or something quieter and more modern, I am drawn to softness, movement and arrangements that look gathered rather than forced.` },
      `Think of me as your floral partner, here to make the process feel easy and your day feel unmistakably yours.`,
    ],
    cta: { label: "more about me ➛", href: "/about" },
    image: "/images/home/anastasia.jpg",
    imageAlt:
      "Anastasia arranging pale pink roses and greenery among white table settings in a brick hall with arched columns",
  },
  cta: {
    title: "Tell us what you are planning",
    body: `Dates book up well ahead, particularly through summer and early autumn. Reach out and we will let you know what is open.`,
    button: { label: "Enquire", href: "/contact" },
    image: "/images/home/cta.jpg",
    imageAlt: "Floral arrangement by Anastasia Floristry",
  },
};

export const about = {
  hero: {
    eyebrow: "About",
    title: "The studio",
    ...headerPhoto,
  },
  intro: {
    eyebrow: "Our way of working",
    title: "A small studio, deliberately",
    body: `Taking a limited number of weddings each season is a choice, not a limitation. It means the person you speak with is the person designing your flowers and standing in the room on the day.`,
  },
  bio: {
    eyebrow: "Meet the florist",
    name: "Anastasia",
    /**
     * DRAFT built from the real facts on her previous site: she grew up in
     * rural Ukraine surrounded by gardens, left a corporate career for floral
     * design, and has 5+ years and 150+ weddings behind her.
     *
     * She should rewrite this in her own voice. It is the most-read block on
     * the site, and the Ukraine detail is the most distinctive thing about
     * her story, so it should not be buried.
     */
    body: `I grew up in rural Ukraine, in a place where everyone had a garden and flowers were simply part of ordinary life. That stayed with me through years of corporate work, until I finally gave in to it. More than 150 weddings later, I still get the same feeling walking into a room before the guests arrive.`,
    image: "/images/about/portrait.jpg",
    imageAlt: "Anastasia arranging peach and blush roses at a reception table in a brick hall",
    photos: [
      {
        src: "/images/about/portrait.jpg",
        alt: "Anastasia arranging peach and blush roses at a reception table in a brick hall",
      },
      {
        src: "/images/about/portrait-2.jpg",
        alt: "Anastasia arranging a centerpiece of white dahlias, peach roses, grapes and figs",
      },
      {
        src: "/images/about/portrait-3.jpg",
        alt: "Anastasia seated among blush and white floral installations outside a brick venue",
      },
    ],
    carouselLabel: "Photos of Anastasia",
    cta: { label: "See my work", href: "/portfolio" },
  },
  values: {
    eyebrow: "What we care about",
    title: "How we work",
    items: [
      {
        title: "Seasonal first",
        body: `What is in season is what looks best and lasts longest.`,
      },
      {
        title: "Sourced close to home",
        body: `Local growers wherever the season allows, with the rest chosen carefully.`,
      },
      {
        title: "Nothing wasted",
        body: `Arrangements are composted or rehomed after the event, and we practice sustainable ways of designing.`,
      },
    ],
  },
};

export const servicesPage = {
  hero: {
    eyebrow: "Services",
    title: "What we do",
    subtitle: "Signature weddings and intimate celebrations",
    ...headerPhoto,
  },
  intro: {
    body: `Every enquiry is quoted individually, because the right answer depends on your venue, your season and the scale of the day. Below is the shape of what we offer.`,
  },
  process: {
    eyebrow: "The process",
    title: "How it works",
  },
  calculator: {
    eyebrow: "Proposal calculator",
    title: "A starting range for your day",
    body: `Select the pieces you are envisioning and see an initial investment range. It is a place to begin the conversation, not a quote.`,
    link: "Open the calculator",
    href: "/price-your-wedding",
  },
  band: {
    image: "/images/services/band.jpg",
    imageAlt: "Floral arrangement by Anastasia Floristry",
  },
};

export const calculatorPage = {
  hero: {
    eyebrow: "Proposal calculator",
    title: "Price your wedding",
    subtitle: "An initial investment guide for your wedding florals",
    ...headerPhoto,
  },
  intro: {
    body: `Every wedding is quoted individually, but you can build an initial estimate from the pieces you are envisioning. Select what speaks to you, then send it to Anastasia to start the conversation.`,
  },
};

export const portfolioPage = {
  hero: {
    eyebrow: "Portfolio",
    title: "Our recent work",
    ...headerPhoto,
  },
  /** Under each gallery, linking to the enquiry form. */
  galleryEnquire: "Enquire about your date",
};

export const contactPage = {
  /** No image hero here: people arrive ready to enquire, so the form comes first. */
  heading: {
    eyebrow: "Contact",
    title: "Get in touch",
  },
  /** Shown under the form, followed by the email address. */
  emailLead: "Prefer email?",
  intro: {
    body: `Fill in as much as you know. Nothing has to be final, a rough date and a venue are enough to start. We reply to every enquiry within two business days.`,
  },
  /**
   * Enquiry form definition.
   *
   * The budget bands and event types are DERIVED from her real packages and
   * price tiers in content/services.ts, never restated. An earlier version
   * hardcoded bands in the component that started at "Under $2,000" while her
   * actual floor is $5,500, which invited enquiries she cannot serve and
   * contradicted the figures published on /services and /faq.
   */
  form: {
    name: { label: "Your name" },
    email: { label: "Email address" },
    eventDate: { label: "Event date", hint: "Approximate is fine" },
    eventType: {
      label: "Type of event",
      options: [...services.map((s) => s.name), "Something else"],
    },
    venue: { label: "Venue or location" },
    budget: {
      label: "Floral budget",
      options: [...pricing.tiers.map((t) => t.range), "Not sure yet"],
    },
    message: { label: "Tell us about the day" },
    placeholder: "Select one",
    submit: "Send enquiry",
    submitting: "Sending…",
    genericError: "Something went wrong.",
  },

  /** Shown after a successful submission. */
  success: {
    title: "Thank you",
    body:
      "Your enquiry has arrived, and a copy is on its way to your inbox. We will be in touch within two business days.",
  },
};

/** The 404 page. */
export const notFoundPage = {
  metaTitle: "Page not found",
  eyebrow: "Page not found",
  title: "This page has wandered off",
  body: `The link may be out of date, or the page may have moved. Here is everything else:`,
};

export const faqPage = {
  eyebrow: "Good to know",
  title: "Questions",
  body: `Everything couples usually want to know before enquiring. If your question is not here, just ask.`,
};
