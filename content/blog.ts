/**
 * BLOG
 *
 * Studio notes and planning advice. Every post below is DRAFT copy written to
 * the right shape and length; replace the titles, dates, excerpts and bodies
 * with her real writing before launch (tracked in TODO.md).
 */

export type Post = {
  slug: string;
  title: string;
  /** ISO date, used for the visible date and the sitemap. */
  date: string;
  excerpt: string;
  /** Thumbnail shown beside the post in the /blog list. */
  image: { src: string; alt: string };
  /** Body paragraphs, rendered in order. */
  body: readonly string[];
};

/** Page intro for /blog. */
export const blogPage = {
  eyebrow: "Blog",
  title: "Notes from the studio",
  body: `Seasonal ideas, planning advice and a look behind the designs — written between weddings, from the studio in Southwestern Ontario.`,
};

export const formatPostDate = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "long",
  day: "numeric",
  // ISO dates are calendar dates, not instants: format them as written,
  // otherwise a viewer west of UTC sees the previous day.
  timeZone: "UTC",
}).format;

/** Newest first. */
export const posts: readonly Post[] = [
  {
    slug: "what-to-ask-a-florist-before-you-book",
    title: "What to ask a florist before you book",
    date: "2026-02-10",
    excerpt:
      "The questions that actually change a quote: what is included, how substitutions work, and when your date is held.",
    image: {
      src: "/images/blog/what-to-ask-a-florist-before-you-book.jpg",
      alt: "Placeholder photo for the post What to ask a florist before you book",
    },
    body: [
      `Most first enquiries arrive with a date, a venue and a rough budget. That is enough to start. What is harder to compare between florists is what the number on the quote covers, so it is worth asking before anything is signed.`,
      `Start with delivery, setup and teardown. A quote that ends at the studio door is not the same as one that has the arch standing before guests arrive and cleared the next morning. Ask who installs a hanging piece, who takes it down, and whether travel outside the immediate area is included.`,
      `Then ask about substitutions. Flowers are agricultural: a variety in your inspiration photos may not exist in your week. A good florist will tell you which elements are fixed and which will flex with the market, and will show you the palette rather than promise a specific stem.`,
      `Finally, ask when your date is held. A booking is only secure once a deposit and a signed agreement are in place; until then, the date stays open for someone else.`,
    ],
  },
  {
    slug: "flowers-by-season-in-ontario",
    title: "Choosing flowers by season in Ontario",
    date: "2026-01-18",
    excerpt:
      "Local stems follow the calendar. Here is what looks right — and prices better — in each part of the wedding season.",
    image: {
      src: "/images/blog/flowers-by-season-in-ontario.jpg",
      alt: "Placeholder photo for the post Choosing flowers by season in Ontario",
    },
    body: [
      `The single biggest lever on both the look and the cost of a wedding is the season. Stems that are at their natural peak are stronger, last longer in the heat and arrive at a better price than the same flower forced out of season.`,
      `Late spring brings peonies, lilac and the first garden roses. Early summer adds ranunculus and sweet peas; high summer is dahlias, zinnias and cosmos, the loosest and most generous point of the year. Autumn turns to chrysanthemums, berries and dried elements, and winter is for evergreens, amaryllis and a lot of candlelight.`,
      `Designing within the season does not mean a smaller palette. It means choosing textures that are already thriving, then letting the venue and the light do the rest.`,
    ],
  },
  {
    slug: "how-a-ceremony-arch-comes-together",
    title: "How a ceremony arch comes together",
    date: "2025-11-06",
    excerpt:
      "From the first sketch to the last zip tie: what it takes to install a floral arch on the morning of a wedding.",
    image: {
      src: "/images/blog/how-a-ceremony-arch-comes-together.jpg",
      alt: "Placeholder photo for the post How a ceremony arch comes together",
    },
    body: [
      `An arch looks weightless in photographs. In practice it is a structure, a plan and an early start. The design begins with the venue: ceiling height, wind, sun direction and the backdrop all decide the shape before a single stem is ordered.`,
      `On the day the frame goes up first, then the foliage base, then the flowers in patches rather than evenly. Keeping some negative space is what stops a large installation from reading as a hedge.`,
      `The last step is the least glamorous: checking every fixing, watering what can be watered, and leaving time to step back and look at it from where the couple will stand.`,
    ],
  },
];
