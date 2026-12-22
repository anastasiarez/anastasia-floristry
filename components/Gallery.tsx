"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { setScrollLocked } from "./SmoothScroll";
import { galleryCopy, type GalleryImage } from "@/content/portfolio";

const PREVIEW_COUNT = 4;
const PORTRAIT = { width: 1000, height: 1400 };
const LANDSCAPE = { width: 1200, height: 900 };

/**
 * Portfolio gallery.
 *
 * Masonry columns keep each photo at its own orientation (portrait 5:7 or
 * landscape 4:3), except that on phones the first four shown photos are all
 * set portrait for a balanced 2x2 grid. Four are shown at rest on phones so
 * the two columns stay balanced (the fourth is hidden at md, which keeps the
 * three-column grid on one row); "See more" reveals the rest of the folder.
 * Any photo opens in a native modal dialog for a closer look; Escape, the
 * Close button or a click on the backdrop dismisses it, and the arrow keys,
 * buttons or a horizontal swipe step through the whole gallery, including
 * photos the grid has not revealed yet.
 *
 * `preview` is the home page collage: four hand-picked photos in the old
 * mixed-size grid, with no "See more". The photos open in the same viewer.
 */
export function Gallery({
  images,
  preview = false,
}: {
  images: readonly GalleryImage[];
  /** Show the mixed-size collage used on the home page. */
  preview?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const viewerOpen = openIndex !== null;

  const shown = preview || expanded ? images : images.slice(0, PREVIEW_COUNT);
  // Wider screens show three at rest (the fourth is hidden at md), so a
  // four-photo gallery still needs the button to reveal its last photo there.
  const hasMore = !preview && !expanded && images.length > PREVIEW_COUNT - 1;

  // Open and close the native modal dialog in step with state. showModal()
  // makes the rest of the page inert and moves focus into the dialog.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (viewerOpen && !dialog.open) dialog.showModal();
    if (!viewerOpen && dialog.open) dialog.close();
  }, [viewerOpen]);

  // Hold the page still while the viewer is open.
  useEffect(() => {
    if (!viewerOpen) return;
    setScrollLocked(true);
    return () => setScrollLocked(false);
  }, [viewerOpen]);

  // Left and right arrows step through the photos while the viewer is open.
  useEffect(() => {
    if (!viewerOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const delta = event.key === "ArrowLeft" ? -1 : 1;
      setOpenIndex((i) => (i === null ? i : (i + delta + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [viewerOpen, images.length]);

  if (images.length === 0) return null;

  const closeViewer = () => dialogRef.current?.close();
  const step = (delta: number) =>
    setOpenIndex((i) => (i === null ? i : (i + delta + images.length) % images.length));
  const current = openIndex === null ? null : images[openIndex];

  return (
    <Reveal>
      {preview ? (
        <ul className="grid grid-flow-dense grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {shown.map((img, index) => (
            <li
              key={img.src}
              className={`relative overflow-hidden bg-wisteria/20 ${
                index % 2 === 0 ? "row-span-2" : "aspect-4/3"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-haspopup="dialog"
                className="group relative block size-full cursor-zoom-in"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 82.5rem) 27rem, (min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="columns-2 gap-3 md:columns-3 md:gap-5">
          {shown.map((img, index) => {
            // On phones the first four shown photos are portrait so every
            // gallery opens on a balanced 2x2 grid; from md up each keeps its
            // own orientation. On phones the fourth photo balances the
            // masonry; wider screens show three, so hide the fourth until
            // expanded.
            const balanced = !expanded && index === PREVIEW_COUNT - 1;
            const frame = img.portrait
              ? "aspect-5/7"
              : index < PREVIEW_COUNT
                ? "aspect-5/7 md:aspect-4/3"
                : "aspect-4/3";
            return (
              <li
                key={img.src}
                className={`mb-3 break-inside-avoid md:mb-5 ${balanced ? "md:hidden" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  aria-haspopup="dialog"
                  className={`group relative block w-full cursor-zoom-in overflow-hidden bg-wisteria/20 ${frame}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 82.5rem) 27rem, (min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {hasMore && (
        <div className="mt-12 text-center">
          <button type="button" onClick={() => setExpanded(true)} className="eyebrow btn">
            {galleryCopy.seeMore}
          </button>
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-label={galleryCopy.viewer}
        onClose={() => setOpenIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeViewer();
        }}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          touchStart.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start || images.length < 2) return;

          const touch = event.changedTouches[0];
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;

          step(dx < 0 ? 1 : -1);
        }}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
        style={{ touchAction: "pan-y pinch-zoom" }}
        className="on-dark m-auto w-[calc(100vw-2rem)] max-w-[86rem] bg-transparent p-0 text-cream backdrop:bg-ink/95"
      >
        {current && openIndex !== null && (
          <div className="flex flex-col items-center gap-5">
            <div className="relative flex max-w-full items-center justify-center">
              <Image
                src={current.src}
                alt={current.alt}
                width={current.portrait ? PORTRAIT.width : LANDSCAPE.width}
                height={current.portrait ? PORTRAIT.height : LANDSCAPE.height}
                sizes="(min-width: 75rem) 1200px, 100vw"
                className="h-auto max-h-[84svh] w-auto max-w-full object-contain"
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label={galleryCopy.previous}
                    className="absolute left-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/50 bg-ink/55 text-cream backdrop-blur-sm transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-ink md:-left-16"
                  >
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="size-5"
                    >
                      <path
                        d="M14.5 5.5 8 12l6.5 6.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label={galleryCopy.next}
                    className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/50 bg-ink/55 text-cream backdrop-blur-sm transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-ink md:-right-16"
                  >
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="size-5"
                    >
                      <path
                        d="M9.5 5.5 16 12l-6.5 6.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={closeViewer}
              aria-label={galleryCopy.close}
              className="flex size-11 items-center justify-center rounded-full border border-cream/50 text-cream transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-ink"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="size-5"
              >
                <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        )}
      </dialog>
    </Reveal>
  );
}
