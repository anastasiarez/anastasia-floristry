/**
 * THE IMAGE SLOT MANIFEST — single source of truth.
 *
 * Consumed by:
 *   scripts/placeholders.mjs   generates stand-in images
 *   scripts/ingest-scan.mjs    matches her photos to slots
 *   scripts/ingest-build.mjs   produces the final files
 *   scripts/check-content.mjs  counts slots and checks files
 *   docs/photo-brief.md        hand-maintained summary of this file
 *
 * Adding an image to the site means adding it here, then referencing the
 * path from a file in content/.
 *
 * Fields:
 *   path      final location under public/, referenced by content/
 *   w, h      target pixels. The output is cover-cropped to exactly this.
 *   role      human label used in reports and the photo brief
 *   quiet     true if text is overlaid, so the centre must be uncluttered.
 *             The scanner scores candidates on centre calmness for these.
 *   note      guidance for whoever is choosing the photo
 *   rank      how visible the slot is, 1 = most. Drives who gets first pick of
 *             the photos during ingest. The shared inner-page banner and the
 *             site-wide CTA matter far more than a divider band, so they
 *             choose first.
 */

export const slots = [
  { path: "/images/home/hero.jpg", w: 2400, h: 1600, role: "Inner-page banner", quiet: true, rank: 1,
    note: "Shared photo header on every inner page (the home page plays its own film). Keep the top area calm and mid-to-dark: the cream logo sits centred at the top. Inner banners anchor the photo to the top and add a header shade." },
  { path: "/images/home/approach.jpg", w: 1200, h: 2300, role: "Home — approach block", quiet: false, rank: 6,
    note: "Tall portrait beside the approach text, stretched from the heading to the button on desktop. Keep the face and the full bouquet in frame." },
  { path: "/images/home/anastasia.jpg", w: 1200, h: 1500, role: "Home — meet Anastasia", quiet: false, rank: 4,
    note: "Portrait of Anastasia beside the home bio. Ideally working with flowers rather than a posed headshot." },
  { path: "/images/home/divider.jpg", w: 1440, h: 960, role: "Home — full-width divider", quiet: false, rank: 11,
    note: "Full-bleed band between the approach and bio sections. No text; keep the room's focal point centred." },
  { path: "/images/home/cta.jpg", w: 2400, h: 1400, role: "Closing call-to-action", quiet: true, rank: 2,
    note: "Appears at the bottom of EVERY page behind white text and a button. Choose deliberately." },

  { path: "/images/about/hero.jpg", w: 2400, h: 1400, role: "About hero", quiet: true, rank: 8,
    note: "Banner. Text overlaid centred." },
  { path: "/images/about/portrait.jpg", w: 1200, h: 1500, role: "Portrait of Anastasia", quiet: false, rank: 3,
    note: "A photo of her, ideally working with flowers rather than a posed headshot. First frame of the about-page carousel." },
  { path: "/images/about/portrait-2.jpg", w: 1200, h: 1500, role: "Portrait of Anastasia — 2", quiet: false, rank: 3,
    note: "Second frame of the about-page carousel." },
  { path: "/images/about/portrait-3.jpg", w: 1200, h: 1500, role: "Portrait of Anastasia — 3", quiet: false, rank: 3,
    note: "Third frame of the about-page carousel." },

  { path: "/images/services/hero.jpg", w: 2400, h: 1400, role: "Services hero", quiet: true, rank: 9,
    note: "Banner. Text overlaid centred." },
  { path: "/images/services/band.jpg", w: 2400, h: 1200, role: "Services — band", quiet: false, rank: 13,
    note: "Full-width divider. No text." },
  { path: "/images/services/signature-weddings.jpg", w: 1200, h: 1500, role: "Service: Signature Weddings", quiet: false, rank: 4,
    note: "A full wedding look. Ceremony installation or a hero bouquet." },
  { path: "/images/services/intimate-celebrations.jpg", w: 1200, h: 1500, role: "Service: Intimate Celebrations", quiet: false, rank: 5,
    note: "Smaller scale: refined table arrangements, or a single statement ceremony piece." },

  { path: "/images/portfolio/hero.jpg", w: 2400, h: 1400, role: "Portfolio hero", quiet: true, rank: 7,
    note: "Banner. Text overlaid centred." },

  { path: "/images/blog/what-to-ask-a-florist-before-you-book.jpg", w: 1200, h: 900, role: "Blog — booking questions", quiet: false, rank: 14,
    note: "Thumbnail beside the post. A bouquet or a table detail works; it reads small, so keep it simple." },
  { path: "/images/blog/flowers-by-season-in-ontario.jpg", w: 1200, h: 900, role: "Blog — seasonal flowers", quiet: false, rank: 15,
    note: "Thumbnail beside the post. Seasonal stems, ideally in the palette of that season." },
  { path: "/images/blog/how-a-ceremony-arch-comes-together.jpg", w: 1200, h: 900, role: "Blog — ceremony arch", quiet: false, rank: 16,
    note: "Thumbnail beside the post. A finished arch or the installation in progress." },

  { path: "/images/instagram/01.jpg", w: 640, h: 640, role: "Footer Instagram strip 1", quiet: false, rank: 17,
    note: "Already filled from @anastasia_floristry. The six strip images are copies of recent Instagram posts, kept square." },
  { path: "/images/instagram/02.jpg", w: 640, h: 640, role: "Footer Instagram strip 2", quiet: false, rank: 18,
    note: "Already filled from @anastasia_floristry." },
  { path: "/images/instagram/03.jpg", w: 640, h: 640, role: "Footer Instagram strip 3", quiet: false, rank: 19,
    note: "Already filled from @anastasia_floristry." },
  { path: "/images/instagram/04.jpg", w: 640, h: 640, role: "Footer Instagram strip 4", quiet: false, rank: 20,
    note: "Already filled from @anastasia_floristry." },
  { path: "/images/instagram/05.jpg", w: 640, h: 640, role: "Footer Instagram strip 5", quiet: false, rank: 21,
    note: "Already filled from @anastasia_floristry." },
  { path: "/images/instagram/06.jpg", w: 640, h: 640, role: "Footer Instagram strip 6", quiet: false, rank: 22,
    note: "Already filled from @anastasia_floristry. Video post, square crop from the top." },
];

/**
 * Portfolio gallery images.
 *
 * Each gallery holds every photo in its folder. Portrait cells crop to 5:7 and
 * landscape cells to 4:3; the gallery lays them out in masonry columns, so a
 * photo is never forced into the wrong orientation. Adding a photo to a gallery
 * means adding its slot here, then referencing the path from content/portfolio.ts.
 */
const portraitCell = (path) => ({
  path, w: 1000, h: 1400, role: "Gallery — portrait cell", quiet: false,
  note: "Portrait, 5:7.",
});
const landscapeCell = (path) => ({
  path, w: 1200, h: 900, role: "Gallery — landscape cell", quiet: false,
  note: "Landscape, 4:3.",
});

export const gallerySlots = [
  // Emily & Brock
  portraitCell("/images/portfolio/emily-and-brock/01.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/02.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/03.jpg"),
  landscapeCell("/images/portfolio/emily-and-brock/04.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/05.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/06.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/07.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/08.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/09.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/10.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/11.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/12.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/13.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/14.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/15.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/16.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/17.jpg"),
  landscapeCell("/images/portfolio/emily-and-brock/18.jpg"),
  landscapeCell("/images/portfolio/emily-and-brock/19.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/20.jpg"),
  portraitCell("/images/portfolio/emily-and-brock/21.jpg"),

  // Guliana & Regan
  portraitCell("/images/portfolio/guliana-and-regan/01.jpg"),
  landscapeCell("/images/portfolio/guliana-and-regan/02.jpg"),
  portraitCell("/images/portfolio/guliana-and-regan/03.jpg"),
  portraitCell("/images/portfolio/guliana-and-regan/04.jpg"),
  portraitCell("/images/portfolio/guliana-and-regan/05.jpg"),
  portraitCell("/images/portfolio/guliana-and-regan/06.jpg"),
  portraitCell("/images/portfolio/guliana-and-regan/07.jpg"),
  portraitCell("/images/portfolio/guliana-and-regan/08.jpg"),
  portraitCell("/images/portfolio/guliana-and-regan/09.jpg"),
  portraitCell("/images/portfolio/guliana-and-regan/10.jpg"),
  portraitCell("/images/portfolio/guliana-and-regan/11.jpg"),
  portraitCell("/images/portfolio/guliana-and-regan/12.jpg"),
  portraitCell("/images/portfolio/guliana-and-regan/13.jpg"),
  portraitCell("/images/portfolio/guliana-and-regan/14.jpg"),

  // Hayley & Trent
  portraitCell("/images/portfolio/hayley-and-trent/01.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/02.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/03.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/04.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/05.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/06.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/07.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/08.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/09.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/10.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/11.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/12.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/13.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/14.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/15.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/16.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/17.jpg"),
  portraitCell("/images/portfolio/hayley-and-trent/18.jpg"),

  // Rachel & Santi
  portraitCell("/images/portfolio/rachel-and-santi/01.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/02.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/03.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/04.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/05.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/06.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/07.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/08.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/09.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/10.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/11.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/12.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/13.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/14.jpg"),
  landscapeCell("/images/portfolio/rachel-and-santi/15.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/16.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/17.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/18.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/19.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/20.jpg"),
  portraitCell("/images/portfolio/rachel-and-santi/21.jpg"),

  // Sarina & David
  portraitCell("/images/portfolio/sarina-and-david/01.jpg"),
  landscapeCell("/images/portfolio/sarina-and-david/02.jpg"),
  landscapeCell("/images/portfolio/sarina-and-david/03.jpg"),
  portraitCell("/images/portfolio/sarina-and-david/04.jpg"),
  landscapeCell("/images/portfolio/sarina-and-david/05.jpg"),
  landscapeCell("/images/portfolio/sarina-and-david/06.jpg"),
  portraitCell("/images/portfolio/sarina-and-david/07.jpg"),
  landscapeCell("/images/portfolio/sarina-and-david/08.jpg"),
  landscapeCell("/images/portfolio/sarina-and-david/09.jpg"),
  portraitCell("/images/portfolio/sarina-and-david/10.jpg"),
  landscapeCell("/images/portfolio/sarina-and-david/11.jpg"),
  landscapeCell("/images/portfolio/sarina-and-david/12.jpg"),
  landscapeCell("/images/portfolio/sarina-and-david/13.jpg"),
  portraitCell("/images/portfolio/sarina-and-david/14.jpg"),
  landscapeCell("/images/portfolio/sarina-and-david/15.jpg"),
];

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

/**
 * Common photographic ratios, so real camera dimensions get a readable label.
 * A raw gcd reduction is useless here: gcd(4000, 2667) is 1, which would print
 * "4000:2667" instead of "3:2".
 */
const COMMON = [
  [1, 1], [5, 4], [4, 3], [3, 2], [16, 10], [16, 9], [2, 1], [21, 9],
  [4, 5], [3, 4], [2, 3], [5, 7], [10, 16], [9, 16], [12, 7], [7, 12],
];

/** "4:5", "3:2", falling back to a decimal for genuinely odd crops. */
export function ratioLabel(w, h) {
  const target = w / h;

  // Exact reduction first: it is correct and readable for designed sizes.
  const g = gcd(w, h);
  if (w / g <= 24 && h / g <= 24) return `${w / g}:${h / g}`;

  // Otherwise snap to the nearest common ratio within 2%.
  let best = null;
  for (const [a, b] of COMMON) {
    const diff = Math.abs(a / b - target) / target;
    if (diff < 0.02 && (!best || diff < best.diff)) best = { a, b, diff };
  }
  if (best) return `~${best.a}:${best.b}`;

  return `${target.toFixed(2)}:1`;
}

export function orientation(w, h) {
  return w > h ? "landscape" : w < h ? "portrait" : "square";
}

// ---------------------------------------------------------------------------
// Shared helpers. These lived duplicated across the scripts that import this
// file; the path constants especially, since the manifest filename is the
// contract between the writer (placeholders), the pruner (ingest-build) and
// the reader (check-content).
// ---------------------------------------------------------------------------

import { access } from "node:fs/promises";

export const PUBLIC_DIR = "public";
export const INCOMING_DIR = "incoming";
export const PLACEHOLDER_MANIFEST = `${PUBLIC_DIR}/images/.placeholders.json`;

export const exists = (p) => access(p).then(() => true, () => false);

/**
 * How much a source image must be scaled up to fill a slot. <= 1 means the
 * source is large enough.
 *
 * Centralised because the scanner and the builder each had their own copy and
 * they disagreed: the scan gate was 1.15 while the build warned above 1.0, so
 * the scanner accepted assignments the builder then complained about.
 */
export const upscaleFactor = (slot, width, height) =>
  Math.max(slot.w / width, slot.h / height);

/** Above this, an image is too soft to use. Both stages share the threshold. */
export const MAX_UPSCALE = 1.15;

/**
 * Width and height as the photo actually appears. sharp's .rotate() applies
 * EXIF orientation to the pixels, but metadata() still reports the stored
 * size; `autoOrient` is the displayed one. Without this a portrait phone
 * photo reads as landscape.
 */
export const displaySize = (meta) => meta.autoOrient ?? meta;
