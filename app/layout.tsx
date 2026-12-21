import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Montserrat,
  Pinyon_Script,
  Prata,
} from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { navLabels, site } from "@/content/site";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

/* ---------------------------------------------------------------------------
   FONTS

   Both are the free substitutes the brand guidelines explicitly sanction:

     Myroge      (display serif)  -> Prata
     Sweet Sans  (eyebrow/subhead) -> Montserrat
     Montserrat Light (body)       -> Montserrat 400

   Prata ships a single 400 weight. Display headings ask for 600, which the
   browser synthesises from the regular cut (Myroge does the same); see the
   h1–h3 rule in globals.css.

   The reference design's script face is gone. The brand's script
   (OPTIExcelsior) is licensed for the logo only, and the guidelines specify no
   web script role, so decorative accents use the display serif instead.
   Pinyon Script is the one exception: screen-only, used just for the Google
   review quotes in the testimonial slideshow.
   --------------------------------------------------------------------------- */

const display = Prata({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-prata",
  display: "swap",
  // Only a fallback for Myroge and the small script accents now, so it should
  // not compete with the hero for an early preload.
  preload: false,
});

/** Licensed brand headline face. Only weight 400 exists; headings use 600 synthetically. */
const myroge = localFont({
  src: "./fonts/MYROGE-Regular.woff",
  weight: "400",
  variable: "--font-myroge-face",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const body = Montserrat({
  subsets: ["latin"],
  // 400 rather than the guidelines' Light cut: at 16px on Linen the Light
  // weight read faint, and the brief asked for more contrast. 600 is for
  // form labels, item names and the calculator's emphasis.
  weight: ["400", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

/** Cormorant Garamond: 300 Light for the home hero headline (with its italic
 *  cut for the lowercase accents) and 500 italic for the nav, subtitle, hero
 *  button and the large approach-block button. */
const navFace = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

/** Cursive face for the Google review slideshow only. */
const reviewScript = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pinyon-script",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: `${site.tagline} in ${site.location.city}, ${site.location.region}. ${site.location.serviceArea}.`,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_CA",
  },
  /**
   * Driven by `site.indexable`. While false this serves `noindex, nofollow`
   * on every page (child routes inherit, since none override `robots`).
   *
   * Note we deliberately do NOT also add `Disallow` to robots.txt: blocking
   * the crawl would stop Google from ever reading this noindex, which is how
   * pages end up stuck in the index. Allow the crawl, refuse the indexing.
   */
  robots: site.indexable
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
};

/**
 * LocalBusiness structured data. Google uses this for the knowledge panel
 * and local results, which is the highest-value SEO win for a business
 * that serves one region.
 */
function StructuredData() {
  const json = {
    "@context": "https://schema.org",
    "@type": "Florist",
    name: site.name,
    description: site.tagline,
    url: site.url,
    email: site.contact.email,
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.regionCode,
      addressCountry: site.location.countryCode,
    },
    areaServed: site.location.serviceArea,
    ...(site.social.instagram ? { sameAs: [site.social.instagram] } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-CA"
      className={`${display.variable} ${body.variable} ${myroge.variable} ${navFace.variable} ${reviewScript.variable}`}
      // Next 16 turns smooth scrolling off while changing pages when this is
      // set; without it, leaving a page from the footer scrolled slowly back up.
      data-scroll-behavior="smooth"
    >
      <body>
        {/* Without JavaScript the observer in Reveal never runs; show the
            content instead of leaving the whole page at opacity 0. */}
        <noscript>
          <style>{`.reveal{opacity:1!important;translate:none!important;filter:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="eyebrow sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-100 focus:bg-linen focus:px-5 focus:py-3"
        >
          {navLabels.skip}
        </a>
        {/*
          <main> lives in the route-group layouts, so the full site can put the
          nav and footer outside it: (holding) for the public holding page,
          (site) for every other page.
        */}
        {children}
        <SmoothScroll />
        <StructuredData />
        {/*
          Vercel Analytics. Cookieless and with no persistent identifier, which
          is why it was chosen over Google Analytics: no consent banner is
          required, and the privacy policy stays simple.

          Collection only happens on Vercel deployments, and must also be
          enabled in the project's Analytics tab. The package alone does
          nothing.
        */}
        <Analytics />
      </body>
    </html>
  );
}
