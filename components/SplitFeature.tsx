import Image from "next/image";
import Link from "next/link";
import { ImageCarousel } from "./ImageCarousel";
import { Reveal } from "./Reveal";

const mats = {
  sandstone: "bg-sandstone",
  wisteria: "bg-wisteria",
  sage: "bg-sage",
  none: "",
} as const;

/**
 * Image on one side, text on the other. Used for the approach block, the
 * bio, and each service detail on /services.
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
  decor,
  side = "left",
  id,
  mat = "sandstone",
  spacious = false,
}: {
  eyebrow?: string;
  title: string;
  body: string | readonly string[];
  bullets?: readonly string[];
  cta?: { label: string; href: string };
  image: string;
  imageAlt: string;
  /** When more than one photo is passed, the frame becomes a carousel. */
  images?: readonly { src: string; alt: string }[];
  /** Accessible name for the carousel, when `images` has more than one photo. */
  carouselLabel?: string;
  /** Delicate background mark that straddles this section's lower edge. */
  decor?: { src: string; alt: string };
  /** Which side the image sits on at md and up. */
  side?: "left" | "right";
  id?: string;
  /** Colour of the offset block behind the photo. */
  mat?: keyof typeof mats;
  /** Extra vertical breathing room around the section. */
  spacious?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative bg-linen ${spacious ? "py-(--spacing-section-lg)" : "py-(--spacing-section)"}`}
    >
      <div className="relative z-20 mx-auto grid max-w-(--container-wide) items-center gap-14 px-(--spacing-gutter) md:grid-cols-2 md:gap-24">
        <Reveal className={side === "right" ? "md:order-2" : "md:order-1"}>
          <div className="relative">
            {mat !== "none" && (
              <span
                aria-hidden="true"
                className={`absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 ${mats[mat]}`}
              />
            )}
            <div className="relative">
              {images && images.length > 1 ? (
                <ImageCarousel images={images} label={carouselLabel ?? imageAlt} />
              ) : (
                <div className="relative aspect-4/5 w-full bg-wisteria/20">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    quality={87}
                    sizes="(min-width: 82.5rem) 41rem, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal className={side === "right" ? "md:order-1" : "md:order-2"}>
          {eyebrow && <p className="eyebrow text-evergreen">{eyebrow}</p>}
          <h2 className="mt-7 text-display-xs">{title}</h2>
          {Array.isArray(body) ? (
            <div className="mt-10 space-y-5">
              {body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : (
            <p className="mt-10">{body}</p>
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
            <Link href={cta.href} className="eyebrow link-underline mt-12 inline-block text-evergreen">
              {cta.label}
            </Link>
          )}
        </Reveal>
      </div>

      {decor && (
        <Image
          src={decor.src}
          alt={decor.alt}
          width={1200}
          height={1241}
          sizes="(min-width: 48rem) 48vw, 13rem"
          className="pointer-events-none absolute top-full right-0 z-10 h-auto w-(--size-bird) -translate-y-1/2 select-none opacity-30"
        />
      )}
    </section>
  );
}
