import Image from "next/image";

type HeroProps = {
  /** Rendered as the page h1. Pass two parts to break across lines. */
  titleTop?: string;
  titleBottom?: string;
  /** One string per line, for headings that need an exact line break. */
  titleLines?: readonly string[];
  /** Small tracked label above the title. */
  eyebrow?: string;
  /** One line below the title. */
  subtitle?: string;
  image: string;
  imageAlt: string;
  /** Full viewport height, for the home page. Otherwise a shorter band. */
  full?: boolean;
  /** Darken the photo for white type. Off when only the logo sits on it. */
  scrim?: boolean;
  /**
   * Page heading kept in the markup for screen readers and search engines
   * when the photo header carries no visible type. Rendered as an `h1`.
   */
  srTitle?: string;
};

/**
 * Full-bleed image hero with overlaid type.
 *
 * A `.scrim` darkens the photo behind the white text (see globals.css).
 * Pick hero photos with a mid-tone centre: on a near-white centre the small
 * eyebrow and subtitle can still fall short of AA.
 *
 * `preload` is set because the hero is always the largest contentful paint
 * on its page.
 */
export function Hero({
  titleTop,
  titleBottom,
  titleLines,
  eyebrow,
  subtitle,
  image,
  imageAlt,
  full = false,
  scrim = true,
  srTitle,
}: HeroProps) {
  return (
    <section
      className={`relative flex items-center justify-center overflow-hidden px-(--spacing-gutter) pt-(--header-h) ${
        full ? "min-h-[96svh]" : "min-h-[60svh] md:min-h-[82.5svh]"
      }`}
    >
      {srTitle && <h1 className="sr-only">{srTitle}</h1>}
      <Image
        src={image}
        alt={imageAlt}
        fill
        preload
        quality={85}
        sizes="100vw"
        className={`hero-photo object-cover ${
          full ? "object-center" : "object-top"
        }`}
      />
      {scrim && <div aria-hidden className="scrim absolute inset-0" />}
      {!full && <div aria-hidden className="hero-shade absolute inset-0" />}

      {(titleTop || titleLines || eyebrow || subtitle) && (
        <div className="hero-enter on-dark relative mx-auto max-w-(--container-content) text-center text-cream">
          {eyebrow && <p className="eyebrow mb-6">{eyebrow}</p>}

          {(titleTop || titleLines) && (
            <h1 className={full ? "text-hero-title font-myroge" : "text-display-lg"}>
              {titleLines
                ? titleLines.map((line) => (
                    <span key={line} className="block whitespace-nowrap">
                      {line}
                    </span>
                  ))
                : titleTop}
              {!titleLines && titleBottom && (
                <>
                  <br />
                  {titleBottom}
                </>
              )}
            </h1>
          )}

          {subtitle && <p className={`eyebrow mt-8 ${full ? "text-hero-sub" : ""}`}>{subtitle}</p>}
        </div>
      )}
    </section>
  );
}
