/**
 * PORTFOLIO
 *
 * Each entry is one gallery. To add a wedding: drop the photos into
 * public/images/portfolio/<slug>/ (adding slots in scripts/slots.mjs), then
 * add an entry here.
 *
 * `portrait: true` marks a 5:7 portrait cell; all other images are 4:3
 * landscape cells, except the first four shown on phones which are always
 * portrait for a balanced 2x2 grid. Four images are shown at rest on phones
 * (three at md and up) and the rest appear when a visitor clicks "See more".
 *
 * `recentWork` at the bottom picks the four photos for the home page's recent
 * work collage, in the order they are shown.
 */

export type GalleryImage = {
  src: string;
  alt: string;
  /** 5:7 portrait cell. Landscape (4:3) when omitted. */
  portrait?: boolean;
};

export type Gallery = {
  slug: string;
  title: string;
  /** Venue where the wedding took place, linked to the venue's own site. */
  venue: { name: string; href: string };
  images: GalleryImage[];
};

export const galleries: Gallery[] = [
  {
    slug: "emily-and-brock",
    title: "Emily & Brock",
    venue: { name: "Whistle Bear Golf Club", href: "https://whistlebear.ca/" },
    images: [
      {
        src: "/images/portfolio/emily-and-brock/01.jpg",
        alt: "A bride in a white gown holding a bouquet of blush, white and blue flowers beside a groom in a cream jacket, with white pedestal arrangements in a bright glass-walled venue",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/02.jpg",
        alt: "A bride and groom holding hands before a wall of tall windows, flanked by white pedestal arrangements of blue, blush and white flowers",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/03.jpg",
        alt: "A close view of a bouquet of blue delphinium, blush and peach garden roses and white flowers tied with long blue ribbons, set on a white stand beside tall windows",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/04.jpg",
        alt: "A glass-walled ceremony space with rows of white chairs facing two white pedestal arrangements of blue, blush and white flowers in front of tall windows",
      },
      {
        src: "/images/portfolio/emily-and-brock/05.jpg",
        alt: "A close view of a bride holding a bouquet of white, blush and peach roses, blue delphinium and trailing greenery against her gown",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/06.jpg",
        alt: "A bride and groom kiss behind a long table filled with blue, blush and white flowers in front of a tall window",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/07.jpg",
        alt: "A reception room with round tables set with white linens, gold chairs and floral centerpieces beneath exposed timber beams and woven pendant lights",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/08.jpg",
        alt: "A tall arrangement of white, peach and blue flowers with delphinium and greenery on a white pedestal beside a window",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/09.jpg",
        alt: "A bride and groom walk hand in hand through a garden with their wedding party in pale blue dresses and cream suits behind them",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/10.jpg",
        alt: "A flat lay of wedding stationery with floral illustrations and calligraphy beside a cluster of fresh blue and white flowers and a small wax seal",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/11.jpg",
        alt: "A long reception table set with white linen, glassware and blue, blush and white flowers beside tall windows, with woven pendant lights and hanging greenery overhead",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/12.jpg",
        alt: "A groom in a cream jacket with a small floral boutonniere adjusts his cuff beside his bride",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/13.jpg",
        alt: "A bride and groom kiss during their ceremony in a glass-walled venue, surrounded by white pedestal arrangements of blue, blush and white flowers with seated guests nearby",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/14.jpg",
        alt: "A reception room with round tables and gold chairs beneath exposed timber beams and hanging greenery, with tall windows at the far end",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/15.jpg",
        alt: "A bride in a white gown pauses beside a set table while two bridesmaids in pale blue dresses stand in a doorway behind her",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/16.jpg",
        alt: "A bride and groom sit behind a table of blue and blush flowers and candles in front of a tall window",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/17.jpg",
        alt: "A round reception table laid with a gold-rimmed charger, glassware and a low centerpiece of blush, peach and cream flowers beneath hanging greenery",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/18.jpg",
        alt: "A bride and groom hold hands at the altar between white pedestal arrangements of white, blush and blue flowers in front of tall windows",
      },
      {
        src: "/images/portfolio/emily-and-brock/19.jpg",
        alt: "Two tall white pedestals topped with blush, white and blue arrangements frame the aisle of a glass-walled ceremony space with a wall of windows behind",
      },
      {
        src: "/images/portfolio/emily-and-brock/20.jpg",
        alt: "Two groomsmen stand in front of tall windows and white pedestal arrangements of blue and blush flowers, one in a cream jacket and bow tie and the other in a grey suit",
        portrait: true,
      },
      {
        src: "/images/portfolio/emily-and-brock/21.jpg",
        alt: "A bride in a white gown stands in the centre of a circle of bridesmaids in pale blue dresses who hold the edges of her skirt, beneath timber beams and woven lights",
        portrait: true,
      },
    ],
  },
  {
    slug: "guliana-and-regan",
    title: "Guliana & Regan",
    venue: { name: "Casa Loma Toronto", href: "https://casaloma.ca/" },
    images: [
      {
        src: "/images/portfolio/guliana-and-regan/01.jpg",
        alt: "A bride in a strapless lace gown holding a bouquet of blush and white blooms beside a tall window with blue curtains",
        portrait: true,
      },
      {
        src: "/images/portfolio/guliana-and-regan/04.jpg",
        alt: "A close bouquet of blush and peach peonies, roses and pale pink berries resting on a dark ledge against a fluted wall",
        portrait: true,
      },
      {
        src: "/images/portfolio/guliana-and-regan/03.jpg",
        alt: "A low centerpiece of blush, peach and cream garden roses beside a round gold table number marked 10 and crystal glassware",
        portrait: true,
      },
      {
        src: "/images/portfolio/guliana-and-regan/02.jpg",
        alt: "A bride and groom standing behind a long reception table of blush and white flowers and tapered candles in a wood-panelled library",
      },
      {
        src: "/images/portfolio/guliana-and-regan/05.jpg",
        alt: "A bride in a white gown raises her bouquet on stone steps outside a castle, surrounded by bridesmaids in pale yellow dresses",
        portrait: true,
      },
      {
        src: "/images/portfolio/guliana-and-regan/06.jpg",
        alt: "A groom in a dark suit kisses a bride in a white gown beside a white vintage car on a city street with stone buildings behind",
        portrait: true,
      },
      {
        src: "/images/portfolio/guliana-and-regan/07.jpg",
        alt: "A bride and groom sit together behind a long table of blush and white flowers and candles in a wood-panelled library",
        portrait: true,
      },
      {
        src: "/images/portfolio/guliana-and-regan/08.jpg",
        alt: "A close view of a bouquet of blush and cream garden roses and lisianthus beside a lit candle on a white table",
        portrait: true,
      },
      {
        src: "/images/portfolio/guliana-and-regan/09.jpg",
        alt: "A wood-panelled library set for dinner with tables, candles and blush floral centerpieces beneath crystal chandeliers",
        portrait: true,
      },
      {
        src: "/images/portfolio/guliana-and-regan/10.jpg",
        alt: "A bride and groom stand together in a dark wood-panelled room behind a table set with a blush and white floral centerpiece",
        portrait: true,
      },
      {
        src: "/images/portfolio/guliana-and-regan/11.jpg",
        alt: "A close view of a place card decorated with a pink rose, a glowing candle and glassware on a white tablecloth",
        portrait: true,
      },
      {
        src: "/images/portfolio/guliana-and-regan/12.jpg",
        alt: "Glass candle holders and a clear vase of blush roses and greenery on a table set with white linen and crystal glasses",
        portrait: true,
      },
      {
        src: "/images/portfolio/guliana-and-regan/13.jpg",
        alt: "A table arrangement of blush flowers and a lit taper candle in a glass hurricane in front of dark library bookshelves",
        portrait: true,
      },
      {
        src: "/images/portfolio/guliana-and-regan/14.jpg",
        alt: "A centerpiece of peach and blush flowers in a glass vase on a candlelit table with wine glasses and dark wood shelves behind",
        portrait: true,
      },
    ],
  },
  {
    slug: "hayley-and-trent",
    title: "Hayley & Trent",
    venue: { name: "Wren House by Stella", href: "https://www.wrenhousebystella.ca/" },
    images: [
      {
        src: "/images/portfolio/hayley-and-trent/01.jpg",
        alt: "A bride and groom kissing in a garden beside pedestal arrangements of coral, pink and white flowers",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/02.jpg",
        alt: "A colorful bouquet of coral, pink, purple and orange flowers held against a white wedding gown",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/03.jpg",
        alt: "Several small glass vases of coral, orange, pink and purple flowers and a pillar candle run along a reception table",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/04.jpg",
        alt: "A bride in a white off-the-shoulder gown stands in a garden holding her bouquet of coral, pink, yellow and purple flowers",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/05.jpg",
        alt: "Rows of white wooden chairs face a garden ceremony setting on a lawn with ivory urns of flowers and tall trees behind",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/06.jpg",
        alt: "A close view of a garden urn overflowing with coral, pink and white flowers, trailing greenery and tall purple stems",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/07.jpg",
        alt: "A bride and groom stand with their wedding party on a sunny lawn, with bridesmaids in pale blue dresses and groomsmen in light suits",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/08.jpg",
        alt: "A long reception table under a covered porch set with candles, glassware and small colorful floral arrangements, with trees beyond",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/09.jpg",
        alt: "Trailing greenery and coral and white flowers spill from a whitewashed brick planter beside a garden lawn",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/10.jpg",
        alt: "A bride and groom sit smiling at a sweetheart table decorated with colorful flowers and candles under a covered patio",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/11.jpg",
        alt: "A groom in a cream suit and tie stands close to his bride in a white gown in a garden, her colorful bouquet held between them",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/12.jpg",
        alt: "A whitewashed brick pillar topped with coral, pink and purple flowers rises from a garden bed beside a lawn",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/13.jpg",
        alt: "A place setting with a clear vase of coral and yellow flowers, a wooden table number and glasses on a long reception table",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/14.jpg",
        alt: "A close arrangement of coral, pink, orange and lavender flowers with white blooms and airy greenery in a white vase",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/15.jpg",
        alt: "A bride and groom sit closely at a reception table filled with colorful flowers and candles, smiling toward each other",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/16.jpg",
        alt: "A whitewashed brick pedestal topped with a colorful arrangement of coral, pink, yellow and purple flowers and trailing greenery in a garden",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/17.jpg",
        alt: "A whitewashed brick pillar topped with colorful flowers stands in a garden bed of coral, pink and purple blooms beside a lawn",
        portrait: true,
      },
      {
        src: "/images/portfolio/hayley-and-trent/18.jpg",
        alt: "A closer view of a long reception table with candles, wine glasses and a small vase of coral and white flowers beside a wooden table number",
        portrait: true,
      },
    ],
  },
  {
    slug: "rachel-and-santi",
    title: "Rachel & Santi",
    venue: { name: "Hacienda Sereda", href: "https://www.haciendaevents.ca/" },
    images: [
      {
        src: "/images/portfolio/rachel-and-santi/01.jpg",
        alt: "A bride in a strapless white gown standing beside a tall arrangement of white and blush flowers and trailing greenery",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/02.jpg",
        alt: "A stone building with a tall arched entrance and steps lined with white urns of blush and white flowers, with a garden courtyard beyond",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/11.jpg",
        alt: "A view through a brick archway into a courtyard set for dinner, with tables, flowers and string lights beneath an upper balcony",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/04.jpg",
        alt: "A bride in a white gown stands on stone steps with her long train cascading behind her, surrounded by urns of blush and white flowers outside a brick building",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/05.jpg",
        alt: "A table display of blush roses, white flowers and green hydrangeas with handwritten place cards tucked among them",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/06.jpg",
        alt: "A bride and groom stand holding hands before a brick building with green-trimmed windows, a blue reflecting pool and clipped boxwood hedges in the foreground",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/07.jpg",
        alt: "A close view of a white ribbed urn overflowing with white hydrangeas, garden roses, blush blooms and trailing amaranthus",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/08.jpg",
        alt: "A bride and groom walk hand in hand past tall white urns of blush and white flowers outside a brick building, the bride's long train trailing behind",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/09.jpg",
        alt: "A bride and groom sit at the head of a long table set with white linens and flowers beneath brick arches and string lights in a courtyard",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/10.jpg",
        alt: "A brick courtyard with arched colonnades and an upper balcony set for dinner with tables, floral centerpieces and a hanging lantern",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/03.jpg",
        alt: "Tall white pedestals topped with urns of blush and white flowers and trailing greenery beneath brick arches, with wooden chairs and a white-draped table beside them",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/12.jpg",
        alt: "A bride in a white gown sits on a lawn surrounded by bridesmaids in olive green dresses holding bouquets of blush and white flowers",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/13.jpg",
        alt: "Handwritten place cards tucked among blush, burgundy and white flowers and greenery on a table",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/14.jpg",
        alt: "A bride sits on stone steps with her long train spread before her while her groom in a cream suit stands beside her, surrounded by urns of blush and white flowers",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/15.jpg",
        alt: "Long reception tables laid with floral runners and place settings fill a high-ceilinged courtyard ringed by brick arches and rust-colored doors",
      },
      {
        src: "/images/portfolio/rachel-and-santi/16.jpg",
        alt: "A place setting on a white linen table with a white plate, crystal glasses and a small trailing arrangement of blush roses and greenery",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/17.jpg",
        alt: "A close view of a table set with white plates, crystal glasses and a floral centerpiece of pink roses, white blooms and greenery in a footed bowl",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/18.jpg",
        alt: "A bride and groom stand together under a brick archway behind a table set with candles and flowers",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/19.jpg",
        alt: "A close view of blush and white flowers beside a handwritten place card and a cluster of dark red grapes",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/20.jpg",
        alt: "A covered brick loggia with arched openings and a hanging lantern, set with tables and floral centerpieces",
        portrait: true,
      },
      {
        src: "/images/portfolio/rachel-and-santi/21.jpg",
        alt: "Long reception tables set with white plates, candles and floral centerpieces beneath an upper balcony with wrought-iron railings and string lights",
        portrait: true,
      },
    ],
  },
  {
    slug: "sarina-and-david",
    title: "Sarina & David",
    venue: { name: "Whistle Bear Golf Club", href: "https://whistlebear.ca/" },
    images: [
      {
        src: "/images/portfolio/sarina-and-david/01.jpg",
        alt: "A bride and groom standing before a stone waterfall, the bride holding a cascading bouquet of white roses and greenery",
        portrait: true,
      },
      {
        src: "/images/portfolio/sarina-and-david/07.jpg",
        alt: "A groom in a dark suit kisses his bride in a white gown beside a tall arrangement of white flowers and greenery",
        portrait: true,
      },
      {
        src: "/images/portfolio/sarina-and-david/04.jpg",
        alt: "A close view of a bride holding a bouquet of white roses, ranunculus and trailing greenery against her lace gown",
        portrait: true,
      },
      {
        src: "/images/portfolio/sarina-and-david/03.jpg",
        alt: "A bride and groom stand with their wedding party in an autumn forest, bridesmaids in dark green dresses holding white bouquets",
      },
      {
        src: "/images/portfolio/sarina-and-david/05.jpg",
        alt: "A bride and groom stand before an officiant at the altar of a glass-walled pavilion, flanked by tall white urns of white flowers and greenery",
      },
      {
        src: "/images/portfolio/sarina-and-david/06.jpg",
        alt: "A bride and groom walk back down the aisle between white chairs and tall floral urns as guests watch",
      },
      {
        src: "/images/portfolio/sarina-and-david/02.jpg",
        alt: "Rows of white chairs and white floral arrangements with greenery lining a ceremony aisle in a glass-walled pavilion",
      },
      {
        src: "/images/portfolio/sarina-and-david/08.jpg",
        alt: "A sweetheart table set with white flowers, candles and glassware before tall windows in a timber-floored pavilion",
      },
      {
        src: "/images/portfolio/sarina-and-david/09.jpg",
        alt: "A bride and groom walk down the aisle of a glass-walled pavilion between white floral urns with seated guests on both sides",
      },
      {
        src: "/images/portfolio/sarina-and-david/10.jpg",
        alt: "A row of white chairs beside low arrangements of white flowers and greenery on a pavilion aisle",
        portrait: true,
      },
      {
        src: "/images/portfolio/sarina-and-david/11.jpg",
        alt: "A bride and groom kiss on a forest path while their wedding party showers them with confetti",
      },
      {
        src: "/images/portfolio/sarina-and-david/12.jpg",
        alt: "A bride and groom sit together at a sweetheart table covered in white flowers and candles in a glass-walled pavilion",
      },
      {
        src: "/images/portfolio/sarina-and-david/13.jpg",
        alt: "A ceremony in a glass-walled pavilion seen from behind seated guests, with the couple and officiant at the altar between two tall white floral urns",
      },
      {
        src: "/images/portfolio/sarina-and-david/14.jpg",
        alt: "A bride in a white gown stands in an open field holding her bouquet, her long train spread on the grass beneath a cloudy sky",
        portrait: true,
      },
      {
        src: "/images/portfolio/sarina-and-david/15.jpg",
        alt: "A bride and groom walk arm in arm along the aisle of a glass-walled pavilion past standing guests and white floral urns",
      },
    ],
  },
];

/**
 * The four photos in the home page's "Our recent work" collage, in display
 * order. They are existing gallery photos, so their captions and the photo
 * viewer come from the same entries. The collage shows the first and third in
 * tall cells and crops the second and fourth to 4:3 so it keeps the old
 * mixed-size rhythm.
 */
export const recentWork = [
  "/images/portfolio/emily-and-brock/08.jpg",
  "/images/portfolio/guliana-and-regan/07.jpg",
  "/images/portfolio/rachel-and-santi/07.jpg",
  "/images/portfolio/hayley-and-trent/01.jpg",
].map((src) => {
  const image = galleries.flatMap((gallery) => gallery.images).find((img) => img.src === src);
  if (!image) throw new Error(`recentWork: unknown gallery image ${src}`);
  return image;
});

/**
 * The portrait covers in the home page's linked portfolio strip, one from
 * each gallery in display order. Each tile links to its gallery on /portfolio.
 */
export const portfolioCovers = [
  "/images/portfolio/emily-and-brock/01.jpg",
  "/images/portfolio/guliana-and-regan/01.jpg",
  "/images/portfolio/rachel-and-santi/01.jpg",
  "/images/portfolio/sarina-and-david/01.jpg",
  "/images/portfolio/hayley-and-trent/02.jpg",
].map((src) => {
  const gallery = galleries.find((g) => g.images.some((img) => img.src === src));
  const image = gallery?.images.find((img) => img.src === src);
  if (!gallery || !image) throw new Error(`portfolioCovers: unknown gallery image ${src}`);
  return { slug: gallery.slug, image };
});

/** Labels and controls around the gallery grid and photo viewer. */
export const galleryCopy = {
  seeMore: "See more",
  /** Read after a venue link by screen readers. */
  newTab: "(opens in a new tab)",
  viewer: "Photo viewer",
  close: "Close",
  previous: "Previous",
  next: "Next",
};
