"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/content/site";

/**
 * Masthead over the hero media, fixed so it stays reachable as the page moves.
 *
 * A dark ink gradient sits behind the cream lockup and links at every scroll
 * position, so the header reads as one continuous band rather than swapping to
 * a light bar as the page moves.
 *
 * A centred logo sits above the fold on every page, with the five page links
 * in Cormorant Garamond italic lowercase. Phones put the links in one centred
 * row underneath the logo; from md up the nav spans the full page width, the
 * links spread across the outer columns and sit level with the wordmark inside
 * the lockup (not the crest or tagline), with the logo still dead centre.
 *
 * The header is out of flow over the photo. `--header-h` in globals.css
 * mirrors its height so inner-page banners and anchor jumps clear it, and
 * `.hero-shade` on short phone banners keeps the cream mark and links legible.
 */
export function Nav() {
  const pathname = usePathname();
  const split = Math.floor(nav.length / 2);
  const left = nav.slice(0, split);
  const right = nav.slice(split);

  const linkClass =
    "link-hover font-nav text-nav inline-flex min-h-11 items-center whitespace-nowrap font-medium italic lowercase text-cream";

  return (
    <header className="site-header">
      <nav
        aria-label="Main"
        className="on-dark flex w-full flex-wrap items-center justify-center gap-x-(--nav-gap) gap-y-(--header-row-gap) px-(--spacing-gutter) py-(--header-pad) md:grid md:grid-cols-[1fr_auto_1fr] md:gap-y-0"
      >
        <Link
          href="/"
          aria-label={site.name}
          aria-current={isActive(pathname, "/") ? "page" : undefined}
          className="flex basis-full justify-center transition-opacity hover:opacity-80 md:col-start-2 md:row-start-1"
        >
          {/*
            The linen alt lockup (crest, wordmark, tagline) derived in
            public/brand from her supplied PNG, never the original.
          */}
          <Image
            src="/brand/alt-linen.png"
            alt={site.name}
            width={900}
            height={361}
            preload
            quality={85}
            sizes="(min-width: 48rem) 360px, 170px"
            className="brand-logo h-(--logo-h) w-auto"
          />
        </Link>

        {/* One DOM order for both layouts: all five links read in sequence. */}
        <div className="contents">
          <ul className="nav-pages contents md:col-start-1 md:row-start-1 md:flex md:items-center md:justify-evenly md:gap-x-(--nav-gap)">
            {left.map((item) => (
              <li key={item.href}>
                <NavLink item={item} pathname={pathname} className={linkClass} />
              </li>
            ))}
          </ul>
          <ul className="nav-pages contents md:col-start-3 md:row-start-1 md:flex md:items-center md:justify-evenly md:gap-x-(--nav-gap)">
            {right.map((item) => (
              <li key={item.href}>
                <NavLink item={item} pathname={pathname} className={linkClass} />
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}

function NavLink({
  item,
  pathname,
  className,
}: {
  item: (typeof nav)[number];
  pathname: string;
  className: string;
}) {
  return (
    <Link
      href={item.href}
      aria-current={isActive(pathname, item.href) ? "page" : undefined}
      className={className}
    >
      {item.label}
    </Link>
  );
}

/** Exact match for the home page, prefix match for everything else. */
function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
