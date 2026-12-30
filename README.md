<p align="center">
  <img src=".github/banner.svg" alt="0-ui — design kit" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/design%20kit-0ea5e9?style=flat-square&labelColor=0ea5e9" alt="design kit">&nbsp;
  <img src="https://img.shields.io/badge/license-MPL--2.0-2563eb?style=flat-square" alt="MPL-2.0">&nbsp;
  <img src="https://img.shields.io/badge/deploy-self--hosted-16a34a?style=flat-square" alt="self-hosted">&nbsp;
  <img src="https://img.shields.io/badge/stack-React%20·%20TypeScript-475569?style=flat-square" alt="React · TypeScript">&nbsp;
  <a href="https://github.com/forkable-co/suite"><img src="https://img.shields.io/badge/%E2%AC%A2%20forkable%20suite-0ea5e9?style=flat-square&labelColor=0b1020" alt="part of the forkable suite"></a>
</p>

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
| [`@forkable-co/ui`](./packages/ui) | **v0.8** | React component kit — Button/IconButton/ToolbarButton, Field/TextField/Textarea, Checkbox/RadioGroup/Slider/ColorField/FileField, Dialog, Menu/ContextMenu, Select, DatePicker, Tabs, Chip, Spinner, Swatch, Card, List/ListRow, Breadcrumb, AppSwitcher, SuiteHeader — plus a Lucide icon set at `@forkable-co/ui/icons` with a canonical **action registry** (`ActionIcon name="delete"`) so a shared operation draws the same glyph suite-wide — on headless [Base UI](https://base-ui.com) primitives, styled from the tokens. Built to `dist` (ESM + types), per-app skinned. |
| [`@forkable-co/i18n`](./packages/i18n) | **v0.1** | TypeScript i18n runtime — reads the [`0-i18n`](https://github.com/forkable-co/0-i18n) TSV catalogs (locale→base→English, CLDR plurals, placeholders). Framework-agnostic; catalog data embedded at build time. Mirrors `zero-i18n` in `0-libs`. |

Design rationale and the full plan: `0-contrib/docs/0-ui-design.md`.

## Consuming it

Both packages are published **public to npmjs.org** under the `@forkable-co`
scope. Installs are anonymous — no `.npmrc` and no token, so the suite's public
apps stay clone-and-build. (GitHub Packages npm was ruled out: it needs a PAT to
install even public packages, which breaks that.)

- **Build-step apps (React/pnpm):** just depend on the versioned packages.

  ```jsonc
  // package.json
  "dependencies": {
    "@forkable-co/tokens": "^0.3.1",
    "@forkable-co/ui": "^0.8.0"
  }
  ```

  ```ts
  // entry: tokens first (defines the variables), then the component styles
  import "@forkable-co/tokens/tokens.css";
  import "@forkable-co/ui/ui.css";
  import { Button, Dialog, Field, TextField, List, ListRow, Breadcrumb, Card } from "@forkable-co/ui";
  // icons are the suite's single vocabulary — drawn from the kit, never inline SVG.
  // Address SHARED operations by name so they stay identical across every app:
  import { ActionIcon } from "@forkable-co/ui/icons";
  // <ActionIcon name="delete" /> · <ActionIcon name="share" /> · name is a typed union
  // Raw glyphs remain available for genuinely app-specific, non-shared icons:
  import { Folder, Trash2 } from "@forkable-co/ui/icons";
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

## Part of the forkable suite

`0-ui` is one piece of the **[forkable suite](https://github.com/forkable-co/suite)** — a self-hostable alternative to Microsoft&nbsp;365 / Google&nbsp;Workspace, built for NGOs and the social sector. One sign-in (Keycloak), one content plane (file0), your server.

[suite](https://github.com/forkable-co/suite) · [gateway](https://github.com/forkable-co/gateway) · [id0](https://github.com/forkable-co/id0) · [file0](https://github.com/forkable-co/file0) · [word0](https://github.com/forkable-co/word0) · [grid0](https://github.com/forkable-co/grid0) · [pdf0](https://github.com/forkable-co/pdf0) · [plan0](https://github.com/forkable-co/plan0) · [type0](https://github.com/forkable-co/type0)
