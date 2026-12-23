import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * Standard vertical section. Handles the page rhythm
 * so individual pages never set their own padding.
 */
const surfaces = {
  linen: "bg-linen",
  sandstone: "bg-sandstone/35",
  wisteria: "bg-wisteria/25",
  sage: "bg-sage/30",
} as const;

export function Section({
  children,
  width = "wide",
  id,
  compact = false,
  surface = "linen",
  className = "",
}: {
  children: ReactNode;
  /** Half-height padding, for an intro of a sentence or two. */
  compact?: boolean;
  width?: "wide" | "content";
  id?: string;
  /** Soft brand tint behind the section. Most sections stay on Linen. */
  surface?: keyof typeof surfaces;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`${surfaces[surface]} ${compact ? "py-(--spacing-section-sm)" : "py-(--spacing-section)"} ${className}`}
    >
      <div
        className={`mx-auto px-(--spacing-gutter) ${
          width === "content" ? "max-w-(--container-content)" : "max-w-(--container-wide)"
        }`}
      >
        {children}
      </div>
    </section>
  );
}

/**
 * Centred eyebrow / heading / body stack. The most repeated
 * text pattern in the design.
 */
export function SectionIntro({
  eyebrow,
  title,
  body,
  as = "h2",
  lead = false,
  sprig = true,
}: {
  eyebrow?: string;
  title?: string;
  body?: string | readonly string[];
  /**
   * Heading level for `title`. Defaults to h2 because most pages already have
   * an h1 in their Hero. Pages without a Hero must pass "h1" so the page is
   * not left without one.
   */
  as?: "h1" | "h2";
  /** Set the body copy at the larger lead size. */
  lead?: boolean;
  /** Show the floral sprig above the heading. */
  sprig?: boolean;
}) {
  const Heading = as;

  return (
    <Reveal className="mx-auto max-w-(--container-content) text-center">
      {sprig && <span aria-hidden="true" className="brand-sprig mx-auto mb-6 w-28 text-mauve" />}
      {eyebrow && <p className="eyebrow text-evergreen">{eyebrow}</p>}
      {title && (
        <Heading className={`mt-7 ${as === "h1" ? "text-display-sm" : "text-display-xs"}`}>{title}</Heading>
      )}
      {typeof body === "string" ? (
        body && <p className={`mt-9 ${lead ? "text-lead" : ""}`}>{body}</p>
      ) : (
        body && (
          <div className={`mt-9 space-y-5 ${lead ? "text-lead" : ""}`}>
            {body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        )
      )}
    </Reveal>
  );
}
