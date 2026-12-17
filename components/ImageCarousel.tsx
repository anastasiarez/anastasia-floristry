"use client";

import Image from "next/image";
import { useState } from "react";
import { carouselLabels } from "@/content/site";

const sizes = "(min-width: 82.5rem) 41rem, (min-width: 768px) 50vw, 100vw";

/**
 * Crossfading photo carousel for a single portrait frame.
 * Controls sit on the photo; swipe works on the image itself.
 */
export function ImageCarousel({
  images,
  label,
}: {
  images: readonly { src: string; alt: string }[];
  label: string;
}) {
  const [index, setIndex] = useState(0);
  const [startX, setStartX] = useState<number | null>(null);
  const count = images.length;

  const go = (next: number) => setIndex(((next % count) + count) % count);

  return (
    <div
      className="relative aspect-4/5 w-full touch-pan-y overflow-hidden"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerDown={(event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        if ((event.target as HTMLElement).closest("button")) return;
        setStartX(event.clientX);
      }}
      onPointerUp={(event) => {
        if (startX == null) return;
        const delta = event.clientX - startX;
        if (delta > 48) go(index - 1);
        else if (delta < -48) go(index + 1);
        setStartX(null);
      }}
      onPointerCancel={() => setStartX(null)}
    >
      {images.map((img, i) => (
        <div
          key={img.src}
          className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${
            i === index ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-hidden={i !== index}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes={sizes}
            className="object-cover"
          />
        </div>
      ))}

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-linear-to-t from-ink/45 to-transparent px-4 pt-14 pb-4">
        <button
          type="button"
          aria-label={carouselLabels.previous}
          onClick={() => go(index - 1)}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream/90 text-ink transition-colors hover:bg-cream focus-visible:bg-cream"
        >
          <Chevron direction="left" />
        </button>

        <div className="flex items-center gap-1 rounded-full bg-cream/90 px-1.5 py-1">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              aria-label={carouselLabels.photo(i + 1, count)}
              aria-current={i === index ? "true" : undefined}
              onClick={() => setIndex(i)}
              className="grid size-6 place-items-center"
            >
              {/* 24px target around a 6px dot (WCAG 2.5.8). */}
              <span
                className={`h-1.5 rounded-full bg-ink transition-all duration-300 motion-reduce:transition-none ${
                  i === index ? "w-6" : "w-1.5 opacity-60"
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label={carouselLabels.next}
          onClick={() => go(index + 1)}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream/90 text-ink transition-colors hover:bg-cream focus-visible:bg-cream"
        >
          <Chevron direction="right" />
        </button>
      </div>
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden fill="none">
      <path
        d={direction === "left" ? "M10 3 L5 8 L10 13" : "M6 3 L11 8 L6 13"}
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}
