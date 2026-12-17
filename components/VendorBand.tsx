import Image from "next/image";
import { Reveal } from "./Reveal";
import { vendors, vendorsCopy } from "@/content/vendors";

/**
 * "Proudly serving" venue strip.
 *
 * A quiet row of watermarks rather than a logo table: no cells, no rules, small
 * muted logos that come back to full colour on hover. Each logo is the link.
 * The supplied files were flattened onto white, so their backgrounds were cut
 * to transparency once rather than relying on a blend mode.
 */
export function VendorBand() {
  if (vendors.length === 0) return null;

  return (
    <section className="bg-linen py-(--spacing-section)">
      <div className="mx-auto max-w-(--container-wide) px-(--spacing-gutter)">
        <Reveal className="text-center">
          <h2 className="eyebrow text-evergreen">{vendorsCopy.accent}</h2>
          <p className="mx-auto mt-3 max-w-xl text-body-sm text-ink/75">{vendorsCopy.body}</p>
        </Reveal>

        <ul className="mt-8 grid grid-cols-3 items-center gap-x-6 gap-y-8 md:mt-10 md:grid-cols-6 md:gap-x-8">
          {vendors.map((v, i) => (
            <li key={v.name}>
              <Reveal delay={i * 45}>
                <a
                  href={v.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center"
                >
                  <Image
                    src={v.logo}
                    alt=""
                    width={v.width}
                    height={v.height}
                    sizes="(min-width: 768px) 8rem, 30vw"
                    className="h-9 w-auto max-w-full object-contain opacity-80 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0 group-focus-visible:opacity-100 group-focus-visible:grayscale-0 sm:h-10"
                  />
                  <span className="sr-only">
                    {v.name}{" "}
                    {vendorsCopy.newTab}
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
