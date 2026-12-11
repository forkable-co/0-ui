#!/usr/bin/env node
// Guards the @0/tokens contract: light and dark :root blocks must stay in
// lock-step. Fails (exit 1) if a token is declared twice in a block, or if the
// dark block overrides a token that the light block never defines.
//
// No dependencies — plain Node. Run: `node scripts/check-tokens.mjs`.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const file = join(root, "packages/tokens/tokens.css");
const css = readFileSync(file, "utf8");

/** Return the `{ … }` body that starts at the first `:root {` at or after `from`. */
function rootBody(source, from = 0) {
  const at = source.indexOf(":root", from);
  if (at === -1) return null;
  const open = source.indexOf("{", at);
  if (open === -1) return null;
  let depth = 0;
  for (let i = open; i < source.length; i++) {
    if (source[i] === "{") depth++;
    else if (source[i] === "}") {
      depth--;
      if (depth === 0) return { body: source.slice(open + 1, i), end: i };
    }
  }
  return null;
}

/** Collect declared custom-property names (in order) from a block body. */
function tokensOf(body) {
  const names = [];
  const re = /(^|;|\{|\s)(--[a-z0-9-]+)\s*:/gi;
  let m;
  while ((m = re.exec(body))) names.push(m[2]);
  return names;
}

const errors = [];

const light = rootBody(css);
if (!light) {
  console.error("✗ no light :root block found");
  process.exit(1);
}

const darkMedia = css.search(/prefers-color-scheme\s*:\s*dark/);
const dark = darkMedia === -1 ? null : rootBody(css, darkMedia);
if (!dark) {
  console.error("✗ no dark :root block found");
  process.exit(1);
}

const lightNames = tokensOf(light.body);
const darkNames = tokensOf(dark.body);

function dupes(names, label) {
  const seen = new Set();
  for (const n of names) {
    if (seen.has(n)) errors.push(`duplicate ${n} in ${label} :root`);
    seen.add(n);
  }
}
dupes(lightNames, "light");
dupes(darkNames, "dark");

const lightSet = new Set(lightNames);
for (const n of darkNames) {
  if (!lightSet.has(n)) errors.push(`${n} is overridden in dark but never defined in light`);
}

if (errors.length) {
  console.error("✗ @0/tokens contract check failed:");
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}

const darkSet = new Set(darkNames);
const lightOnly = lightNames.filter((n) => !darkSet.has(n));
console.log(
  `✓ @0/tokens OK — ${lightSet.size} tokens; ${darkSet.size} re-themed in dark, ` +
    `${lightOnly.length} theme-independent (${lightOnly.join(", ")}).`,
);
