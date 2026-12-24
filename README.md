# 0-ui

Shared frontend substrate for the **0 suite** — the UI counterpart to
[`0-libs`](https://github.com/forkable-co/0-libs). It solves the frontend once
so a very small team doesn't re-solve dropdowns, theming, and accessibility in
every app, while each app keeps its own identity.

Same bargain as `0-libs`: **shared substrate, not policy.** The packages
guarantee the mechanics and the token vocabulary; each app supplies its brand.

## Packages

| Package | Status | What |
|---|---|---|
| [`@forkable-co/tokens`](./packages/tokens) | **v0.3** | The design-token contract — themeable CSS custom properties, light + dark. Framework-agnostic. |
| [`@forkable-co/ui`](./packages/ui) | **v0.2** | React component kit — Button, Field/TextField/Textarea, Dialog, Chip, Spinner, Select, DatePicker, AppSwitcher, SuiteHeader — on headless [Base UI](https://base-ui.com) primitives, styled from the tokens. Built to `dist` (ESM + types), per-app skinned. |
| [`@forkable-co/i18n`](./packages/i18n) | **v0.1** | TypeScript i18n runtime — reads the [`0-i18n`](https://github.com/forkable-co/0-i18n) TSV catalogs (locale→base→English, CLDR plurals, placeholders). Framework-agnostic; catalog data embedded at build time. Mirrors `zero-i18n` in `0-libs`. |

Design rationale and the full plan: `0-contrib/docs/0-ui-design.md`.

## Consuming it

Both packages are published to **GitHub Packages** under the `@forkable-co`
scope. Point the scope at the registry once (per consumer repo + CI), with a
token that has `read:packages`:

```ini
# .npmrc
@forkable-co:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

- **Build-step apps (React/pnpm):** depend on the versioned packages.

  ```jsonc
  // package.json
  "dependencies": {
    "@forkable-co/tokens": "^0.3.0",
    "@forkable-co/ui": "^0.2.0"
  }
  ```

  ```ts
  // entry: tokens first (defines the variables), then the component styles
  import "@forkable-co/tokens/tokens.css";
  import "@forkable-co/ui/ui.css";
  import { Button, Dialog, Field, TextField } from "@forkable-co/ui";
  ```

  A per-app brand layer (its `:root` overrides of the BRAND token group) is
  loaded *between* the two CSS imports and flows through every component.

- **No-build apps (vanilla, server-served):** the gateway and other static
  shells can't import the React package, so they carry the compiled
  `@forkable-co/tokens/tokens.css` + `@forkable-co/ui/ui.css` as served assets,
  recording the version they came from; re-sync on a bump.

Releases are tag-driven: bump the package `version`(s) and push a `vX.Y.Z` tag
— the `release` workflow builds and publishes both packages (a bump is its own
PR, the same governance as the `0-libs` crates).

## Develop

```sh
node scripts/check-tokens.mjs   # light/dark token parity (also runs in CI)
```

No dependencies to install for the tokens package — it is plain CSS.

## License

[MPL-2.0](./LICENSE).
