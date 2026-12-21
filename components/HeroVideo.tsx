"use client";

import { useEffect, useRef } from "react";

/**
 * Looping background film for the home hero.
 *
 * Playback starts only after mount (and never under prefers-reduced-motion),
 * so the still image behind it is the poster until the first frame is ready,
 * is the whole hero with JavaScript off, and is all a reduced-motion visitor
 * sees. Audio is stripped at encode time; `muted` is repeated as an attribute
 * and a property because browsers only allow autoplay when it is set.
 */
export function HeroVideo({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      if (reduce.matches) {
        video.pause();
        video.hidden = true;
        return;
      }
      video.hidden = false;
      video.muted = true;
      void video.play().catch(() => {});
    };

    sync();
    reduce.addEventListener("change", sync);
    return () => reduce.removeEventListener("change", sync);
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
