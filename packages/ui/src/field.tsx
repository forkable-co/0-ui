// Field / TextField / Textarea — labelled text inputs built on native elements
// (accessible by default), styled from @forkable-co/tokens. `Field` wraps any
// control with a label, optional hint, and an error message that also sets the
// invalid styling via aria-invalid on the control.
import type {
  InputHTMLAttributes,
  TextareaHTMLAttributes,
  ReactNode,
} from "react";
import { useId } from "react";

export type FieldProps = {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  /** Renders the control; receives the id/aria wiring to spread. */
  children: (props: {
    id: string;
    "aria-invalid"?: boolean;
    "aria-describedby"?: string;
  }) => ReactNode;
  className?: string;
};

export function Field({ label, hint, error, children, className }: FieldProps) {
  const id = useId();
  const descId = `${id}-desc`;
  const invalid = error != null && error !== false;
  return (
    <div className={`ui-field${invalid ? " is-invalid" : ""}${className ? ` ${className}` : ""}`}>
      <label className="ui-field-label" htmlFor={id}>
        {label}
      </label>
      {children({
        id,
        "aria-invalid": invalid || undefined,
        "aria-describedby": hint != null || invalid ? descId : undefined,
      })}
      {invalid ? (
        <div className="ui-field-msg ui-field-msg--err" id={descId}>
          {error}
        </div>
      ) : hint != null ? (
        <div className="ui-field-msg" id={descId}>
          {hint}
        </div>
      ) : null}
    </div>
  );
}

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "className"> & {
  className?: string;
};

export function TextField({ className, type = "text", ...rest }: TextFieldProps) {
  return (
    <input type={type} className={`ui-input${className ? ` ${className}` : ""}`} {...rest} />
  );
}

export type TextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className"> & {
  className?: string;
};

export function Textarea({ className, rows = 4, ...rest }: TextareaProps) {
  return (
    <textarea rows={rows} className={`ui-input ui-textarea${className ? ` ${className}` : ""}`} {...rest} />
  );
}
