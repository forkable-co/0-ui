// @forkable-co/ui/icons — the 0 suite's canonical icon set.
//
// Lucide (ISC-licensed, MPL-compatible) is the single icon vocabulary for the
// whole suite, re-exported through the kit so every app draws icons from one
// place instead of embedding inline SVGs (the UI-kit rule: icons live in the kit,
// not in the app). Imports are tree-shaken per icon:
//
//   import { Folder, Trash2, Share2 } from "@forkable-co/ui/icons";
//   <Folder size={18} />
//
// Suite convention: 18px for inline / list-row icons, 16px for dense controls;
// icons inherit `currentColor` and are decorative (aria-hidden) unless labelled.
// The `Icon` helper applies those defaults so a bare `<Icon as={Folder} />` is
// correctly sized and hidden from assistive tech.
import type { LucideIcon, LucideProps } from "lucide-react";

export * from "lucide-react";

export type IconProps = LucideProps & {
  /** The Lucide icon component to render, e.g. `Folder`. */
  as: LucideIcon;
};

export function Icon({ as: Glyph, size = 18, ...rest }: IconProps) {
  return <Glyph size={size} aria-hidden="true" {...rest} />;
}
