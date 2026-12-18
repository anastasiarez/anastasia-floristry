"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * The running Lenis instance, if there is one.
 *
 * Kept in module scope so other client components can ask it to scroll (the
 * back-to-top button) instead of calling `window.scrollTo`. Lenis drives the
 * scroll position frame by frame, and a native smooth scroll fights it.
 */
let instance: Lenis | null = null;

/** Scroll to the top, through Lenis when it is active, natively otherwise. */
export function scrollToTop() {
  if (instance) instance.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * Hold the page still behind a modal (the gallery photo viewer). Stops Lenis
 * when it is running; otherwise falls back to a CSS overflow lock.
 */
export function setScrollLocked(locked: boolean) {
  if (instance) {
    if (locked) instance.stop();
    else instance.start();
  }
  document.documentElement.classList.toggle("scroll-locked", locked);
}

/**
 * Inertial wheel scrolling.
 *
 * Lenis eases the page toward the wheel's target instead of jumping there, the
 * glide the reference site has. It moves the real scroll position frame by
 * frame, so the CSS scroll reveals, the parallax band and native anchor jumps
 * all keep working.
 *
 * Mounted once in the root layout so the holding page gets it too. Off entirely
 * for anyone who asks for reduced motion: the page then scrolls natively.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      // Anchor links (e.g. /services#signature-weddings) glide instead of jumping.
      anchors: true,
    });
    instance = lenis;

    return () => {
      instance = null;
      lenis.destroy();
    };
  }, []);

  return null;
}
