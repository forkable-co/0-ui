#!/usr/bin/env node
// Guards the @forkable-co/tokens contract:
//   - no token is declared twice within a block;
//   - the dark block overrides only tokens the light block defines;
//   - the two dark blocks (OS-preference and data-theme="dark") are identical,
//     so the manual toggle can never drift from the automatic one.
//
// No dependencies — plain Node. Run: `node scripts/check-tokens.mjs`.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const css = readFileSync(join(root, "packages/tokens/tokens.css"), "utf8");

/** Body of the `{ … }` block that follows `needle`, or null. */
function bodyAfter(source, needle) {
  const at = source.indexOf(needle);
  if (at === -1) return null;
  // Opening brace at/after the needle (needles may or may not include it).
  const open = source.indexOf("{", at);
  if (open === -1) return null;
  let depth = 0;
  for (let i = open; i < source.length; i++) {
    if (source[i] === "{") depth++;
    else if (source[i] === "}" && --depth === 0) return source.slice(open + 1, i);
  }
  return null;
}

/** Ordered [name, value] declarations in a block body. */
function declsOf(body) {
  const out = [];
  const re = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi;
  let m;
  while ((m = re.exec(body))) out.push([m[1], m[2].trim().replace(/\s+/g, " ")]);
  return out;
}

const errors = [];

const light = bodyAfter(css, ":root {");
const darkMedia = bodyAfter(css, ':root:not([data-theme="light"])');
const darkAttr = bodyAfter(css, '[data-theme="dark"]');

if (!light) errors.push("no light :root block found");
if (!darkMedia) errors.push("no OS-preference dark block found");
if (!darkAttr) errors.push('no [data-theme="dark"] block found');

if (errors.length) {
  console.error("✗ @forkable-co/tokens contract check failed:");
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}

function dupes(decls, label) {
  const seen = new Set();
  for (const [n] of decls) {
    if (seen.has(n)) errors.push(`duplicate ${n} in ${label}`);
    seen.add(n);
  }
}
const lightDecls = declsOf(light);
const mediaDecls = declsOf(darkMedia);
const attrDecls = declsOf(darkAttr);
dupes(lightDecls, "light :root");
dupes(mediaDecls, "OS-preference dark");
dupes(attrDecls, 'data-theme="dark"');

const lightNames = new Set(lightDecls.map(([n]) => n));
for (const [n] of mediaDecls) {
  if (!lightNames.has(n)) errors.push(`${n} is set in dark but never defined in light`);
}

// The two dark blocks must be identical (same tokens, same values, same order).
const ser = (d) => d.map(([n, v]) => `${n}:${v}`).join("|");
if (ser(mediaDecls) !== ser(attrDecls)) {
  errors.push(
    'the two dark blocks differ — OS-preference and data-theme="dark" must be identical',
  );
}

if (errors.length) {
  console.error("✗ @forkable-co/tokens contract check failed:");
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}

const darkNames = new Set(mediaDecls.map(([n]) => n));
const themeFixed = lightDecls.filter(([n]) => !darkNames.has(n)).map(([n]) => n);
console.log(
  `✓ @forkable-co/tokens OK — ${lightNames.size} tokens; ${darkNames.size} re-themed in dark ` +
    `(both blocks identical), ${themeFixed.length} theme-independent (${themeFixed.join(", ")}).`,
);
