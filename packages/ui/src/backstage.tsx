// Backstage — the shared "File menu" landing every suite app shows when no document
// is open: a branded left rail (product wordmark + an optional Back-to-editor link +
// section nav) and a content pane on the right. It gives word0, grid0, pdf0 and file0
// the same start-screen shape, so the suite reads as one product.
//
// Presentational only: the app supplies its `sections`, the `active` one, an
// `onSelect`, and the pane content as `children`. The rail accent is the app's brand
// colour (`accent`), so each app's backstage is recognisably its own.
import type { ReactNode } from "react";

export type BackstageSection = {
  /** Stable key, e.g. "home" | "new" | "open". */
  key: string;
  /** Display label, e.g. "Open". */
  label: string;
  /** Optional leading glyph. */
  icon?: ReactNode;
};

export type BackstageProps = {
  /** The product wordmark text, e.g. "word0". */
  product: string;
  /** Brand accent (any CSS colour) for the rail; defaults to the theme accent. */
  accent?: string;
  /** The nav sections down the rail. */
  sections: BackstageSection[];
  /** The key of the active section. */
  active?: string;
  /** Called when a section is chosen. */
  onSelect?: (key: string) => void;
  /** When given, a "← Back" control (e.g. back to the open document) sits atop the rail. */
  onBack?: () => void;
  /** Label for the back control (default "Back"). */
  backLabel?: string;
  /** The content pane for the active section. */
  children: ReactNode;
  className?: string;
};

export function Backstage({
  product,
  accent,
  sections,
  active,
  onSelect,
  onBack,
  backLabel = "Back",
  children,
  className,
}: BackstageProps) {
  const style = accent
    ? ({ ["--backstage-accent" as string]: accent } as React.CSSProperties)
    : undefined;
  return (
    <div className={`ui-backstage${className ? ` ${className}` : ""}`} style={style}>
      <nav className="ui-backstage-rail" aria-label={`${product} menu`}>
        <div className="ui-backstage-wordmark">
          {product}
          <span className="ui-backstage-dot">.</span>
        </div>
        {onBack && (
          <button type="button" className="ui-backstage-back" onClick={onBack}>
            <span aria-hidden="true">←</span> {backLabel}
          </button>
        )}
        <div className="ui-backstage-nav">
          {sections.map((s) => (
            <button
              key={s.key}
              type="button"
              className="ui-backstage-navitem"
              data-active={s.key === active ? "" : undefined}
              aria-current={s.key === active ? "page" : undefined}
              onClick={() => onSelect?.(s.key)}
            >
              {s.icon && (
                <span className="ui-backstage-navicon" aria-hidden="true">
                  {s.icon}
                </span>
              )}
              {s.label}
            </button>
          ))}
        </div>
      </nav>
      <main className="ui-backstage-main">{children}</main>
    </div>
  );
}
