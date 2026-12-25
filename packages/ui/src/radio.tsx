// RadioGroup — a styled single-choice group built on Base UI's headless
// RadioGroup + Radio primitives (roving focus, arrow-key nav, form
// participation, ARIA radiogroup/radio roles). @forkable-co/ui owns the look.
// Takes an `options` array for the same ergonomics as `Select`.
import type { ReactNode } from "react";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { Radio as BaseRadio } from "@base-ui/react/radio";

export type RadioOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};

export type RadioGroupProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options: RadioOption[];
  name?: string;
  disabled?: boolean;
  required?: boolean;
  /** "vertical" (default) stacks the options; "horizontal" lays them in a row. */
  orientation?: "vertical" | "horizontal";
  ariaLabel?: string;
  className?: string;
};

export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  options,
  name,
  disabled,
  required,
  orientation = "vertical",
  ariaLabel,
  className,
}: RadioGroupProps) {
  return (
    <BaseRadioGroup
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(String(next))}
      name={name}
      disabled={disabled}
      required={required}
      aria-label={ariaLabel}
      className={`ui-radiogroup ui-radiogroup--${orientation}${className ? ` ${className}` : ""}`}
    >
      {options.map((o) => (
        <label
          key={o.value}
          className={`ui-radio${o.disabled || disabled ? " is-disabled" : ""}`}
        >
          <BaseRadio.Root value={o.value} disabled={o.disabled} className="ui-radio-btn">
            <BaseRadio.Indicator className="ui-radio-ind" />
          </BaseRadio.Root>
          <span className="ui-radio-label">{o.label}</span>
        </label>
      ))}
    </BaseRadioGroup>
  );
}
