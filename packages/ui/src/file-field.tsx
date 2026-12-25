// FileField — a styled file picker. Base UI has no file primitive (the
// platform's `<input type="file">` owns the OS dialog), so this wraps a
// visually-hidden native input in a button-styled label and shows the chosen
// file name. Replaces bare `<input type="file">`.
import { useState } from "react";
import type { ChangeEvent, InputHTMLAttributes, ReactNode } from "react";

export type FileFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "className" | "type"
> & {
  className?: string;
  /** Button label. */
  children?: ReactNode;
  /** Text shown when nothing is selected. */
  placeholder?: string;
  /** Convenience callback with the selected files. */
  onFiles?: (files: FileList | null) => void;
};

export function FileField({
  className,
  children = "Choose file…",
  placeholder = "No file chosen",
  onFiles,
  onChange,
  disabled,
  multiple,
  ...rest
}: FileFieldProps) {
  const [names, setNames] = useState<string[]>([]);

  const handle = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    setNames(files ? Array.from(files).map((f) => f.name) : []);
    onFiles?.(files);
    onChange?.(e);
  };

  const label =
    names.length === 0
      ? placeholder
      : names.length === 1
        ? names[0]
        : `${names.length} files`;

  return (
    <label className={`ui-file${disabled ? " is-disabled" : ""}${className ? ` ${className}` : ""}`}>
      <input
        type="file"
        className="ui-file-input"
        onChange={handle}
        disabled={disabled}
        multiple={multiple}
        {...rest}
      />
      <span className="ui-file-btn">{children}</span>
      <span className="ui-file-name" title={names.join(", ")}>
        {label}
      </span>
    </label>
  );
}
