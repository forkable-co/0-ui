// ColorField — a styled native color picker. Base UI has no color primitive
// (the platform's `<input type="color">` owns the OS picker), so this is a thin
// styled wrapper: a rounded swatch that shows the current colour and opens the
// native picker. Pair with `Field` for a label. Replaces bare
// `<input type="color">`.
import type { InputHTMLAttributes } from "react";

export type ColorFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "className" | "type"
> & {
  className?: string;
};

export function ColorField({ className, ...rest }: ColorFieldProps) {
  return (
    <span className={`ui-color${className ? ` ${className}` : ""}`}>
      <input type="color" className="ui-color-input" {...rest} />
    </span>
  );
}
