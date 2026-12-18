/**
 * SITE CONFIGURATION
 *
 * Single source of truth for business details, navigation and SEO defaults.
 * Everything marked TODO is placeholder and needs the real value before launch.
 */

/** Shape of the site config. Explicitly typed so optional empty strings stay
 *  `string` rather than narrowing to the literal `""`. */
type Site = {
  name: string;
  tagline: string;
  url: string;
  location: {
    city: string;
    region: string;
    regionCode: string;
    country: string;
    countryCode: string;
    serviceArea: string;
    /** Short name for the whole area, for tight spaces like the social card. */
    areaName: string;
    towns: readonly string[];
  };
  contact: {
    email: string;
    /** Empty string hides the phone number everywhere. */
    phone: string;
    inquiryInbox: string;
  };
  social: {
    /** Empty string hides the link. */
    instagram: string;
    pinterest: string;
  };
  indexable: boolean;
};

export const site: Site = {
  /** Business name. Appears in the nav, footer, page titles and structured data. */
  name: "Anastasia Floristry",
  /**
   * The real tagline, from the brand guidelines. It appears in the logo lockup
   * under the wordmark, so it must match exactly. An earlier version invented
   * "Wedding and event florals".
   */
  tagline: "Weddings & Events",
  /**
   * NOTE ON BRANDING: the previous business was "Flower Your Soul"
   * (floweryoursoul.ca, @flower_your_soul). The new domain is
   * anastasiafloristry.com, so this is treated as a rebrand. If she is
   * keeping the old name instead, change `name` above and nothing else
   * needs touching.
   */
  /**
   * Production URL. Required for canonical links, sitemap and Open Graph.
   * Must be the address Vercel serves, not one it redirects from: the bare
   * domain 308-redirects to www, and a canonical that redirects is a
   * conflicting signal to search engines. If the primary domain in Vercel is
   * ever switched to the bare domain, change this to match.
   */
  url: "https://www.anastasiafloristry.com",

  /** Where she works. Drives the service-area structured data. */
  location: {
    city: "Brantford", // TODO confirm her home base; the service list centres on Brant
    region: "Ontario",
    regionCode: "ON",
    country: "Canada",
    countryCode: "CA",
    /** Free-text service area shown in the footer. */
    areaName: "Southwestern Ontario",
    serviceArea: `Hamilton, Burlington, Brantford, Cambridge, Kitchener, Waterloo, Guelph, the GTA and Niagara Region`,
    /** Named towns, used for local SEO and the FAQ. Order roughly by volume. */
    towns: [
      "Hamilton",
      "Brantford",
      "Brant",
      "Cambridge",
      "Kitchener",
      "Waterloo",
      "Guelph",
      "Elora",
      "Elmira",
      "Burlington",
      "Oakville",
    ],
  },

  contact: {
    // Previous public address was floweryoursoul@gmail.com. A branded address
    // on the new domain looks more established and is worth setting up.
    email: "hello@anastasiafloristry.com", // TODO confirm, or revert to the gmail
    phone: "", // TODO optional, leave empty to hide
    /** Where inquiry emails from the contact form are delivered. */
    inquiryInbox: "floweryoursoul@gmail.com", // her existing working inbox
  },

  social: {
    instagram: "https://www.instagram.com/anastasia_floristry/",
    pinterest: "", // leave empty to hide
  },

  /**
   * PRE-LAUNCH INDEXING SWITCH.
   *
   * false  -> every page serves `noindex, nofollow`, and llms.txt/sitemap.xml
   *           carry an X-Robots-Tag: noindex header.
   * true   -> normal indexing, and robots.txt restores the explicit
   *           AI-crawler allowlist (GPTBot, ClaudeBot, PerplexityBot, ...).
   *
   * Currently false because the site is publicly reachable while still
   * showing placeholder copy, "TODO" alt text, and a visual identity that the
   * brand designer is about to replace. There is no upside to being indexed
   * in that state, and search engines' first impression is sticky.
   *
   * FLIP THIS TO true AT LAUNCH. It is the only change required.
   * Tracked in TODO.md.
   */
  indexable: false,
};

/**
 * Preview mode: lets Anastasia see the full site while the public only sees
 * the holding page. Visiting /preview sets this cookie; /preview?exit clears
 * it. Not a secret (the repo is public, so all of this copy is already
 * readable on GitHub); it only keeps ordinary visitors on the holding page.
 * Delete this, app/preview/ and the cookie rules in next.config.ts at launch.
 */
export const previewCookie = "af-preview";

/**
 * The single floral photo used as the header on every page.
 *
 * One path so the whole site can be re-skinned by replacing one file. The home
 * page shows it at full height, centred under the masthead; every other page
 * uses the same photo in a shorter banner anchored to the top, with a short
 * dark shade behind the cream masthead on phone widths.
 */
export const headerPhoto = {
  image: "/images/home/hero.jpg",
  imageAlt:
    "A close-up of a bouquet of white ranunculus, a cream pincushion flower, blush and peach blooms and pale green buds against a dark background",
} as const;

/**
 * The sage dove from the brand assets, used as a quiet watermark. Shared so
 * every section that borrows it describes the same drawing.
 */
export const sageBird = {
  src: "/brand/sage-bird.png",
  alt: "Sage line drawing of a dove carrying an olive branch",
} as const;

/**
 * Header navigation. Order here is the order rendered.
 *
 * Kept deliberately short: it is listed in a full-screen menu, so the limit is
 * screen height rather than a row of links.
 */
export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Questions", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * The enquiry button at the foot of the menu: the one link that is a bordered
 * button rather than a plain line of type.
 */
export const navCta = { label: "Enquire", href: "/contact" } as const;

/** Footer labels and the Instagram strip above it. */
export const footerCopy = {
  explore: "Explore",
  contact: "Contact",
  instagramLead: "New work appears on Instagram first.",
  instagramButton: "Follow on Instagram",
  instagramLink: "Instagram",
  instagramGalleryTitle: "Recent Instagram posts from Anastasia Floristry",
  pinterestLink: "Pinterest",
} as const;

/** Labels for the mobile menu buttons, read by screen readers. */
export const navLabels = {
  open: "Open menu",
  close: "Close menu",
  menu: "Menu",
  skip: "Skip to content",
  toTop: "Back to top",
} as const;

/** Labels for the photo carousel buttons, read by screen readers. */
export const carouselLabels = {
  previous: "Previous photo",
  next: "Next photo",
  photo: (n: number, total: number) => `Show photo ${n} of ${total}`,
} as const;

/**
 * Every indexable page. Drives the sitemap and llms.txt.
 *
 * This is a superset of `nav`: pages that should be found by search engines
 * but do not need a header link belong here only. Add new pages here or they
 * will never be crawled.
 */
export const routes = [
  { href: "/", label: "Home", priority: 1.0 },
  { href: "/about", label: "About", priority: 0.8 },
  { href: "/services", label: "Services", priority: 0.9 },
  { href: "/price-your-wedding", label: "Price your wedding", priority: 0.8 },
  { href: "/portfolio", label: "Portfolio", priority: 0.8 },
  { href: "/faq", label: "Questions", priority: 0.7 },
  { href: "/blog", label: "Blog", priority: 0.6 },
  { href: "/contact", label: "Contact", priority: 0.8 },
] as const;
