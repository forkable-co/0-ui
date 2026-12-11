# @0/tokens

The 0 suite's design-token contract — one CSS file of custom properties with
light defaults and automatic dark via `prefers-color-scheme`. It is the shared
**substrate**: every 0 app styles against the same token names, so a component
built once looks right everywhere, and each app keeps its own identity by
overriding a small **brand** group.

Framework-agnostic — it is plain CSS variables, so it works in a React app
(plan0), a server-rendered page, or a vanilla HTML/JS UI (care0, type0, data0)
with no build step.

## Use it

```css
/* Import once, high in your cascade. */
@import "@0/tokens/tokens.css";
```

or, in a no-build app, link the file directly:

```html
<link rel="stylesheet" href="/vendor/0-tokens/tokens.css" />
```

Then style against the names:

```css
.card {
  background: var(--surface);
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: var(--r);
  box-shadow: var(--shadow-sm);
}
.btn-primary { background: var(--accent); color: var(--on-accent); }
```

## Reskin it

Override the **brand** group in your app's own `:root`, loaded *after*
`tokens.css`. Everything else (surfaces, text, status, elevation, radius) is
inherited. See [`example-skin.css`](./example-skin.css) for a complete warm
skin.

```css
:root {
  --accent: #b9742a;
  --accent-hover: #a4641f;
  --accent-weak: #f6ecdd;
  --accent-ink: #8a5214;
  --on-accent: #ffffff;
  --ring: rgba(185, 116, 42, 0.28);
  --font-sans: "Your Brand Sans", system-ui, sans-serif;
}
```

Apps self-host their fonts; the tokens only name the family.

## The contract

### Brand — override per app
| Token | Meaning |
|---|---|
| `--accent` | primary brand colour / fills |
| `--accent-hover` | hovered / pressed accent |
| `--accent-weak` | tinted accent background (pills, highlights) |
| `--accent-ink` | accent-coloured text on a plain surface |
| `--on-accent` | text & icons **on** an `--accent` fill |
| `--ring` | focus ring (derive from `--accent`) |
| `--font-sans`, `--font-mono` | type families |

### Substrate — usually leave as-is
| Group | Tokens |
|---|---|
| Surfaces | `--bg`, `--surface`, `--surface-2`, `--surface-3` |
| Text | `--ink`, `--muted`, `--faint` |
| Lines | `--line`, `--line-strong` |
| Feedback | `--danger`, `--danger-weak`, `--warn`, `--success`, `--success-weak` |
| Status | `--status-neutral` (not started), `--status-active` (in progress), `--status-done` (complete) |
| Priority | `--prio-low`, `--prio-medium`, `--prio-high`, `--prio-urgent` |
| Elevation | `--shadow-xs`, `--shadow-sm`, `--shadow-md`, `--shadow-lg` |
| Radius | `--r-sm`, `--r`, `--r-lg` |

Status and priority are **meaning-fixed**: they encode state, not brand, and
read the same across skins. Re-tune only with care.

## Dark mode

Dark applies two ways, so apps with and without a theme switcher both work:

| State | Result |
|---|---|
| (default) | light; dark when the OS prefers dark |
| `<html data-theme="dark">` | dark, regardless of OS |
| `<html data-theme="light">` | light, regardless of OS |

Set `data-theme` on the root element (or any ancestor) to drive a manual
toggle; leave it unset to follow the OS. Status/priority colours are lifted for
dot legibility on dark surfaces, and `--on-accent` flips to a dark ink (white on
the light-green dark-mode accent would fail contrast).

## Notes

- Light and dark token sets are kept in lock-step by `scripts/check-tokens.mjs`
  (run in CI) — dark may only override tokens that exist in light, and the two
  dark blocks (OS-preference and `data-theme="dark"`) must stay identical.
- Design rationale: `0-contrib/docs/0-ui-design.md`.
