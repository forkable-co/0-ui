/**
 * `@forkable-co/i18n/react` — the suite's one shared language picker.
 *
 * A standardised, presentational `<LanguagePicker>` every app renders instead of a
 * hand-rolled `<select>`, so the control looks and behaves the same across the
 * suite and no app can ship a raw, unstyled picker by accident. It is a native
 * `<select>` on purpose — this keeps the i18n layer independent of the component
 * kit's version — but ships its own default styling, injected once at runtime and
 * keyed to the suite design tokens (`--surface-2` / `--line` / `--accent`, with
 * plain fallbacks) so it adopts each app's theme without any per-app CSS.
 *
 * Presentational only: it holds no state and does no catalog loading. The app's
 * `LocaleProvider` owns the active locale and the enabled set and passes them in,
 * so this component works the same whether the locale comes from a saved override,
 * the browser, or the suite-wide preference carried on the user's token.
 */
import { useEffect } from "react";

/** One selectable locale: its code and the name to show (its own endonym). */
export type LanguageOption = { locale: string; name: string };

const STYLE_ID = "zi-language-picker-style";
// Keyed to the suite tokens (tokens.css) with standalone fallbacks, so the picker
// matches the app chrome where tokens exist and still looks intentional without them.
const CSS = `
.zi-language-picker{font:inherit;font-size:.8rem;color:inherit;
  background:var(--surface-2,#f4f4f5);border:1px solid var(--line,#d4d4d8);
  border-radius:6px;padding:.25rem .5rem;max-width:12rem;cursor:pointer;}
.zi-language-picker:hover{border-color:var(--accent,#6b7280);}
.zi-language-picker:focus-visible{outline:2px solid var(--accent,#6b7280);outline-offset:1px;}
`;

/** Inject the default stylesheet once (idempotent; no-op without a DOM). */
function usePickerStyles(): void {
  useEffect(() => {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
    const el = document.createElement("style");
    el.id = STYLE_ID;
    el.textContent = CSS;
    document.head.appendChild(el);
  }, []);
}

export type LanguagePickerProps = {
  /** The active locale code (e.g. `"en"`, `"mi"`). */
  value: string;
  /** Called with the chosen locale code. */
  onChange: (locale: string) => void;
  /** The non-English locales this install offers, as `{ locale, name }`. */
  locales: LanguageOption[];
  /** Accessible label; pass the app's translated `t("Language")`. Default `"Language"`. */
  label?: string;
  /** Extra class names, appended after the default `zi-language-picker`. */
  className?: string;
};

/**
 * The shared language picker. Renders `null` when no non-English locale is
 * available (so it simply doesn't appear in an English-only install). English is
 * always offered as the first option — it is the key, not a catalog.
 */
export function LanguagePicker({ value, onChange, locales, label = "Language", className }: LanguagePickerProps) {
  usePickerStyles();
  if (locales.length === 0) return null;
  const cls = className ? `zi-language-picker ${className}` : "zi-language-picker";
  return (
    <select className={cls} value={value} onChange={(e) => onChange(e.target.value)} aria-label={label}>
      <option value="en">English</option>
      {locales.map((l) => (
        <option key={l.locale} value={l.locale}>
          {l.name}
        </option>
      ))}
    </select>
  );
}
