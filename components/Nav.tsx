"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

/**
 * Masthead over the hero media, fixed so it stays reachable as the page moves.
 *
 * While the header sits over a hero or banner it uses the linen lockup and
 * cream links on a lightened ink gradient. Once the page moves past that media
 * (any `[data-nav-overlay]` element), the shade crossfades to Wisteria and the
 * lockup and links switch to ink.
 *
 * A centred logo sits above the fold on every page, with the five page links
 * in Cormorant Garamond italic lowercase. Phones put the links in one centred
 * row underneath the logo; from md up the nav spans the full page width, the
 * links spread across the outer columns and sit level with the wordmark inside
 * the lockup (not the crest or tagline), with the logo still dead centre.
 *
 * The header is out of flow over the photo. `--header-h` in globals.css
 * mirrors its height so inner-page banners and anchor jumps clear it, and
 * `.hero-shade` on short banners keeps the cream mark and links legible.
 */
export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const split = Math.floor(nav.length / 2);
  const left = nav.slice(0, split);
  const right = nav.slice(split);

  useEffect(() => {
    const overlay = document.querySelector("[data-nav-overlay]");
    if (!overlay) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const header = document.querySelector<HTMLElement>(".site-header");
      const limit = header?.getBoundingClientRect().height ?? 0;
      setScrolled(overlay.getBoundingClientRect().bottom <= limit);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  const linkClass =
    "link-hover nav-link font-nav text-nav inline-flex min-h-11 items-center whitespace-nowrap font-medium italic lowercase";

  return (
    <header className="site-header" data-scrolled={scrolled ? "true" : undefined}>
      <nav
        aria-label="Main"
        className="flex w-full flex-wrap items-center justify-center gap-x-(--nav-gap) gap-y-(--header-row-gap) px-(--spacing-gutter) py-(--header-pad) md:grid md:grid-cols-[1fr_auto_1fr] md:gap-y-0"
      >
        <Link
          href="/"
          aria-label={site.name}
          aria-current={isActive(pathname, "/") ? "page" : undefined}
          className="flex basis-full justify-center transition-opacity hover:opacity-80 md:col-start-2 md:row-start-1"
        >
          {/*
            Both alt lockups (crest, wordmark, tagline) derived in public/brand
            from her supplied PNG, never the original. They share one grid cell
            and crossfade so the switch does not reload the logo.
          */}
          <span className="grid">
            <Image
              src="/brand/alt-linen.png"
              alt={site.name}
              width={900}
              height={361}
              preload
              quality={85}
              sizes="(min-width: 48rem) 360px, 170px"
              className="brand-logo brand-logo--light col-start-1 row-start-1 h-(--logo-h) w-auto"
            />
            <Image
              src="/brand/alt-ink.png"
              alt={site.name}
              width={900}
              height={361}
              loading="eager"
              quality={85}
              sizes="(min-width: 48rem) 360px, 170px"
              className="brand-logo brand-logo--dark col-start-1 row-start-1 h-(--logo-h) w-auto"
            />
          </span>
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
