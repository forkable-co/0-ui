# @forkable-co/i18n

The 0 suite's **TypeScript i18n runtime**. The catalog *data* lives in the
[`0-i18n`](https://github.com/forkable-co/0-i18n) repo; this package is the *code* that reads it
(ADR 0002 there). Its behaviour mirrors the Rust runtime `zero-i18n` in `0-libs`, and the
`conformance/` suite in `0-i18n` asserts the two agree.

```ts
import { I18n } from "@forkable-co/i18n";

// `embedded` is produced at build time from $ZERO_I18N_DIR (see below).
const i18n = new I18n(embedded, "fr");

i18n.t("Save");                              // "Enregistrer" — falls back to "Save" if missing
i18n.tc("@msg", "Couldn't open {name}: {e}", // context-qualified + placeholders
        { name: "notes.md", e: "permission denied" });
i18n.tn("{n} page|{n} pages", 3);            // "3 pages" — CLDR plural via Intl.PluralRules + {n}
```

Lookup order for `pt-br`: `pt-br` app → `pt-br` common → `pt` app → `pt` common → the English key.
A missing translation never throws — it shows English.

## Build-time embedding

Apps **do not depend on `0-i18n`** as an npm package. A build step reads a checkout pointed to by
`ZERO_I18N_DIR` and produces the `EmbeddedLocale[]` this runtime takes, as code-split chunks (one
per locale):

```
ZERO_I18N_DIR=../0-i18n pnpm build
```

- **Unset** (default): embed nothing — English-only, still builds.
- **Set**: embed the app's own locales (those with a `locales/<locale>/<app>.tsv`).

The vite plugin that does this reads `locales/<locale>/common.tsv` + `locales/<locale>/<app>.tsv`
and emits `[locale, commonTsv, appTsv]` entries. It is **TODO(vite-plugin)** — scaffolded here as
the documented contract; the runtime itself is complete and tested.

## Notes

- Plurals are CLDR-driven: a catalog's `|`-separated forms are listed in the locale's full CLDR
  category order (`Intl.PluralRules().resolvedOptions().pluralCategories`), so French is
  `[one, many, other]` (3 forms), Russian `[one, few, many, other]` (4), English `[one, other]`
  (2). `zero-i18n` (Rust) matches this via `intl_pluralrules`; the `0-i18n` conformance suite
  asserts the two agree on every case.
- Framework-agnostic: no React dependency. A thin React binding (a `useT` hook / provider) can be a
  later export once a React app consumes it.

MPL-2.0.

## `@forkable-co/i18n/react` — the shared language picker

A standardised, presentational `<LanguagePicker>` so every suite app renders the
same control (and none ships a raw, unstyled `<select>` by accident):

```tsx
import { LanguagePicker } from "@forkable-co/i18n/react";

<LanguagePicker value={locale} onChange={setLocale} locales={locales} label={t("Language")} />
```

It's a native `<select>` on purpose — this keeps i18n independent of the component
kit's version — but injects its own default styling once at runtime, keyed to the
suite design tokens (`--surface-2` / `--line` / `--accent`, with plain fallbacks),
so it adopts each app's theme with no per-app CSS. Presentational only: the app's
`LocaleProvider` owns the active locale and the enabled set and passes them in.
Renders `null` when no non-English locale is available. `react` is an optional peer
dependency — importing the runtime (`@forkable-co/i18n`) alone pulls in no React.
