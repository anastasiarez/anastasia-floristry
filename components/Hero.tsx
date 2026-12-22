import Image from "next/image";
import Link from "next/link";
import { HeroVideo } from "./HeroVideo";
import { Reveal } from "./Reveal";

type HeroTitleLine = {
  before: string;
  /** Word or phrase set in Cormorant Garamond Light italic lowercase. */
  accent?: string;
  after?: string;
};

type HeroProps = {
  /** Rendered as the page h1. Pass two parts to break across lines. */
  titleTop?: string;
  titleBottom?: string;
  /** One entry per line, for headings that need an exact line break. */
  titleLines?: readonly HeroTitleLine[];
  /** Small tracked label above the title. */
  eyebrow?: string;
  /** One line below the title. */
  subtitle?: string;
  /** Link rendered under the copy (the home hero's opening invitation). */
  cta?: { label: string; href: string };
  image: string;
  imageAlt: string;
  /** Optional muted looping film for the full home hero. `image` is its poster. */
  video?: string;
  /** Full home hero (tall film, copy revealed on scroll) or a short page banner. */
  full?: boolean;
  /** Darken the media for cream type. Off when only the logo sits on it. */
  scrim?: boolean;
  /**
   * Page heading kept in the markup for screen readers and search engines
   * when the photo header carries no visible type. Rendered as an `h1`.
   */
  srTitle?: string;
};

/**
 * Full-bleed media hero with overlaid type.
 *
 * The full home variant is a tall, edge-to-edge looping film. Its headline
 * sits just below the first screen and fades up via Reveal once the visitor
 * scrolls a little; the looping video continues behind it. The inner-page
 * variant is a shorter photo banner with the copy centred on load.
 *
 * `.scrim` darkens an inner-page photo behind its type; `.scrim-hero` holds
 * ink over the top nav and lower copy bands of the full film. Pick stills
 * with a mid-tone centre: on a near-white centre even the small eyebrow can
 * fall short of AA.
 *
 * `preload` is set on the still because it is the largest contentful paint on
 * the page (and the poster until the hero film's first frame arrives).
 */
export function Hero({
  titleTop,
  titleBottom,
  titleLines,
  eyebrow,
  subtitle,
  cta,
  image,
  imageAlt,
  video,
  full = false,
  scrim = true,
  srTitle,
}: HeroProps) {
  const hasCopy = Boolean(titleTop || titleLines || eyebrow || subtitle || cta);

  const copy = (
    <>
      {eyebrow && <p className="eyebrow mb-6">{eyebrow}</p>}

      {(titleTop || titleLines) && (
        <h1 className={full ? "text-hero-title hero-title" : "text-display-lg"}>
          {titleLines
            ? titleLines.map((line) => (
                <span key={line.before} className="block whitespace-nowrap">
                  {line.before}
                  {line.accent && (
                    <span className="hero-title-accent">{line.accent}</span>
                  )}
                  {line.after}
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

      {subtitle &&
        (full ? (
          <p className="hero-sub mt-10">{subtitle}</p>
        ) : (
          <p className="eyebrow mt-8">{subtitle}</p>
        ))}

      {cta && (
        <Link href={cta.href} className={`hero-cta ${full ? "mt-16" : "mt-10"}`}>
          {cta.label}
        </Link>
      )}
    </>
  );

  return (
    <section
      data-nav-overlay
      className={
        full
          ? "relative min-h-svh overflow-hidden px-(--spacing-gutter)"
          : "relative flex min-h-[60svh] items-center justify-center overflow-hidden px-(--spacing-gutter) pt-(--header-h) md:min-h-[82.5svh]"
      }
    >
      {srTitle && <h1 className="sr-only">{srTitle}</h1>}
      <Image
        src={image}
        alt={imageAlt}
        fill
        preload
        quality={85}
        sizes="100vw"
        className={
          full
            ? "hero-photo hero-media"
            : "hero-photo object-cover object-top"
        }
      />
      {video && (
        <HeroVideo src={video} className="hero-media absolute inset-0 h-full w-full" />
      )}
      {scrim && (
        <div
          aria-hidden
          className={`${full ? "scrim-hero" : "scrim"} absolute inset-0`}
        />
      )}
      {!full && <div aria-hidden className="hero-shade absolute inset-0" />}

      {hasCopy &&
        (full ? (
          <div className="relative mx-auto max-w-(--container-content) pb-(--hero-bottom) pt-(--hero-copy-top) text-center text-cream">
            <Reveal rootMargin="0px">
              <div className="on-dark">{copy}</div>
            </Reveal>
          </div>
        ) : (
          <div className="hero-enter on-dark relative mx-auto max-w-(--container-content) text-center text-cream">
            {copy}
          </div>
        ))}
    </section>
  );
}
