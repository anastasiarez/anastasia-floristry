"use client";

import { useEffect, useRef, useState } from "react";
import { Section } from "./Section";
import { testimonialsCopy, type Testimonial } from "@/content/testimonials";

/**
 * Rotating testimonial band.
 *
 * All quotes are rendered into the DOM (inactive ones hidden with
 * `aria-hidden` rather than removed) so search engines index every quote
 * even though only one is visible at a time.
 */
const INTERVAL_MS = 7000;

export function Testimonials({ items }: { items: readonly Testimonial[] }) {
  const [index, setIndex] = useState(0);
  // A ref, not state: pausing renders nothing, and as state every mouse cross
  // re-rendered the band and restarted the rotation from zero.
  const paused = useRef(false);

  useEffect(() => {
    if (items.length < 2) return;
    // WCAG 2.2.2: no automatic movement for people who asked for less motion.
    // The dots still let them move through the quotes.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!paused.current) setIndex((i) => (i + 1) % items.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [items.length]);

  if (items.length === 0) return null;

  return (
    <Section width="wide" surface="sandstone">
      <div
        className="text-center"
        // Paused while hovered or while keyboard focus is inside, so nothing
        // moves under someone who is reading or using the dots.
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onFocus={() => (paused.current = true)}
        onBlur={() => (paused.current = false)}
      >
        <span aria-hidden="true" className="brand-sprig mx-auto mb-6 w-28 text-mauve" />
        <p className="script text-script-sm text-mauve">{testimonialsCopy.accent}</p>

        {/* Grid stacking keeps the band a constant height, so rotation
            does not shift the rest of the page. */}
        <div className="mt-10 grid">
          {items.map((t, i) => (
            <blockquote
              key={t.author + i}
              aria-hidden={i !== index}
              // Inert keeps the links on hidden slides out of the tab order.
              inert={i !== index}
              className={`col-start-1 row-start-1 transition-opacity duration-1000 ${
                i === index ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <a
                href={t.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mx-auto block max-w-5xl"
              >
                <p className="review-quote text-ink transition-colors duration-300 group-hover:text-mauve-tx">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <span className="eyebrow mt-8 block text-evergreen-tx">
                  {t.author}
                  {t.context && <span className="text-ink">, {t.context}</span>}
                  <span className="sr-only"> {testimonialsCopy.newTab}</span>
                </span>
                <span className="eyebrow mt-6 inline-block text-evergreen-tx underline decoration-1 underline-offset-4 transition-colors duration-300 group-hover:text-mauve-tx">
                  {testimonialsCopy.link}
                </span>
              </a>
            </blockquote>
          ))}
        </div>

        {items.length > 1 && (
          <div className="mt-12 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
              aria-label={testimonialsCopy.prev}
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-linen"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="size-5"
              >
                <path d="M14.5 5.5 8 12l6.5 6.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="flex justify-center gap-3">
              {items.map((t, i) => (
                <button
                  key={t.author + i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={testimonialsCopy.dotLabel(i + 1, items.length)}
                  aria-current={i === index}
                  // 24px target (WCAG 2.5.8) around a 6px dot.
                  className="flex size-6 items-center justify-center"
                >
                  <span
                    className={`icon-line size-1.5 rounded-full transition-colors ${
                      i === index ? "bg-mauve" : "bg-ink/30"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % items.length)}
              aria-label={testimonialsCopy.next}
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-linen"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="size-5"
              >
                <path d="M9.5 5.5 16 12l-6.5 6.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </Section>
  );
}
