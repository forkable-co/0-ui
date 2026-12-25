// Slider — a styled single-value slider built on Base UI's headless Slider
// primitive (pointer + keyboard control, ARIA slider role, form participation).
// @forkable-co/ui owns the look, drawn from @forkable-co/tokens. Replaces bare
// `<input type="range">`.
import type { ReactNode } from "react";
import { Slider as BaseSlider } from "@base-ui/react/slider";

export type SliderProps = {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Fires once at the end of a drag (good for committing to the server). */
  onValueCommitted?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  ariaLabel?: string;
  /** Render the current value beside the track. */
  showValue?: boolean;
  /** Format the shown value (defaults to the plain number). */
  format?: (value: number) => ReactNode;
  className?: string;
};

export function Slider({
  value,
  defaultValue,
  onValueChange,
  onValueCommitted,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  ariaLabel,
  showValue,
  format,
  className,
}: SliderProps) {
  return (
    <BaseSlider.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(next as number)}
      onValueCommitted={(next) => onValueCommitted?.(next as number)}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      className={`ui-slider${className ? ` ${className}` : ""}`}
    >
      <BaseSlider.Control className="ui-slider-control">
        <BaseSlider.Track className="ui-slider-track">
          <BaseSlider.Indicator className="ui-slider-ind" />
          <BaseSlider.Thumb className="ui-slider-thumb" aria-label={ariaLabel} />
        </BaseSlider.Track>
      </BaseSlider.Control>
      {showValue && (
        <BaseSlider.Value className="ui-slider-value">
          {(formatted, values) => (format ? format(values[0]) : formatted[0])}
        </BaseSlider.Value>
      )}
    </BaseSlider.Root>
  );
}
