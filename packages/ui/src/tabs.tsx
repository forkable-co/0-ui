// Tabs — a controlled tab strip / segmented control built on Base UI's headless
// Tabs primitive (roving focus, arrow-key nav, tablist/tab ARIA, a sliding
// active Indicator). @forkable-co/ui owns the look, drawn from @forkable-co/tokens.
//
// Presentational and panel-less: the app keeps its own active-value state and
// renders whatever panel it likes below — so it composes with app-specific tab
// logic (e.g. a contextual tab that appears/disappears). Two looks:
//   - "line"      — underline tabs (ribbon/sheet/nav-pane strips)
//   - "segmented" — a raised active segment on a track (a 2–3 way toggle)
import type { ReactNode } from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";

export type TabItem = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};

export type TabsVariant = "line" | "segmented";
export type TabsOrientation = "horizontal" | "vertical";

export type TabsProps = {
  /** The tabs, in order. */
  items: TabItem[];
  /** The selected tab's value (controlled). */
  value: string;
  /** Called with the newly selected tab's value. */
  onValueChange: (value: string) => void;
  /** "line" (underline, default) or "segmented" (raised segment on a track). */
  variant?: TabsVariant;
  /** "horizontal" (default) or "vertical" (a stacked nav rail; "line" only). */
  orientation?: TabsOrientation;
  /** Accessible name for the tablist. */
  label?: string;
  className?: string;
};

export function Tabs({
  items,
  value,
  onValueChange,
  variant = "line",
  orientation = "horizontal",
  label,
  className,
}: TabsProps) {
  return (
    <BaseTabs.Root
      value={value}
      onValueChange={(v) => onValueChange(String(v))}
      orientation={orientation}
      className={`ui-tabs ui-tabs--${variant}${className ? ` ${className}` : ""}`}
    >
      <BaseTabs.List className="ui-tabs-list" aria-label={label}>
        <BaseTabs.Indicator className="ui-tabs-indicator" aria-hidden />
        {items.map((t) => (
          <BaseTabs.Tab key={t.value} value={t.value} disabled={t.disabled} className="ui-tab">
            {t.label}
          </BaseTabs.Tab>
        ))}
      </BaseTabs.List>
    </BaseTabs.Root>
  );
}
