// IconButton — a square, icon-only button for toolbars and dense app chrome.
// Presentational: a native <button> styled from @forkable-co/tokens, with a
// toggle (`pressed`) state and a built-in loading spinner. `label` is required
// and becomes the accessible name (there is no visible text) and the tooltip.
import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { Spinner } from "./spinner";

export type IconButtonSize = "sm" | "md" | "lg";

export type IconButtonProps = {
  /** The icon to render (required — this button has no visible text). */
  icon: ReactNode;
  /** Accessible name; also shown as the native tooltip. Required. */
  label: string;
  /** Toggle/active state: sets `aria-pressed` and an "armed" visual. Omit for a plain action button. */
  pressed?: boolean;
  /** Shows a spinner and blocks clicks while true. */
  loading?: boolean;
  size?: IconButtonSize;
  className?: string;
  /** Forwarded to the underlying <button> (e.g. to anchor a popup). */
  ref?: Ref<HTMLButtonElement>;
} & Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "className" | "aria-label" | "aria-pressed"
>;

export function IconButton({
  icon,
  label,
  pressed,
  loading = false,
  size = "md",
  className,
  disabled,
  type = "button",
  title,
  ref,
  ...rest
}: IconButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      className={`ui-iconbtn ui-iconbtn--${size}${className ? ` ${className}` : ""}`}
      aria-label={label}
      title={title ?? label}
      aria-pressed={pressed === undefined ? undefined : pressed}
      data-pressed={pressed ? "" : undefined}
      disabled={disabled || loading}
      data-loading={loading ? "" : undefined}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <Spinner className="ui-btn-spin" size={size === "sm" ? 13 : 15} />
      ) : (
        <span className="ui-iconbtn-ic">{icon}</span>
      )}
    </button>
  );
}
