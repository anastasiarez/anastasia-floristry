/**
 * VENUES
 *
 * The venue logo marquee, carried over from the previous Flower Your Soul site
 * and extended with Casa Loma and Spencer's at the Waterfront. Each logo is the
 * venue's own artwork, trimmed and normalised to ink, and links out to the
 * venue so the strip is useful rather than decorative.
 *
 * Logos are third-party marks: only list venues she has actually worked with,
 * and remove any entry (with its file) if that relationship ends.
 */

export type Vendor = {
  name: string;
  href: string;
  /** Path under /public. */
  logo: string;
  /** Intrinsic size of the processed file, for next/image. */
  width: number;
  height: number;
};

export const vendors: readonly Vendor[] = [
  {
    name: "Whistle Bear Golf Club",
    href: "https://whistlebear.ca/",
    logo: "/brand/vendors/whistle-bear.png",
    width: 474,
    height: 260,
  },
  {
    name: "Elora Mill Hotel & Spa",
    href: "https://eloramill.ca/",
    logo: "/brand/vendors/elora-mill.png",
    width: 400,
    height: 224,
  },
  {
    name: "Cambridge Mill",
    href: "https://cambridgemill.ca/",
    logo: "/brand/vendors/cambridge-mill.png",
    width: 200,
    height: 59,
  },
  {
    name: "Tapestry Hall",
    href: "https://www.tapestryhall.ca/",
    logo: "/brand/vendors/tapestry-hall.png",
    width: 260,
    height: 260,
  },
  {
    name: "Langdon Hall",
    href: "https://www.langdonhall.ca/",
    logo: "/brand/vendors/langdon-hall.png",
    width: 420,
    height: 252,
  },
  {
    name: "Roseville Estate",
    href: "https://www.rosevilleestate.com/",
    logo: "/brand/vendors/roseville-estate.png",
    width: 191,
    height: 57,
  },
  {
    name: "Casa Loma",
    href: "https://casaloma.ca/",
    logo: "/brand/vendors/casa-loma.png",
    width: 1000,
    height: 193,
  },
  {
    name: "Spencer's at the Waterfront",
    href: "https://spencers.ca/",
    logo: "/brand/vendors/spencers.png",
    width: 800,
    height: 231,
  },
];

/** Labels around the strip. */
export const vendorsCopy = {
  /** Accessible name for the venue section. */
  label: "Venues we have worked with",
  body: "A few of the venues we have had the pleasure of dressing.",
  /** Read after each venue name by screen readers. */
  newTab: "(opens in a new tab)",
  /** Marquee toggle: a visible pause is required for moving content. */
  pause: "Pause venue logos",
  play: "Play venue logos",
};
