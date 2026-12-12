/**
 * @0/i18n — the TypeScript i18n runtime for the 0 suite.
 *
 * The catalog **data** lives in the {@link https://github.com/forkable-co/0-i18n | 0-i18n} repo;
 * this package is the **code** that reads it (ADR 0002 there). An app embeds the catalogs at build
 * time from `ZERO_I18N_DIR` (see README) and constructs an {@link I18n}.
 *
 * Behaviour mirrors the Rust runtime `zero-i18n` in 0-libs; the 0-i18n `conformance/` suite asserts
 * the two agree. Lookup order for `pt-br`: `pt-br` app → `pt-br` common → `pt` app → `pt` common →
 * the English key. A missing translation never throws — it shows English.
 */

/** One embedded locale: its code, its shared `common.tsv`, and this app's `<app>.tsv`. */
export type EmbeddedLocale = readonly [locale: string, commonTsv: string, appTsv: string];

type Catalog = Map<string, string>; // key = `${context}\u0000${source}`
type Args = Record<string, string | number>;

const CANONICAL_ORDER = ["zero", "one", "two", "few", "many", "other"];

function key(context: string, source: string): string {
  return `${context}\u0000${source}`;
}

/** Runtime for one active locale, with its fallback chain resolved. */
export class I18n {
  private readonly chain: string[];
  private readonly app = new Map<string, Catalog>();
  private readonly common = new Map<string, Catalog>();

  constructor(embedded: readonly EmbeddedLocale[], requested: string) {
    this.chain = fallbackChain(requested);
    for (const [locale, commonTsv, appTsv] of embedded) {
      this.common.set(locale, parse(commonTsv));
      this.app.set(locale, parse(appTsv));
    }
  }

  /** Translation for a plain string, filling optional `{name}` placeholders. */
  t(source: string, args?: Args): string {
    return fill(this.lookup("", source) ?? source, args);
  }

  /** Translation for a context-qualified string (a label, `@msg` or `@id` row). */
  tc(context: string, source: string, args?: Args): string {
    return fill(this.lookup(context, source) ?? source, args);
  }

  /** Select a plural form for `count` and fill `{n}` (plus any extra `args`). */
  tn(source: string, count: number, args?: Args): string {
    const formsStr = this.lookup("@plural", source) ?? source;
    const forms = formsStr.split("|");
    const locale = this.resolvingLocale("@plural", source);
    const chosen = selectPlural(locale, count, forms) ?? source;
    return fill(chosen, { n: count, ...args });
  }

  private lookup(context: string, source: string): string | undefined {
    const k = key(context, source);
    for (const loc of this.chain) {
      const hit = this.app.get(loc)?.get(k) ?? this.common.get(loc)?.get(k);
      if (hit !== undefined) return hit;
    }
    return undefined;
  }

  /** First locale in the chain that holds the row, else `"en"` (English fallback). */
  private resolvingLocale(context: string, source: string): string {
    const k = key(context, source);
    for (const loc of this.chain) {
      if (this.app.get(loc)?.has(k) || this.common.get(loc)?.has(k)) return loc;
    }
    return "en";
  }
}

/** `pt-br` → `["pt-br", "pt"]`; `fr` → `["fr"]`; script variants (`sr-latn`) do not fall back. */
export function fallbackChain(locale: string): string[] {
  const chain = [locale];
  const dash = locale.lastIndexOf("-");
  if (dash > 0) {
    const last = locale.slice(dash + 1);
    const isRegion =
      (last.length === 2 && /^[a-zA-Z]+$/.test(last)) ||
      (last.length === 3 && /^[0-9]+$/.test(last));
    if (isRegion) chain.push(locale.slice(0, dash));
  }
  return chain;
}

/** Parse a TSV catalog into `key(context, source) → translation`, applying `\n \t \\` escapes. */
function parse(tsv: string): Catalog {
  const cat: Catalog = new Map();
  for (let line of tsv.split("\n")) {
    if (line.startsWith("﻿")) line = line.slice(1);
    line = line.replace(/\r$/, "");
    if (line.trim() === "" || line.trimStart().startsWith("#")) continue;
    const first = line.indexOf("\t");
    if (first < 0) continue;
    const second = line.indexOf("\t", first + 1);
    if (second < 0) continue;
    const context = line.slice(0, first);
    const source = line.slice(first + 1, second);
    const translation = line.slice(second + 1);
    if (translation === "") continue;
    cat.set(key(unescape(context), unescape(source)), unescape(translation));
  }
  return cat;
}

function unescape(s: string): string {
  if (!s.includes("\\")) return s;
  let out = "";
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "\\" && i + 1 < s.length) {
      const next = s[++i];
      out += next === "n" ? "\n" : next === "t" ? "\t" : next === "\\" ? "\\" : "\\" + next;
    } else {
      out += s[i];
    }
  }
  return out;
}

/** Replace each `{name}` with its value from `args`; an unknown placeholder is left as-is. */
export function fill(template: string, args?: Args): string {
  if (!args || !template.includes("{")) return template;
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (whole, name: string) =>
    name in args ? String(args[name]) : whole,
  );
}

const INTEGER_CATEGORIES = new Map<string, string[]>();

/**
 * The CLDR cardinal categories a locale reaches for **whole numbers 0–1000**, in canonical order
 * — exactly the set a `|`-separated catalog row lists (see `0-i18n/docs/catalog-format.md`).
 *
 * Derived by sampling `Intl.PluralRules`, so it is CLDR-driven, not a hand table. Sampling only
 * integers 0–1000 is deliberate: e.g. modern French also defines `many` (for values like 10⁶), but
 * no integer ≤ 1000 reaches it, so French stays `[one, other]` as the format specifies.
 */
function integerCategories(locale: string, pr: Intl.PluralRules): string[] {
  const cached = INTEGER_CATEGORIES.get(locale);
  if (cached) return cached;
  const seen = new Set<string>();
  for (let n = 0; n <= 1000; n++) seen.add(pr.select(n));
  const cats = CANONICAL_ORDER.filter((c) => seen.has(c));
  INTEGER_CATEGORIES.set(locale, cats);
  return cats;
}

/**
 * Pick the plural form for `count` using CLDR rules via `Intl.PluralRules`. The form list is
 * indexed by the locale's integer categories (see {@link integerCategories}) — the same model the
 * Rust runtime uses. A selected category outside that set (e.g. French `many`) collapses to
 * `other`. Returns `undefined` if the list does not line up, so the caller falls back to English.
 */
export function selectPlural(locale: string, count: number, forms: string[]): string | undefined {
  let pr: Intl.PluralRules;
  try {
    pr = new Intl.PluralRules(locale, { type: "cardinal" });
  } catch {
    return forms[forms.length - 1];
  }
  const cats = integerCategories(locale, pr);
  if (forms.length !== cats.length) return forms[forms.length - 1];
  const cat = pr.select(count);
  let idx = cats.indexOf(cat);
  if (idx < 0) idx = cats.indexOf("other");
  if (idx < 0) idx = cats.length - 1;
  return forms[idx];
}
