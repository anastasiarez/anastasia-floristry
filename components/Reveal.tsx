"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Fades a block up and into focus as it enters the viewport.
 *
 * Uses IntersectionObserver rather than scroll-linked CSS so it behaves the
 * same in every browser and can stagger siblings with `delay`. The visual
 * transition lives in `.reveal` / `.is-visible` in app/globals.css; a
 * `<noscript>` rule keeps the content visible if JavaScript never runs.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  rootMargin = "0px 0px -8% 0px",
}: {
  children: ReactNode;
  className?: string;
  /** Milliseconds to hold before this block animates, for staggered rows. */
  delay?: number;
  /** Pass `0px` to reveal as soon as any part enters the viewport. */
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      // A little before the block is fully in view, so it has finished
      // settling by the time it reaches the reading position. The home hero
      // passes `0px` because its copy starts just below the first screen and
      // should begin fading in on the first small scroll.
      { threshold: 0.01, rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={delay && visible ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
