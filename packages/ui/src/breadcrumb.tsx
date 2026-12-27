// Breadcrumb — a hierarchical trail (e.g. a folder path). The last item is the
// current location and is rendered as non-interactive text; earlier items are
// buttons (with `onClick`) or links (with `href`). Presentational + accessible:
// wrapped in a labelled <nav>, current marked with aria-current="page".
import type { ReactNode } from "react";

export type BreadcrumbItem = {
  label: ReactNode;
  /** Makes this crumb a button. Ignored on the last (current) item. */
  onClick?: () => void;
  /** Makes this crumb a link. Ignored on the last (current) item. */
  href?: string;
};

export type BreadcrumbProps = {
  items: BreadcrumbItem[];
  /** Accessible name for the nav landmark. Defaults to "Breadcrumb". */
  ariaLabel?: string;
  /** Separator between crumbs. Defaults to a slash. */
  separator?: ReactNode;
  className?: string;
};

export function Breadcrumb({
  items,
  ariaLabel = "Breadcrumb",
  separator = "/",
  className,
}: BreadcrumbProps) {
  const last = items.length - 1;
  return (
    <nav aria-label={ariaLabel} className={`ui-crumbs${className ? ` ${className}` : ""}`}>
      <ol className="ui-crumbs__list">
        {items.map((c, i) => {
          const current = i === last;
          return (
            <li className="ui-crumbs__item" key={i}>
              {i > 0 && (
                <span className="ui-crumbs__sep" aria-hidden="true">
                  {separator}
                </span>
              )}
              {current ? (
                <span className="ui-crumbs__crumb ui-crumbs__crumb--current" aria-current="page">
                  {c.label}
                </span>
              ) : c.href ? (
                <a className="ui-crumbs__crumb" href={c.href}>
                  {c.label}
                </a>
              ) : (
                <button type="button" className="ui-crumbs__crumb" onClick={c.onClick}>
                  {c.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
