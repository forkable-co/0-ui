// Button — the suite's action control. Presentational (no Base UI needed): a
// native <button> styled from @forkable-co/tokens, with variants, sizes, and a
// built-in loading state that shows a spinner and disables interaction.
import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { Spinner } from "./spinner";

export type ButtonVariant = "primary" | "ghost" | "danger" | "link";
export type ButtonSize = "sm" | "md";

export type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows a spinner and blocks clicks while true. */
  loading?: boolean;
  /** Leading icon (decorative). */
  icon?: ReactNode;
  children?: ReactNode;
  /** Forwarded to the underlying <button> (e.g. to anchor a popup). */
  ref?: Ref<HTMLButtonElement>;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
    className?: string;
  };

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  children,
  className,
  disabled,
  type = "button",
  ref,
  ...rest
}: ButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      className={`ui-btn ui-btn--${variant} ui-btn--${size}${className ? ` ${className}` : ""}`}
      disabled={disabled || loading}
      data-loading={loading ? "" : undefined}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <Spinner className="ui-btn-spin" size={size === "sm" ? 13 : 15} />}
      {!loading && icon && <span className="ui-btn-ic">{icon}</span>}
      {children != null && <span className="ui-btn-label">{children}</span>}
    </button>
  );
}
