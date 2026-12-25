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

/** A labelled set of options, rendered as an ARIA option group (the styled
 *  equivalent of a native `<optgroup>`). */
export type SelectOptionGroup = {
  label: ReactNode;
  options: SelectOption[];
};

function isGroup(o: SelectOption | SelectOptionGroup): o is SelectOptionGroup {
  return (o as SelectOptionGroup).options !== undefined;
}

export type SelectProps = {
  value: string;
  onChange: (value: string) => void;
  /** Flat options, or groups of options (grouped renders ARIA option groups). */
  options: SelectOption[] | SelectOptionGroup[];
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
  const grouped = options.length > 0 && isGroup(options[0]);
  const flat: SelectOption[] = grouped
    ? (options as SelectOptionGroup[]).flatMap((g) => g.options)
    : (options as SelectOption[]);
  const selected = flat.find((o) => o.value === value) ?? null;

  const renderOption = (o: SelectOption) => (
    <BaseSelect.Item
      key={o.value}
      value={o.value}
      disabled={o.disabled}
      className="ui-select-opt"
    >
      {o.dot !== undefined && <span className="ui-dot" style={{ background: o.dot }} />}
      <BaseSelect.ItemText className="ui-select-opt-text">{o.label}</BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className="ui-select-check">
        <CheckIcon />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );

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
            {grouped
              ? (options as SelectOptionGroup[]).map((g, i) => (
                  <BaseSelect.Group key={i} className="ui-select-group">
                    <BaseSelect.GroupLabel className="ui-select-group-label">
                      {g.label}
                    </BaseSelect.GroupLabel>
                    {g.options.map(renderOption)}
                  </BaseSelect.Group>
                ))
              : (options as SelectOption[]).map(renderOption)}
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
