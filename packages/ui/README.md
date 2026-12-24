# @forkable-co/ui

The 0 suite's React component library. Headless [Base UI](https://base-ui.com)
primitives own the mechanics (anchored positioning, focus, keyboard navigation,
ARIA); `@forkable-co/ui` owns the look, drawn entirely from the
[`@forkable-co/tokens`](../tokens) contract. No CSS-in-JS, no bundled theme — restyle an
app by overriding the token variables, not by forking components.

## Install

`@forkable-co/ui` is published to GitHub Packages under the `@forkable-co` scope,
built to `dist` (ESM + type declarations). Point the scope at the registry (see
the repo root `.npmrc`) and depend on the versioned package.

```jsonc
// package.json
"dependencies": {
  "@forkable-co/tokens": "^0.3.0",
  "@forkable-co/ui": "^0.2.0"
}
```

`react`, `react-dom` (>=19) and `@forkable-co/tokens` are peer dependencies; Base UI comes
with the package.

## Use

```tsx
import "@forkable-co/tokens/tokens.css"; // first: defines the variables @forkable-co/ui reads
import "@forkable-co/ui/ui.css";         // then: the component styles

import { Select, DatePicker } from "@forkable-co/ui";

<Select
  value={status}
  onChange={setStatus}
  options={[
    { value: "todo", label: "To do", dot: "var(--status-neutral)" },
    { value: "doing", label: "In progress", dot: "var(--status-active)" },
    { value: "done", label: "Done", dot: "var(--status-done)" },
  ]}
  ariaLabel="Status"
/>

<DatePicker value={due} onChange={setDue} ariaLabel="Due date" />
```

## Components

| Component | Base UI primitive | Notes |
|---|---|---|
| `Select` | `Select` | Boxed / `ghost` / `inverse` variants; optional colored status `dot` per option; typeahead + keyboard nav from Base UI. |
| `DatePicker` | `Popover` + an `@forkable-co/ui` calendar | Base UI has no calendar primitive, so the grid is ours. **i18n-neutral**: pass `locale` (month/weekday formatting, first day of week) and `labels` (translated control text); both default to the browser locale / English. |

Both are app-agnostic: no dependency on any app's icon set or i18n runtime.

## Theming

Every colour, radius and shadow is a `@forkable-co/tokens` variable. An app's skin (its
`:root` overrides of the brand group) flows through automatically — `@forkable-co/ui`
renders in any app's skin with no component changes.
Light and dark follow `@forkable-co/tokens`.
