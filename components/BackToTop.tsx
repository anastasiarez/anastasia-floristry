"use client";

import { useEffect, useState } from "react";
import { navLabels } from "@/content/site";
import { scrollToTop } from "./SmoothScroll";

/**
 * Floating back-to-top control.
 *
 * Appears once the visitor is past the first screenful, which is when jumping
 * back becomes useful. While invisible it is also out of the tab order and
 * hidden from assistive tech, so it never becomes a mystery stop.
 *
 * The scroll itself goes through SmoothScroll's Lenis instance (see
 * scrollToTop): a plain `window.scrollTo` would fight its animation loop.
 */
const SHOW_AFTER = 480;

export function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > SHOW_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={navLabels.toTop}
      aria-hidden={shown ? undefined : true}
      tabIndex={shown ? undefined : -1}
      className={`fixed right-4 bottom-4 z-40 grid size-11 place-items-center rounded-full border border-ink/25 bg-linen/90 text-ink backdrop-blur-sm transition-[opacity,translate,background-color,color] duration-500 hover:bg-ink hover:text-linen motion-reduce:transition-none md:right-6 md:bottom-6 ${
        shown ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" stroke="currentColor" strokeWidth="1.25" />
      </svg>
    </button>
  );
}
