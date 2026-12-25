// Checkbox — a styled check built on Base UI's headless Checkbox primitive.
// Base UI owns the mechanics (checked/indeterminate state, keyboard, form
// participation and the ARIA checkbox role); @forkable-co/ui owns the look,
// drawn from @forkable-co/tokens. Replaces the hand-rolled
// `<label><input type="checkbox"></label>` each app ships.
import type { ReactNode } from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { CheckIcon } from "./icons";

export type CheckboxProps = {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Visually-mixed state (e.g. a parent of partially-checked children). */
  indeterminate?: boolean;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  value?: string;
  id?: string;
  /** Optional inline label rendered after the box; omit to render the box alone. */
  label?: ReactNode;
  className?: string;
};

function MinusIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
      <path d="M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Checkbox({
  checked,
  defaultChecked,
  onCheckedChange,
  indeterminate,
  disabled,
  required,
  name,
  value,
  id,
  label,
  className,
}: CheckboxProps) {
  const box = (
    <BaseCheckbox.Root
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={(next) => onCheckedChange?.(next)}
      indeterminate={indeterminate}
      disabled={disabled}
      required={required}
      name={name}
      value={value}
      id={id}
      className="ui-check-box"
    >
      <BaseCheckbox.Indicator className="ui-check-ind">
        {indeterminate ? <MinusIcon /> : <CheckIcon />}
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );

  if (label == null) {
    return className ? <span className={className}>{box}</span> : box;
  }
  return (
    <label className={`ui-check${disabled ? " is-disabled" : ""}${className ? ` ${className}` : ""}`}>
      {box}
      <span className="ui-check-label">{label}</span>
    </label>
  );
}
