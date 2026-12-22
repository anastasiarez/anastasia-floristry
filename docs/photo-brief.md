# Photo brief

What to supply, and at what size. Hand-maintained to match
`scripts/slots.mjs`, which is the source of truth.

**23 fixed images, plus 89 photos across the five portfolio galleries.**

## The easy way

Drop everything into `incoming/` and run `pnpm ingest:scan`. It measures each
photo, proposes which one fits which slot, and flags anything too small or
wrongly oriented. Then `pnpm ingest:build` crops and writes the final files.
You only need the table below if you want to place photos by hand.

## Export settings

- **Format** JPEG. **Colour profile** sRGB, not Adobe RGB, which looks dull in browsers.
- **Quality** 80–85. Next.js re-encodes and generates every responsive size, so
  maxing quality gains nothing. Do not pre-convert to WebP: that is lossy-on-lossy.
- **Do not upscale.** If a photo is smaller than its slot, send the original and
  the ingest script will flag it.
- Sizes below are minimums. Larger is better, it leaves room for a good crop.
- **Instagram exports are capped near 1080px.** Fine for gallery cells, too small
  for any hero.

## Fixed images

Listed most visible first, so if time is short, start at the top.

| Where it goes | Path | Min size (px) | Ratio | Orientation | Text over it? | Notes |
|---|---|---|---|---|---|---|
| Inner-page banner (shared) | `/images/home/hero.jpg` | 2400 × 1600 | 3:2 | landscape | **yes** | The shared photo header on every inner page; the home page plays its own film instead. Keep the top area calm and mid-to-dark: the cream logo sits centred at the top. Inner banners anchor the photo to the top and short phone banners add a header shade. |
| Closing call-to-action | `/images/home/cta.jpg` | 2400 × 1400 | 12:7 | landscape | **yes** | Appears at the bottom of EVERY page behind white text and a button. Choose deliberately. |
| Portrait of Anastasia | `/images/about/portrait.jpg` | 1200 × 1500 | 4:5 | portrait | no | A photo of her, ideally working with flowers rather than a posed headshot. First frame of the about-page carousel. |
| Portrait of Anastasia — 2 | `/images/about/portrait-2.jpg` | 1200 × 1500 | 4:5 | portrait | no | Second frame of the about-page carousel. |
| Portrait of Anastasia — 3 | `/images/about/portrait-3.jpg` | 1200 × 1500 | 4:5 | portrait | no | Third frame of the about-page carousel. |
| Service: Signature Weddings | `/images/services/signature-weddings.jpg` | 1200 × 1500 | 4:5 | portrait | no | A full wedding look. Ceremony installation or a hero bouquet. |
| Service: Intimate Celebrations | `/images/services/intimate-celebrations.jpg` | 1200 × 1500 | 4:5 | portrait | no | Smaller scale: refined table arrangements, or a single statement ceremony piece. |
| Home — approach block | `/images/home/approach.jpg` | 1200 × 2300 | 12:23 | portrait | no | Beside the approach text, stretched from the heading to the button on desktop. Keep the face and full bouquet in frame. |
| Home — meet Anastasia | `/images/home/anastasia.jpg` | 1200 × 1500 | 4:5 | portrait | no | Beside the home bio. A portrait of Anastasia working with flowers rather than a posed headshot. |
| Home — full-width divider | `/images/home/divider.jpg` | 1440 × 960 | 3:2 | landscape | no | Full-bleed band between the approach and bio sections. No text; keep the room's focal point centred. |
| Portfolio hero | `/images/portfolio/hero.jpg` | 2400 × 1400 | 12:7 | landscape | **yes** | Banner. Text overlaid centred. |
| About hero | `/images/about/hero.jpg` | 2400 × 1400 | 12:7 | landscape | **yes** | Banner. Text overlaid centred. |
| Services hero | `/images/services/hero.jpg` | 2400 × 1400 | 12:7 | landscape | **yes** | Banner. Text overlaid centred. |
| Services — band | `/images/services/band.jpg` | 2400 × 1200 | 2:1 | landscape | no | Full-width divider. No text. |
| Blog — booking questions | `/images/blog/what-to-ask-a-florist-before-you-book.jpg` | 1200 × 900 | 4:3 | landscape | no | Thumbnail beside the post. A bouquet or a table detail works; it reads small, so keep it simple. |
| Blog — seasonal flowers | `/images/blog/flowers-by-season-in-ontario.jpg` | 1200 × 900 | 4:3 | landscape | no | Thumbnail beside the post. Seasonal stems, ideally in the palette of that season. |
| Blog — ceremony arch | `/images/blog/how-a-ceremony-arch-comes-together.jpg` | 1200 × 900 | 4:3 | landscape | no | Thumbnail beside the post. A finished arch or the installation in progress. |
| Footer Instagram gallery | `/images/instagram/01.jpg` … `06.jpg` | 640 × 640 | 1:1 | square | no | Already filled from `@anastasia_floristry`. The six strip images copy recent posts, kept square. Update the files and `content/instagram.ts` when newer work should appear. |

## Per portfolio gallery

Each gallery holds every photo in its folder, listed slot by slot in
`scripts/slots.mjs`. At rest the first three photos are shown on wider screens
(four portrait cells in a 2x2 grid on phones, where all four are cropped
portrait); "See more" reveals the rest. The ingest scripts cover the fixed
slots above, so gallery photos are added to `scripts/slots.mjs` directly
before adding them to `content/portfolio.ts`.

| Where it goes | Path | Min size (px) | Ratio | Orientation | Text over it? | Notes |
|---|---|---|---|---|---|---|
| Gallery — portrait cell | `/images/portfolio/<gallery>/NN.jpg` | 1000 × 1400 | 5:7 | portrait | no | Portrait photos. Add to `scripts/slots.mjs` as a portrait cell. |
| Gallery — landscape cell | `/images/portfolio/<gallery>/NN.jpg` | 1200 × 900 | 4:3 | landscape | no | Landscape photos. Add to `scripts/slots.mjs` as a landscape cell. |

Current galleries: Emily & Brock (21 photos, 18 portrait, 3 landscape),
Guliana & Regan (14, 13 portrait, 1 landscape), Hayley & Trent (18, all
portrait), Rachel & Santi (21, 20 portrait, 1 landscape), Sarina & David
(15, 5 portrait, 10 landscape).

## Things that will bite

1. **The "text over it" column matters.** Those slots have headings sitting on
   top, so a busy centre makes the words unreadable. The ingest script scores
   candidates on how calm their middle is, but a photo with the subject dead
   centre will always fight the type.
2. **The closing call-to-action appears on every page.** Choose it deliberately.
3. **Every photo needs a one-line description** for its alt text, for example
   "blush garden roses and trailing ivy in a footed urn". This is what a screen
   reader announces and what Google and AI assistants read. Send these alongside
   the files.
4. **Portrait and landscape are not interchangeable.** A landscape photo forced
   into a 4:5 portrait slot loses most of its width.
5. **She must own the photos, or have the photographer's written permission.**
   Wedding photographers routinely licence images to vendors, but it needs
   asking. Credit them in the footer if the licence requires it.
6. **EXIF is stripped on build.** Wedding photos are often geotagged with the
   venue, which would otherwise be published. Nothing to do, just be aware it
   is handled.
