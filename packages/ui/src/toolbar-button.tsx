// ToolbarButton — the ribbon/toolbar workhorse. An icon with a label, laid out
// compact (inline) or big (icon stacked over the label), with optional toggle
// (`pressed`), a loading spinner, and a dropdown caret (`hasMenu`) for menu and
// split buttons. Presentational: a native <button> styled from @forkable-co/tokens.
//
// A text-only toolbar toggle (e.g. "Aa", ".*") is valid: omit `icon` and pass the
// text as children.
import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { Spinner } from "./spinner";

export type ToolbarButtonProps = {
  /** Leading (compact) or top (big) icon. Optional — a text-only toggle is valid. */
  icon?: ReactNode;
  /** Visible label text; also the accessible name when shown. */
  children?: ReactNode;
  /** Accessible name to use when the label is hidden/absent. Falls back to string children. */
  label?: string;
  /** Big layout: icon stacked over the label. */
  big?: boolean;
  /** Hide the label visually (icon-only compact) while keeping it as the accessible name. */
  hideLabel?: boolean;
  /** Toggle/active state: `aria-pressed` + armed visual. Omit for a plain action button. */
  pressed?: boolean;
  /** Renders a dropdown caret and sets `aria-haspopup="menu"` (for menu/split buttons). */
  hasMenu?: boolean;
  /** Reflects an open menu: `aria-expanded` + `data-open`. Only meaningful with `hasMenu`. */
  menuOpen?: boolean;
  /** Shows a spinner and blocks clicks while true. */
  loading?: boolean;
  size?: "sm" | "md";
  className?: string;
  /** Forwarded to the underlying <button> (e.g. to anchor a popup). */
  ref?: Ref<HTMLButtonElement>;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "aria-pressed">;

export function ToolbarButton({
  icon,
  children,
  label,
  big = false,
  hideLabel = false,
  pressed,
  hasMenu = false,
  menuOpen,
  loading = false,
  size = "md",
  className,
  disabled,
  type = "button",
  title,
  ref,
  ...rest
}: ToolbarButtonProps) {
  const accessibleName = label ?? (typeof children === "string" ? children : undefined);
  const showLabel = !hideLabel && children != null;
  return (
    <button
      ref={ref}
      type={type}
      className={`ui-tbtn ui-tbtn--${size}${big ? " ui-tbtn--big" : ""}${
        hasMenu ? " ui-tbtn--menu" : ""
      }${className ? ` ${className}` : ""}`}
      aria-label={!showLabel ? accessibleName : undefined}
      title={title ?? (!showLabel ? accessibleName : undefined)}
      aria-pressed={pressed === undefined ? undefined : pressed}
      data-pressed={pressed ? "" : undefined}
      aria-haspopup={hasMenu ? "menu" : undefined}
      aria-expanded={hasMenu ? !!menuOpen : undefined}
      data-open={hasMenu && menuOpen ? "" : undefined}
      disabled={disabled || loading}
      data-loading={loading ? "" : undefined}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <Spinner className="ui-btn-spin" size={13} />
      ) : (
        icon != null && <span className="ui-tbtn-ic">{icon}</span>
      )}
      {showLabel && <span className="ui-tbtn-label">{children}</span>}
      {hasMenu && (
        <span className="ui-tbtn-caret" aria-hidden="true">
          ▾
        </span>
      )}
    </button>
  );
}
