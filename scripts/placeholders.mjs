/**
 * Generates placeholder JPEGs for every slot in scripts/slots.mjs, so the
 * layout is viewable before real photography exists.
 *
 * Run:  pnpm placeholders          (fills only missing files)
 *       pnpm placeholders --force  (regenerates everything)
 *
 * Safe to re-run after real photos land: existing files are skipped.
 */

import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import sharp from "sharp";
import {
  slots,
  gallerySlots,
  ratioLabel,
  exists,
  PUBLIC_DIR,
  PLACEHOLDER_MANIFEST,
} from "./slots.mjs";

const FORCE = process.argv.includes("--force");
const OUT = PUBLIC_DIR;

/**
 * Gradient pairs drawn from the brand palette, so stand-ins read as part of the
 * design rather than as obvious holes.
 *
 * No "REPLACE ME" text is drawn on them any more. That label existed before
 * there was a manifest; `pnpm check` now reports every placeholder by path from
 * .placeholders.json, so the tracking does not depend on defacing the image,
 * and the site is live enough that visible labels are a liability.
 */
const TONES = [
  ["#f7f3eb", "#e9e2d5"], // linen -> deeper warm neutral
  ["#e9e2d5", "#c3b7bf"], // warm neutral -> wisteria
  ["#f7f3eb", "#c3b7bf"], // linen -> wisteria
  ["#efe9dc", "#9ca48b"], // warm neutral -> sage
];

// Every slot: the fixed site images plus every gallery image.
const targets = [...slots, ...gallerySlots];

let written = 0;
let skipped = 0;
const generated = [];

for (const [i, slot] of targets.entries()) {
  const file = `${OUT}${slot.path}`;

  if (!FORCE && (await exists(file))) {
    skipped++;
    continue;
  }

  const [from, to] = TONES[i % TONES.length];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${slot.w}" height="${slot.h}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${from}"/><stop offset="100%" stop-color="${to}"/>
    </linearGradient></defs>
    <rect width="${slot.w}" height="${slot.h}" fill="url(#g)"/>
  </svg>`;

  await mkdir(dirname(file), { recursive: true });
  await sharp(Buffer.from(svg)).jpeg({ quality: 80 }).toFile(file);
  console.log(`  write  ${slot.path}  ${slot.w}×${slot.h}`);
  generated.push(slot.path);
  written++;
}

// Record which paths are placeholders so `pnpm check` can flag them.
// Only paths written by this run are added: a skipped file may be a real
// photo, and must not be re-marked as a placeholder. The manifest is committed,
// so a fresh clone knows which images are still stand-ins.
let known = [];
try {
  known = JSON.parse(await readFile(PLACEHOLDER_MANIFEST, "utf8"));
} catch {
  // First run: nothing recorded yet.
}
await writeFile(
  PLACEHOLDER_MANIFEST,
  JSON.stringify([...new Set([...known, ...generated])].sort(), null, 2) + "\n",
);

console.log(`\n${written} written, ${skipped} already present (${targets.length} slots total).`);
