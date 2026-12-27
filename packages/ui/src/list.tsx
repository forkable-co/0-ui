// List + ListRow — a vertical list of items (files, people, records). Each row
// lays out a leading visual, a primary label, optional secondary meta, and
// trailing actions on one line. The label becomes a button (with `onActivate`),
// a link (with `href`), or plain text — so a row is keyboard-accessible without
// the app wiring roles by hand. For fully custom middle content, pass `children`.
import type {
  AnchorHTMLAttributes,
  HTMLAttributes,
  ReactNode,
  Ref,
} from "react";

export type ListProps = {
  children: ReactNode;
  className?: string;
  ref?: Ref<HTMLDivElement>;
} & Omit<HTMLAttributes<HTMLDivElement>, "className" | "children">;

export function List({ children, className, ref, ...rest }: ListProps) {
  return (
    <div
      ref={ref}
      role="list"
      className={`ui-list${className ? ` ${className}` : ""}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export type ListRowProps = {
  /** Leading visual, usually an icon. */
  leading?: ReactNode;
  /** Primary label. A button when `onActivate` is set, a link when `href` is
   *  set, otherwise plain text. Ignored when `children` is provided. */
  title?: ReactNode;
  /** Activates the row's label as a button. */
  onActivate?: () => void;
  /** Renders the row's label as a link to this href. */
  href?: string;
  /** Extra attributes for the title link (e.g. `download`, `target`). */
  linkProps?: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;
  /** Secondary text shown after the title. */
  meta?: ReactNode;
  /** Trailing controls (e.g. IconButtons). */
  actions?: ReactNode;
  /** Custom middle content, replacing title/meta. */
  children?: ReactNode;
  className?: string;
  ref?: Ref<HTMLDivElement>;
};

export function ListRow({
  leading,
  title,
  onActivate,
  href,
  linkProps,
  meta,
  actions,
  children,
  className,
  ref,
}: ListRowProps) {
  const interactive = !children && (onActivate != null || href != null);
  return (
    <div
      ref={ref}
      role="listitem"
      className={`ui-list-row${interactive ? " ui-list-row--interactive" : ""}${
        className ? ` ${className}` : ""
      }`}
    >
      {leading != null && <span className="ui-list-row__lead">{leading}</span>}
      <div className="ui-list-row__main">
        {children ?? (
          <>
            {href != null ? (
              <a className="ui-list-row__title" href={href} {...linkProps}>
                {title}
              </a>
            ) : onActivate != null ? (
              <button
                type="button"
                className="ui-list-row__title"
                onClick={onActivate}
              >
                {title}
              </button>
            ) : (
              <span className="ui-list-row__title">{title}</span>
            )}
            {meta != null && <span className="ui-list-row__meta">{meta}</span>}
          </>
        )}
      </div>
      {actions != null && <span className="ui-list-row__actions">{actions}</span>}
    </div>
  );
}
