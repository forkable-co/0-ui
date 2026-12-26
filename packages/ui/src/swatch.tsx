// Swatch — a small square control that shows a colour fill or a glyph, for
// colour pickers and symbol/format grids. A toggleable action button whose
// `selected` state draws a selection ring. Pass `color` for a colour cell, or
// `children` for a glyph/character cell (e.g. a symbol, or a "none" marker).
// Presentational: a native <button> styled from @forkable-co/tokens. `label`
// is required and becomes the accessible name and tooltip.
import type { ButtonHTMLAttributes, CSSProperties, ReactNode, Ref } from "react";

export type SwatchProps = {
  /** CSS colour for a colour cell. Omit when using `children` for a glyph. */
  color?: string;
  /** Glyph/character content for a non-colour cell. */
  children?: ReactNode;
  /** Accessible name; also the native tooltip. Required. */
  label: string;
  /** Selected/active state: `aria-pressed` + a selection ring. */
  selected?: boolean;
  size?: "sm" | "md";
  className?: string;
  /** Forwarded to the underlying <button> (e.g. to anchor a popup). */
  ref?: Ref<HTMLButtonElement>;
} & Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "className" | "color" | "aria-label" | "aria-pressed" | "style"
> & { style?: CSSProperties };

export function Swatch({
  color,
  children,
  label,
  selected,
  size = "md",
  className,
  disabled,
  type = "button",
  title,
  style,
  ref,
  ...rest
}: SwatchProps) {
  const isColor = color !== undefined;
  return (
    <button
      ref={ref}
      type={type}
      className={`ui-swatch ui-swatch--${size}${isColor ? " ui-swatch--color" : ""}${
        className ? ` ${className}` : ""
      }`}
      aria-label={label}
      title={title ?? label}
      aria-pressed={selected === undefined ? undefined : selected}
      data-selected={selected ? "" : undefined}
      disabled={disabled}
      style={isColor ? { ...style, background: color } : style}
      {...rest}
    >
      {children}
    </button>
  );
}
