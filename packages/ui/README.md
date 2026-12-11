# @0/ui

The 0 suite's React component library. Headless [Base UI](https://base-ui.com)
primitives own the mechanics (anchored positioning, focus, keyboard navigation,
ARIA); `@0/ui` owns the look, drawn entirely from the
[`@0/tokens`](../tokens) contract. No CSS-in-JS, no bundled theme — restyle an
app by overriding the token variables, not by forking components.

## Install

`@0/ui` ships as TypeScript source, consumed by each app's own bundler (the same
git-dependency-by-rev model as the rest of the 0 suite — no registry).

```jsonc
// package.json
"dependencies": {
  "@0/tokens": "github:forkable-co/0-ui#<rev>&path:packages/tokens",
  "@0/ui": "github:forkable-co/0-ui#<rev>&path:packages/ui"
}
```

`react`, `react-dom` (>=19) and `@0/tokens` are peer dependencies; Base UI comes
with the package.

## Use

```tsx
import "@0/tokens/tokens.css"; // first: defines the variables @0/ui reads
import "@0/ui/ui.css";         // then: the component styles

import { Select, DatePicker } from "@0/ui";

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
| `DatePicker` | `Popover` + an `@0/ui` calendar | Base UI has no calendar primitive, so the grid is ours. **i18n-neutral**: pass `locale` (month/weekday formatting, first day of week) and `labels` (translated control text); both default to the browser locale / English. |

Both are app-agnostic: no dependency on any app's icon set or i18n runtime.

## Theming

Every colour, radius and shadow is a `@0/tokens` variable. An app's skin (its
`:root` overrides of the brand group) flows through automatically — `@0/ui`
renders in plan0 green, type0 teal or data0 blue with no component changes.
Light and dark follow `@0/tokens`.
