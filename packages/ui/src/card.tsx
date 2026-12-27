// Card — a surface container for grouping related content: a bordered panel on
// `--surface`, padded by default. Presentational. Use `elevated` for a raised
// (shadowed) card, and `padded={false}` when the card hosts its own edge-to-edge
// content (e.g. a List).
import type { HTMLAttributes, ReactNode, Ref } from "react";

export type CardProps = {
  /** Raise the card with a shadow instead of a flat border. */
  elevated?: boolean;
  /** Inner padding. Defaults to true. */
  padded?: boolean;
  children: ReactNode;
  className?: string;
  ref?: Ref<HTMLDivElement>;
} & Omit<HTMLAttributes<HTMLDivElement>, "className" | "children">;

export function Card({
  elevated = false,
  padded = true,
  children,
  className,
  ref,
  ...rest
}: CardProps) {
  return (
    <div
      ref={ref}
      className={`ui-card${elevated ? " ui-card--elevated" : ""}${
        padded ? "" : " ui-card--flush"
      }${className ? ` ${className}` : ""}`}
      {...rest}
    >
      {children}
    </div>
  );
}
