import Image from "next/image";
import Link from "next/link";
import { ImageCarousel } from "./ImageCarousel";
import { Reveal } from "./Reveal";

/**
 * One paragraph of body copy. A plain string renders as-is; the object form
 * sets its `lead` in italic and follows with `rest`.
 */
export type BodyParagraph = string | { lead: string; rest: string };

/**
 * Image on one side, text on the other. Used for the approach block, the
 * bio, and each service detail on /services.
 *
 * The section and its inner grid stay transparent so the block sits directly
 * on the page surface, with no offset photo mat.
 */
export function SplitFeature({
  eyebrow,
  title,
  body,
  bullets,
  cta,
  image,
  imageAlt,
  images,
  carouselLabel,
  side = "left",
  id,
  spacious = false,
  imageSize = "half",
  stretchImage = false,
}: {
  eyebrow?: string;
  title: string;
  body: string | readonly BodyParagraph[];
  bullets?: readonly string[];
  cta?: { label: string; href: string };
  image: string;
  imageAlt: string;
  /** When more than one photo is passed, the frame becomes a carousel. */
  images?: readonly { src: string; alt: string }[];
  /** Accessible name for the carousel, when `images` has more than one photo. */
  carouselLabel?: string;
  /** Which side the image sits on at md and up. */
  side?: "left" | "right";
  id?: string;
  /** Extra vertical breathing room around the section. */
  spacious?: boolean;
  /** Image column width at md and up: half the grid, or one third. */
  imageSize?: "half" | "third";
  /**
   * From lg up, stretch the photo to the exact height of the text column,
   * top of the eyebrow to bottom of the button. For a tall photo crop that
   * should run the full length of the block.
   */
  stretchImage?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative ${spacious ? "py-(--spacing-section-lg)" : "py-(--spacing-section)"}`}
    >
      <div
        className={`relative z-20 mx-auto grid max-w-(--container-wide) items-center gap-14 bg-transparent px-(--spacing-gutter) ${
          imageSize === "third"
            ? "md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-20"
            : "md:grid-cols-2 md:gap-24"
        } ${stretchImage ? "lg:items-stretch" : ""}`}
      >
        <Reveal
          className={`${side === "right" ? "md:order-2" : "md:order-1"} ${
            stretchImage ? "lg:h-full" : ""
          }`}
        >
          <div className={`relative ${stretchImage ? "lg:h-full" : ""}`}>
            {images && images.length > 1 ? (
              <ImageCarousel images={images} label={carouselLabel ?? imageAlt} />
            ) : (
              <div
                className={`relative aspect-4/5 w-full bg-wisteria/20 ${
                  stretchImage ? "lg:aspect-auto lg:h-full" : ""
                }`}
              >
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  quality={87}
                  sizes={
                    imageSize === "third"
                      ? "(min-width: 82.5rem) 26rem, (min-width: 768px) 30vw, 100vw"
                      : "(min-width: 82.5rem) 41rem, (min-width: 768px) 50vw, 100vw"
                  }
                  className={`object-cover ${stretchImage ? "object-[50%_20%]" : ""}`}
                />
              </div>
            )}
          </div>
        </Reveal>

        <Reveal className={side === "right" ? "md:order-1" : "md:order-2"}>
          {eyebrow && <p className="eyebrow text-evergreen">{eyebrow}</p>}
          <h2 className="mt-7 text-display-xs">{title}</h2>
          {typeof body === "string" ? (
            <p className="mt-10">{body}</p>
          ) : (
            <div className="mt-10 space-y-5">
              {body.map((paragraph) =>
                typeof paragraph === "string" ? (
                  <p key={paragraph}>{paragraph}</p>
                ) : (
                  <p key={`${paragraph.lead}${paragraph.rest}`}>
                    <em>{paragraph.lead}</em>
                    {paragraph.rest}
                  </p>
                ),
              )}
            </div>
          )}

          {bullets && bullets.length > 0 && (
            <ul className="mt-10 space-y-4">
              {bullets.map((b) => (
                <li key={b} className="flex gap-4 text-body-sm">
                  <span aria-hidden className="mt-3 h-px w-5 shrink-0 bg-mauve" />
                  {b}
                </li>
              ))}
            </ul>
          )}

          {cta && (
            <Link href={cta.href} className="btn-italic mt-12">
              {cta.label}
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  );
}
