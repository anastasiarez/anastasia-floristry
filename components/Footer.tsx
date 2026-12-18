import Link from "next/link";
import Image from "next/image";
import { routes, site, footerCopy } from "@/content/site";
import { instagramPosts } from "@/content/instagram";

export function Footer() {
  return (
    <footer className="on-dark bg-evergreen text-cream">
      {/* Instagram is where her new work goes first, so it gets a real button
          on every page, not only a footer text link. */}
      <div className="border-b border-cream/15 px-(--spacing-gutter) py-14 text-center">
        <p>{footerCopy.instagramLead}</p>
        <ul
          aria-label={footerCopy.instagramGalleryTitle}
          className="mx-auto mt-10 grid max-w-(--container-wide) grid-cols-3 gap-2 md:grid-cols-6"
        >
          {instagramPosts.map((post) => (
            <li key={post.image}>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block aspect-square overflow-hidden"
              >
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  sizes="(min-width: 82.5rem) 14rem, (min-width: 768px) 16vw, 33vw"
                  className="object-cover"
                />
                {post.isVideo && (
                  <span className="absolute inset-0 grid place-items-center">
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="h-10 w-10 text-cream"
                    >
                      <path d="M8 5v14l11-7z" fill="currentColor" />
                    </svg>
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={site.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="eyebrow btn btn-light mt-10"
        >
          {footerCopy.instagramButton}
        </a>
      </div>
      <div className="mx-auto max-w-(--container-wide) px-(--spacing-gutter) py-24">
        <div className="grid gap-14 md:grid-cols-3 md:gap-10">
          {/* Brand + service area */}
          <div>
            {/*
              The brand mark, in Linen on the Evergreen footer. The guidelines
              name the website footer as one of its uses, and the full lockup
              shrank its tagline to an unreadable 5px here. Plain <img> as in
              Nav.tsx: an SVG gains nothing from next/image.
            */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              loading="lazy"
              src="/brand/mark-linen.svg"
              alt={site.name}
              width={890}
              height={718}
              className="h-14 w-auto"
            />
            <p className="mt-5 max-w-xs text-body-sm">{site.location.serviceArea}</p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <p className="eyebrow text-cream">{footerCopy.explore}</p>
            <ul className="mt-5 space-y-2">
              {routes.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-body-sm link-underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className="eyebrow text-cream">{footerCopy.contact}</p>
            <ul className="mt-5 space-y-2 text-body-sm">
              <li>
                <a href={`mailto:${site.contact.email}`} className="link-underline">
                  {site.contact.email}
                </a>
              </li>
              {site.contact.phone && (
                <li>
                  <a
                    href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}
                    className="link-underline"
                  >
                    {site.contact.phone}
                  </a>
                </li>
              )}
              {site.social.instagram && (
                <li>
                  <a
                    href={site.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline"
                  >
                    {footerCopy.instagramLink}
                  </a>
                </li>
              )}
              {site.social.pinterest && (
                <li>
                  <a
                    href={site.social.pinterest}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline"
                  >
                    {footerCopy.pinterestLink}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
