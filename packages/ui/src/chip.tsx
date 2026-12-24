// Chip — a small, rounded label for tags, entitlements, counts and statuses.
// Presentational. `tone` picks the colour family; "accent" is the default.
import type { ReactNode } from "react";

export type ChipTone = "accent" | "muted" | "success" | "danger";

export type ChipProps = {
  tone?: ChipTone;
  children: ReactNode;
  className?: string;
};

export function Chip({ tone = "accent", children, className }: ChipProps) {
  return (
    <span className={`ui-chip ui-chip--${tone}${className ? ` ${className}` : ""}`}>
      {children}
    </span>
  );
}
