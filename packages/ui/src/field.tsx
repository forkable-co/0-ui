// Field / TextField / Textarea — labelled text inputs built on native elements
// (accessible by default), styled from @forkable-co/tokens. `Field` wraps any
// control with a label, optional hint, and an error message that also sets the
// invalid styling via aria-invalid on the control.
import type {
  InputHTMLAttributes,
  TextareaHTMLAttributes,
  ReactNode,
  Ref,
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
  /** Forwarded to the underlying <input> (e.g. to focus or select it). */
  ref?: Ref<HTMLInputElement>;
};

export function TextField({ className, type = "text", ref, ...rest }: TextFieldProps) {
  return (
    <input ref={ref} type={type} className={`ui-input${className ? ` ${className}` : ""}`} {...rest} />
  );
}

export type TextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className"> & {
  className?: string;
  /** Forwarded to the underlying <textarea> (e.g. to focus or select it). */
  ref?: Ref<HTMLTextAreaElement>;
};

export function Textarea({ className, rows = 4, ref, ...rest }: TextareaProps) {
  return (
    <textarea ref={ref} rows={rows} className={`ui-input ui-textarea${className ? ` ${className}` : ""}`} {...rest} />
  );
}
