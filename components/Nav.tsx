"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { footerCopy, nav, navCta, navLabels, site } from "@/content/site";

/**
 * Masthead and slide-in menu.
 *
 * The masthead is the full brand lockup in the left corner and one Menu control
 * in the right, both in cream over the photo. Navigation lives in the panel the
 * control opens (on hover or click): a quarter of the viewport wide on desktop,
 * full width on phones, so three quarters of the photo stay visible.
 *
 * The panel is a modal dialog: the page behind is inert, focus moves into the
 * panel, Escape or a click on the photo closes it, and focus returns to Menu.
 * The page is never scroll-locked: scrolling closes the menu and scrolls the
 * page, so a visitor is never trapped in it.
 */
const menuLinks = nav.filter((item) => item.href !== navCta.href);

export function Nav() {
  const pathname = usePathname();

  // The menu is open for the page it was opened on. Navigating (a link, the
  // back button) changes `pathname`, so it closes itself without an effect
  // calling setState.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number | null>(null);
  const cancelHoverClose = () => {
    if (hoverTimer.current !== null) {
      window.clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };
  const close = () => {
    cancelHoverClose();
    setOpenOn(null);
  };
  const showMenu = () => {
    cancelHoverClose();
    setOpenOn(pathname);
  };
  // A short delay lets the pointer cross from Menu into the panel as it
  // slides over the control; leaving the panel closes the menu.
  const hideMenuSoon = () => {
    cancelHoverClose();
    hoverTimer.current = window.setTimeout(() => {
      hoverTimer.current = null;
      refocus.current = false;
      setOpenOn(null);
    }, 300);
  };
  // Set by the close button, the backdrop and Escape: focus goes back to the
  // Menu control. Following a menu link leaves it unset, so focus stays on the
  // new page.
  const refocus = useRef(false);
  const dismiss = () => {
    refocus.current = true;
    close();
  };

  useEffect(() => () => cancelHoverClose(), []);

  // While open: make the page behind inert so Tab cannot reach it, focus the
  // panel, and close on the first scroll so the page is never trapped.
  useEffect(() => {
    if (!open) {
      if (refocus.current) openButton.current?.focus();
      refocus.current = false;
      return;
    }
    const behind = [
      document.querySelector("body > header"),
      document.getElementById("main"),
      // `body >` matters: testimonials use <footer> inside <main> too.
      document.querySelector("body > footer"),
    ].filter((el): el is HTMLElement => el !== null);

    behind.forEach((el) => (el.inert = true));
    // Focus the panel itself, not the close button: the button is the first
    // Tab stop, and a programmatic focus ring around a bare X looks like an
    // accidental box on open.
    panel.current?.focus();

    // The menu closes on scroll instead of locking the page: scrolling is the
    // visitor's cue to leave it. Nothing is focused on the way out, because
    // refocusing the Menu control would scroll the page back to the top.
    const onScroll = () => {
      refocus.current = false;
      close();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      behind.forEach((el) => (el.inert = false));
    };
  }, [open]);

  // Escape closes.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && dismiss();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Hover menu: once open, keep it open while the pointer is inside the
  // panel's area and close it when the pointer moves out. The header becomes
  // inert while open, so tracking pointermove against the panel's final
  // footprint is more reliable than mouseleave on the inert Menu control.
  useEffect(() => {
    if (!open) return;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const el = panel.current;
      if (!el) return;
      const left = window.innerWidth - el.offsetWidth;
      const inside =
        e.clientX >= left &&
        e.clientX <= window.innerWidth &&
        e.clientY >= 0 &&
        e.clientY <= window.innerHeight;
      if (inside) cancelHoverClose();
      else hideMenuSoon();
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [open]);

  return (
    <>
      {/*
        Out of flow, over the first section, which is a photo on every page.
        Both the lockup and the Menu label are cream so they read on it; the
        photo brief reserves a calm, dark top band for them.
      */}
      <header className="absolute inset-x-0 top-0 z-30">
        <nav
          aria-label="Main"
          className="on-dark mx-auto flex max-w-(--container-wide) items-start justify-between gap-6 px-(--spacing-gutter) pb-(--header-pad) pt-(--header-top)"
        >
          <Link
            href="/"
            aria-label={site.name}
            className="block shrink-0 transition-opacity hover:opacity-80"
          >
            {/*
              The full lockup, recoloured from the mauve original to cream (a
              palette colour) because mauve on this dark photo is about 1.7:1.
              Raster, not next/image's SVG path: the supplied artwork is PNG and
              at this size it is served once at 2x and cached.
            */}
            <Image
              src="/brand/lockup-cream.png"
              alt={site.name}
              width={1024}
              height={837}
              preload
              sizes="(min-width: 1024px) 200px, 160px"
              className="h-(--logo-h) w-auto"
            />
          </Link>

          <button
            ref={openButton}
            type="button"
            onClick={showMenu}
            onMouseEnter={showMenu}
            aria-label={navLabels.open}
            aria-expanded={open}
            aria-controls="site-menu"
            className="-mr-2.5 mt-(--menu-offset) flex h-11 shrink-0 items-center gap-3 px-2.5 text-cream"
          >
            <span className="font-myroge text-display-2xs leading-none tracking-heading uppercase">
              {navLabels.menu}
            </span>
            <span aria-hidden className="flex flex-col gap-1.5">
              <span className="icon-line block h-px w-7 bg-cream" />
              <span className="icon-line block h-px w-7 bg-cream" />
            </span>
          </button>
        </nav>
      </header>

      {/* Click-away on the exposed photo. Transparent: the photo stays clean. */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={dismiss}
        className={`fixed inset-0 z-40 cursor-default ${
          open ? "" : "pointer-events-none"
        }`}
      />

      <div
        ref={panel}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label={navLabels.menu}
        // Focus target for opening, kept out of the tab order.
        tabIndex={-1}
        // Kept mounted so the slide runs both ways; hidden from AT when closed.
        inert={!open}
        onMouseEnter={cancelHoverClose}
        onMouseLeave={hideMenuSoon}
        className={`fixed inset-y-0 right-0 z-50 flex w-full flex-col border-l border-mauve/20 bg-linen outline-none transition-transform duration-500 ease-out lg:w-1/4 ${
          open ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        <div className="flex shrink-0 justify-end px-(--spacing-gutter) pt-3 md:pt-4 lg:pt-5">
          <button
            ref={closeButton}
            type="button"
            onClick={dismiss}
            aria-label={navLabels.close}
            className="-mr-2.5 flex size-11 flex-col items-center justify-center"
          >
            <span className="icon-line block h-px w-6 translate-y-px rotate-45 bg-ink" />
            <span className="icon-line block h-px w-6 -rotate-45 bg-ink" />
          </button>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-9 overflow-y-auto px-6 py-8 text-center">
          <span aria-hidden="true" className="brand-sprig w-36 text-mauve" />
          <ul className="flex flex-col items-center gap-4">
            {menuLinks.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={`link-hover inline-block px-5 py-1.5 font-myroge text-display-2xs font-semibold tracking-heading uppercase transition-colors duration-300 hover:bg-evergreen hover:text-linen focus-visible:bg-evergreen focus-visible:text-linen ${
                      active ? "text-evergreen-tx" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-col items-center gap-6">
            <Link href={navCta.href} onClick={close} className="eyebrow btn">
              {navCta.label}
            </Link>
            {site.social.instagram && (
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="eyebrow link-underline text-evergreen"
              >
                {footerCopy.instagramLink}
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

/** Exact match for the home page, prefix match for everything else. */
function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}
