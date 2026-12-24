// Spinner — a minimal, token-styled loading indicator. Presentational; the
// animation respects prefers-reduced-motion via ui.css.
export type SpinnerProps = {
  /** Diameter in px. */
  size?: number;
  className?: string;
  /** Accessible label; defaults to "Loading". */
  label?: string;
};

export function Spinner({ size = 16, className, label = "Loading" }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={`ui-spin${className ? ` ${className}` : ""}`}
      style={{ width: size, height: size }}
    />
  );
}
