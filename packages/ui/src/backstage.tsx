// Backstage — the shared "File menu" / start screen every suite app shows: a branded
// left rail (product wordmark + optional Back-to-editor link + section nav, on the
// app's accent) and a content pane on the right. Plus the content building blocks the
// panes are made of — a greeting, a "New" card grid, section heads, and a recents list
// — so word0, grid0, pdf0 and file0 share the same layout and look, not just the frame.
//
// Presentational only: the app supplies its `sections`, the `active` one, an
// `onSelect`, an optional `greeting`, and the pane content as `children` (composed from
// the exports below). The rail accent is the app's brand colour, so each backstage is
// recognisably its own while reading as one product.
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
  /** Optional large greeting shown at the top of the pane (e.g. "Good afternoon"). */
  greeting?: ReactNode;
  /** Optional app-specific controls pinned to the bottom of the rail, below the nav
   *  (e.g. word0's Save / Download / Export actions). */
  railFooter?: ReactNode;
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
  greeting,
  railFooter,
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
        {railFooter && <div className="ui-backstage-railfooter">{railFooter}</div>}
      </nav>
      <main className="ui-backstage-main">
        {greeting != null && <h1 className="ui-backstage-greeting">{greeting}</h1>}
        {children}
      </main>
    </div>
  );
}

/** A section heading inside a pane, with an optional trailing action (e.g. a link). */
export function BackstageSectionHead({
  title,
  action,
}: {
  title: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="ui-backstage-sectionhead">
      <h2>{title}</h2>
      {action}
    </div>
  );
}

/** The responsive grid for "New" cards. */
export function BackstageCards({ children }: { children: ReactNode }) {
  return <div className="ui-backstage-cards">{children}</div>;
}

export type BackstageCardProps = {
  /** The card's label (e.g. "Blank document"). */
  label: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  /** Optional thumbnail content; a ruled-page glyph is drawn by default. */
  thumb?: ReactNode;
};

/** One "New" card — a page-thumbnail tile with a label (e.g. a template). */
export function BackstageCard({ label, onClick, disabled, thumb }: BackstageCardProps) {
  return (
    <button type="button" className="ui-backstage-card" onClick={onClick} disabled={disabled}>
      <span className="ui-backstage-card-thumb" aria-hidden="true">
        {thumb}
      </span>
      <span className="ui-backstage-card-label">{label}</span>
    </button>
  );
}

/** The recents list wrapper. */
export function BackstageDocs({ children }: { children: ReactNode }) {
  return <ul className="ui-backstage-docs">{children}</ul>;
}

export type BackstageDocProps = {
  /** The document/workbook title. */
  title: ReactNode;
  /** Optional trailing metadata (e.g. "2802 words · v1"). */
  meta?: ReactNode;
  /** Highlighted as the currently-open item. */
  active?: boolean;
  onClick?: () => void;
};

/** One recents row. */
export function BackstageDoc({ title, meta, active, onClick }: BackstageDocProps) {
  return (
    <li className={`ui-backstage-doc${active ? " is-active" : ""}`} onClick={onClick}>
      <span className="ui-backstage-doc-title">{title}</span>
      {meta != null && <span className="ui-backstage-doc-meta">{meta}</span>}
    </li>
  );
}
