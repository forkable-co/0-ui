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
| [`@0/tokens`](./packages/tokens) | **v0.3** | The design-token contract — themeable CSS custom properties, light + dark. Framework-agnostic. |
| [`@0/ui`](./packages/ui) | **v0.1** | React components (Select, DatePicker) on headless [Base UI](https://base-ui.com) primitives, styled with the tokens. Consumed as source, per-app skinned. |
| [`@0/i18n`](./packages/i18n) | **v0.1** | TypeScript i18n runtime — reads the [`0-i18n`](https://github.com/forkable-co/0-i18n) TSV catalogs (locale→base→English, CLDR plurals, placeholders). Framework-agnostic; catalog data embedded at build time. Mirrors `zero-i18n` in `0-libs`. |

Design rationale and the full plan: `0-contrib/docs/0-ui-design.md`.

## Consuming it

`@0/tokens` is just CSS, so apps take it two ways:

- **Build-step apps (React/pnpm):** add it as a git dependency
  pinned to a `0-ui` rev — the same governance as `0-libs` crates (a bump is
  its own PR), so no package registry is required:

  ```jsonc
  // package.json
  "dependencies": {
    "@0/tokens": "github:forkable-co/0-ui#<rev>&path:packages/tokens"
  }
  ```

- **No-build apps (vanilla, server-served):** vendor
  `packages/tokens/tokens.css` into the app and record the `0-ui` rev it came
  from; re-sync on a bump.

> The registry question (git-dep vs GitHub Packages vs public npm) is still
> open per the design doc; git-dep-by-rev is the default because it mirrors
> `0-libs` and needs no registry.

## Develop

```sh
node scripts/check-tokens.mjs   # light/dark token parity (also runs in CI)
```

No dependencies to install for the tokens package — it is plain CSS.

## License

[MPL-2.0](./LICENSE).
