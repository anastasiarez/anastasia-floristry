"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "./Reveal";
import { vendors, vendorsCopy } from "@/content/vendors";

/**
 * Venue logo marquee.
 *
 * A continuous row of logos that loops left, pauses on hover or keyboard
 * focus, and wraps into a static grid when the visitor prefers reduced motion.
 * A visible toggle pauses the motion for anyone who cannot hover (WCAG 2.2.2);
 * it is hidden under reduced motion, where the strip is already still.
 * The second copy of the list exists only to make the loop seamless: it is
 * hidden from assistive technology and kept out of the tab order.
 *
 * The supplied marks are normalised to ink on transparency (Tapestry Hall
 * keeps its reversed disc and cream lettering) so the lighter logos (Elora
 * Mill, Langdon Hall, Casa Loma, Spencer's) read as clearly as the dark ones.
 * Each logo is the link.
 */
export function VendorBand() {
  const [paused, setPaused] = useState(false);

  if (vendors.length === 0) return null;

  return (
    <section aria-label={vendorsCopy.label} className="bg-linen py-(--spacing-section)">
      <div className="mx-auto max-w-(--container-wide) px-(--spacing-gutter)">
        <Reveal className="text-center">
          <p className="mx-auto max-w-xl text-body-sm text-ink/75">{vendorsCopy.body}</p>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            className="logo-marquee-toggle eyebrow mt-5 cursor-pointer text-evergreen-tx underline underline-offset-4"
          >
            {paused ? vendorsCopy.play : vendorsCopy.pause}
          </button>
        </Reveal>
      </div>

      <Reveal className="mt-8 md:mt-10">
        <div className="logo-marquee-wrap" data-paused={paused || undefined}>
          <div className="logo-marquee">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 || undefined}
                className="flex shrink-0 items-center gap-x-12 pr-12 md:gap-x-20 md:pr-20"
              >
                {vendors.map((v) => (
                  <li key={v.name} className="shrink-0">
                    <a
                      href={v.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={copy === 1 ? -1 : undefined}
                      aria-label={`${v.name} ${vendorsCopy.newTab}`}
                      className="flex items-center justify-center"
                    >
                      <Image
                        src={v.logo}
                        alt={v.name}
                        width={v.width}
                        height={v.height}
                        sizes="(min-width: 768px) 20rem, 12rem"
                        className="h-14 w-auto max-w-full object-contain opacity-90 transition-opacity duration-300 hover:opacity-100 md:h-20"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
