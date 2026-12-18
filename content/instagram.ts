/**
 * INSTAGRAM
 *
 * Recent posts from @anastasia_floristry for the footer strip. The images are
 * stored locally so the strip keeps its six-square layout without an embedded
 * feed. Replace the files in public/images/instagram/ and the entries here
 * when the strip should show newer work.
 */

export type InstagramPost = {
  image: string;
  alt: string;
  /** Direct link to the post on Instagram. */
  url: string;
  isVideo?: boolean;
};

export const instagramPosts: InstagramPost[] = [
  {
    image: "/images/instagram/01.jpg",
    alt: `A bride in a strapless white gown and veil holding a rounded bouquet of blush, peach and cream blooms with small white and blue flowers and greenery`,
    url: "https://www.instagram.com/p/DgLSDgcGEVz/",
  },
  {
    image: "/images/instagram/02.jpg",
    alt: `A close-up of a table arrangement of pale pink and cream roses, a large pink dahlia and white blooms with dark green foliage against a warm golden background`,
    url: "https://www.instagram.com/p/DgDRTyrlpSN/",
  },
  {
    image: "/images/instagram/03.jpg",
    alt: `A bride in a white gown standing among her bridesmaids in dark green dresses in an autumn forest, all holding white bouquets`,
    url: "https://www.instagram.com/p/DfqXcBsjRX7/",
  },
  {
    image: "/images/instagram/04.jpg",
    alt: `A sweetheart table in front of a large window overlooking a golf course, with candlelight, white and green floral arrangements and a foliage garland across the floor`,
    url: "https://www.instagram.com/p/DfSescVFvKo/",
  },
  {
    image: "/images/instagram/05.jpg",
    alt: `A smiling woman in striped white pyjamas receiving a bouquet of blush, cream and peach blooms from a florist in a garden with white hydrangea bushes`,
    url: "https://www.instagram.com/p/DecLwvSFoH_/",
  },
  {
    image: "/images/instagram/06.jpg",
    alt: `A bride in a white lace gown and gold drop earrings beside a groom in a white suit and light blue tie among green trees, with the words If this is your vibe across the image`,
    url: "https://www.instagram.com/reel/DdmtezVM5Gu/",
    isVideo: true,
  },
];
