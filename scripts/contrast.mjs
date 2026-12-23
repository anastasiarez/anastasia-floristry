/**
 * WCAG 2.1 AA contrast audit of the palette as it is actually used.
 *
 * Run: pnpm contrast
 *
 * The reference design this site's look came from failed AA on 7 of 9 text
 * combinations. This script exists so that never silently comes back. If you
 * add a new text/background pairing, add it to CHECKS.
 *
 * Exits non-zero on any failure, so it can gate CI.
 */

import { readFile } from "node:fs/promises";

const hex = (h) => { const n = h.replace('#',''); return [0,2,4].map(i => parseInt(n.slice(i,i+2),16)); };
const lin = (c) => { c /= 255; return c <= 0.03928 ? c/12.92 : Math.pow((c+0.055)/1.055, 2.4); };
const lum = (h) => { const [r,g,b] = hex(h).map(lin); return 0.2126*r + 0.7152*g + 0.0722*b; };
const ratio = (a,b) => { const [x,y] = [lum(a),lum(b)].sort((p,q)=>q-p); return (x+0.05)/(y+0.05); };

/**
 * Palette, parsed out of the real source rather than copied.
 *
 * This script is the gate that proves the palette clears AA. When it kept its
 * own copy of the hex values, editing a colour in globals.css and forgetting
 * to update here left the audit reporting PASS for a palette the site no
 * longer used: a guard that silently validates the wrong values.
 */
const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

const C = Object.fromEntries(
  [...css.matchAll(/--color-([a-z-]+):\s*(#[0-9a-fA-F]{6})/g)].map(([, name, hex]) => [
    name.replace(/-([a-z])/g, (_, c) => c.toUpperCase()),
    hex.toLowerCase(),
  ]),
);

const required = ["ink", "linen", "cream", "sandstone", "mauve", "wisteria", "evergreen", "sage", "mauveTx", "evergreenTx"];
const missing = required.filter((k) => !C[k]);
if (missing.length) {
  console.error(`Could not parse these tokens from app/globals.css: ${missing.join(", ")}`);
  process.exit(1);
}
C.white = "#ffffff";

/** `a` composited over `b` at `alpha`, as the .scrim overlay does. */
const mix = (a, b, alpha) =>
  '#' + hex(a).map((v, i) => Math.round(alpha * v + (1 - alpha) * hex(b)[i]).toString(16).padStart(2, '0')).join('');

// [description, fg, bg, largeText]
// large = rendered at >=24px, which AA allows at 3:1 instead of 4.5:1.
//
// Backgrounds in use: linen on most pages and sections, soft Sandstone and
// Wisteria section tints, tinted numbered cards, the calculator's cream card,
// evergreen minimum panel and blush result panel, the Evergreen footer, and
// the holding page's Wisteria wash.
const CHECKS = [
  ['body copy on linen',            C.ink,         C.linen,     false],
  ['eyebrow label on linen',        C.evergreen,   C.linen,     false],
  ['small accent on linen',         C.mauveTx,     C.linen,     false],
  ['form error on linen',           C.mauveTx,     C.linen,     false],
  ['link hover on linen',           C.mauveTx,     C.linen,     false],
  ['display heading on linen',      C.ink,         C.linen,     true],
  ['script accent on linen',        C.mauve,       C.linen,     true],
  ['button label on linen',         C.evergreenTx, C.linen,     false],
  // Worst case for the masthead: its own gradient is lightened, and the hero
  // film (.scrim-hero) or inner banner (.hero-shade) supplies the rest.
  // Home hero: 34% header over 54% scrim. Inner banner: 30% lower header stop
  // over the 52% shade at the bottom of the header. Both over a pure white photo.
  ['nav link on home hero over white photo', C.cream, mix(C.ink, C.white, 1 - (1 - 0.34) * (1 - 0.54)), false],
  ['nav link on inner banner over white photo', C.cream, mix(C.ink, C.white, 1 - (1 - 0.30) * (1 - 0.52)), false],
  ['scrolled nav link on wisteria over dark photo', C.ink, mix(C.wisteria, C.ink, 0.72), false],
  ['scrolled nav link on wisteria over white photo', C.ink, mix(C.wisteria, C.white, 0.72), false],
  ['body copy on sandstone section', C.ink,       mix(C.sandstone, C.linen, 0.35), false],
  ['eyebrow on sandstone section',  C.evergreen,   mix(C.sandstone, C.linen, 0.35), false],
  ['quote script on sandstone section', C.mauve,   mix(C.sandstone, C.linen, 0.35), true],
  ['body copy on wisteria section', C.ink,         mix(C.wisteria, C.linen, 0.25), false],
  ['eyebrow on wisteria section',   C.evergreen,   mix(C.wisteria, C.linen, 0.25), false],
  ['card copy on sandstone tint',   C.ink,         mix(C.sandstone, C.linen, 0.40), false],
  ['card number on sandstone tint', C.mauveTx,     mix(C.sandstone, C.linen, 0.40), false],
  ['card copy on wisteria tint',    C.ink,         mix(C.wisteria, C.linen, 0.35), false],
  ['card number on wisteria tint',  C.mauveTx,     mix(C.wisteria, C.linen, 0.35), false],
  ['card copy on sage tint',        C.ink,         mix(C.sage, C.linen, 0.30), false],
  ['card number on sage tint',      C.mauveTx,     mix(C.sage, C.linen, 0.30), false],
  ['card copy on evergreen tint',   C.ink,         mix(C.evergreen, C.linen, 0.10), false],
  ['card number on evergreen tint', C.mauveTx,     mix(C.evergreen, C.linen, 0.10), false],
  ['form copy on cream card',       C.ink,         mix(C.cream, C.linen, 0.60), false],
  ['form label on cream card',      C.evergreenTx, mix(C.cream, C.linen, 0.60), false],
  ['calculator label on linen',     C.evergreenTx, C.linen,     false],
  ['calculator detail on cream card', C.evergreenTx, mix(C.cream, C.linen, 0.60), false],
  ['calculator detail on evergreen panel', C.evergreenTx, mix(C.evergreen, C.linen, 0.05), false],
  ['calculator total on blush panel', C.mauveTx,    mix(C.wisteria, C.linen, 0.15), false],
  ['calculator button text on evergreen', C.linen,  C.evergreen, false],
  ['button hover text on evergreen', C.linen,      C.evergreen, false],
  ['button hover text on evergreen-tx', C.linen,   C.evergreenTx, false],
  ['footer copy on evergreen',      C.cream,       C.evergreen, false],
  ['holding page copy on wisteria wash', C.ink,    mix(C.linen, C.wisteria, 0.35), false],
  // Worst case: the .scrim centre (66% ink) over a pure white photo.
  // On-dark type uses Cream: Linen is now a tinted page surface.
  ['hero title on scrim, white photo', C.cream,    mix(C.ink, C.white, 0.66), true],
  ['hero eyebrow on scrim, white photo', C.cream,  mix(C.ink, C.white, 0.66), false],
  ['home hero title on lower scrim, white photo', C.cream, mix(C.ink, C.white, 0.67), true],
  ['home hero eyebrow on lower scrim, white photo', C.cream, mix(C.ink, C.white, 0.67), false],
  ['hero button hover text on cream', C.ink,       C.cream,     false],
  ['cream on ink (dark sections)',  C.cream,       C.ink,       false],
  ['linen on ink (button hover)',   C.linen,       C.ink,       false],
  ['selection text on mauve',       C.cream,       C.mauve,     false],
];

console.log('WCAG 2.1 AA — normal text 4.5:1, large text (>=24px) 3:1\n');

let fails = 0;
for (const [label, fg, bg, large] of CHECKS) {
  const r = ratio(fg, bg);
  const need = large ? 3.0 : 4.5;
  const ok = r >= need;
  if (!ok) fails++;
  console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${r.toFixed(2).padStart(5)}:1  need ${need.toFixed(1)}  ${label}`);
}

console.log(fails ? `\n${fails} failing combination(s).` : '\nAll combinations pass AA.');
process.exit(fails ? 1 : 0);
