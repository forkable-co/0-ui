// Select — a styled dropdown built on Base UI's headless Select primitive.
// Base UI owns the mechanics (open state, anchored positioning, keyboard nav,
// typeahead, focus and ARIA listbox/option roles); @forkable-co/ui owns the look, drawn
// entirely from @forkable-co/tokens. Replaces the native <select>, whose option popup
// can't be styled.
import type { ReactNode } from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import { ChevronIcon, CheckIcon } from "./icons";

export type SelectOption = {
  value: string;
  label: ReactNode;
  /** CSS color for a leading status/priority dot. */
  dot?: string;
  disabled?: boolean;
};

export type SelectProps = {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  className?: string;
  placeholder?: string;
  ariaLabel?: string;
  /** "default" boxed control; "ghost" borderless (inline); "inverse" for dark bars. */
  variant?: "default" | "ghost" | "inverse";
  disabled?: boolean;
};

export function Select({
  value,
  onChange,
  options,
  className,
  placeholder,
  ariaLabel,
  variant = "default",
  disabled,
}: SelectProps) {
  const selected = options.find((o) => o.value === value) ?? null;

  return (
    <BaseSelect.Root
      value={value}
      onValueChange={(v) => {
        if (v != null) onChange(v);
      }}
    >
      <BaseSelect.Trigger
        className={`ui-select ui-select--${variant}${className ? ` ${className}` : ""}`}
        disabled={disabled}
        aria-label={ariaLabel}
      >
        <span className="ui-select-val">
          {selected?.dot && <span className="ui-dot" style={{ background: selected.dot }} />}
          <span className={`ui-select-text${selected ? "" : " is-placeholder"}`}>
            {selected ? selected.label : placeholder ?? ""}
          </span>
        </span>
        <BaseSelect.Icon className="ui-select-chev">
          <ChevronIcon />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner
          className="ui-select-positioner"
          sideOffset={6}
          align="start"
          alignItemWithTrigger={false}
        >
          <BaseSelect.Popup className="ui-select-menu">
            {options.map((o) => (
              <BaseSelect.Item
                key={o.value}
                value={o.value}
                disabled={o.disabled}
                className="ui-select-opt"
              >
                {o.dot !== undefined && (
                  <span className="ui-dot" style={{ background: o.dot }} />
                )}
                <BaseSelect.ItemText className="ui-select-opt-text">
                  {o.label}
                </BaseSelect.ItemText>
                <BaseSelect.ItemIndicator className="ui-select-check">
                  <CheckIcon />
                </BaseSelect.ItemIndicator>
              </BaseSelect.Item>
            ))}
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
