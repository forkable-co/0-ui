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
//
// ──────────────────────────────────────────────────────────────────────────
// The action registry (`ActionIcon` / `actionIcons` / `ActionName`)
// ──────────────────────────────────────────────────────────────────────────
// Re-exporting the raw glyphs makes one icon *available* everywhere, but it
// does not make the suite *consistent*: nothing stops one app drawing "share"
// as `Share2` and another as `Share`, or "delete" as `Trash` vs `Trash2`. The
// unit of consistency users perceive is the OPERATION, not the glyph — the
// same action must look the same in every app.
//
// So shared operations are addressed by NAME, never by glyph:
//
//   import { ActionIcon } from "@forkable-co/ui/icons";
//   <ActionIcon name="delete" />      // not <Trash2 />
//
// `name` is a closed union (`ActionName`): an unknown or misspelled operation
// is a compile error, and the operation vocabulary is enumerable and
// documented in one place. Which glyph a name resolves to lives only in
// `actionIcons` below — restyle the suite's "delete" everywhere by editing one
// line here, and every app that shipped `name="delete"` moves with it.
//
// SCOPE — this registry is the shared application SHELL vocabulary: file
// lifecycle, clipboard, sharing/access, history, find/view, navigation,
// account, status, and generic rich-text formatting. It is deliberately NOT a
// home for document-DOMAIN glyphs that live in a single app (watermark, page
// break, margins, cell merge, equation, symbol, word-art, gridlines, page
// rotation, …). Those stay app-local — and a forked app (word0/grid0) keeps
// its own internally-coherent, licensed ribbon icon family for its editing
// surface. Harmonisation is about the shell every app shares, not about
// flattening each app's domain. For a one-off shell glyph the registry lacks,
// use `Icon` with a raw lucide import and open a PR adding the operation here.
import type { LucideIcon, LucideProps } from "lucide-react";
import {
  // file & document lifecycle
  FilePlus,
  FolderOpen,
  Save,
  SaveAll,
  CopyPlus,
  Trash2,
  Download,
  Upload,
  FileInput,
  FileOutput,
  Printer,
  // clipboard
  Copy,
  Scissors,
  ClipboardPaste,
  // sharing & access
  Share2,
  KeyRound,
  Lock,
  LockOpen,
  // history
  Undo2,
  Redo2,
  // find & view
  Search,
  Replace,
  Filter,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ZoomIn,
  ZoomOut,
  Maximize,
  RefreshCw,
  // generic edit
  Pencil,
  Plus,
  Minus,
  // navigation & disclosure
  X,
  Menu,
  MoreVertical,
  MoreHorizontal,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  ChevronFirst,
  ChevronLast,
  House,
  // objects
  Folder,
  FileText,
  Image,
  Link,
  Calendar,
  Mail,
  MessageSquare,
  Bookmark,
  Star,
  Signature,
  // account & app
  User,
  Users,
  LogIn,
  LogOut,
  Settings,
  Settings2,
  // visibility
  Eye,
  EyeOff,
  // status
  Check,
  Info,
  CircleCheck,
  TriangleAlert,
  CircleAlert,
  // rich-text formatting (for our own editing surfaces; vendored ribbons keep theirs)
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List as ListGlyph,
  ListOrdered,
  Table,
} from "lucide-react";

export * from "lucide-react";

export type IconProps = LucideProps & {
  /** The Lucide icon component to render, e.g. `Folder`. */
  as: LucideIcon;
};

export function Icon({ as: Glyph, size = 18, ...rest }: IconProps) {
  return <Glyph size={size} aria-hidden="true" {...rest} />;
}

/**
 * The canonical operation → glyph map for the shared application shell.
 *
 * Keys are OPERATIONS (what the control does); values are the one lucide glyph
 * the whole suite draws for that operation. Prefer `ActionIcon name="…"` in
 * app code; reach for this map directly only to pass a glyph to another
 * component's icon slot (e.g. `<IconButton icon={<ActionIcon name="close" />}>`).
 */
export const actionIcons = {
  // ── file & document lifecycle ──
  new: FilePlus,
  open: FolderOpen,
  save: Save,
  saveAs: SaveAll,
  duplicate: CopyPlus,
  delete: Trash2,
  download: Download,
  upload: Upload,
  import: FileInput,
  export: FileOutput,
  print: Printer,
  // ── clipboard ──
  copy: Copy,
  cut: Scissors,
  paste: ClipboardPaste,
  // ── sharing & access ──
  share: Share2,
  permissions: KeyRound,
  lock: Lock,
  unlock: LockOpen,
  // ── history ──
  undo: Undo2,
  redo: Redo2,
  // ── find & view ──
  search: Search,
  /** Alias of `search` — the suite draws find and search identically. */
  find: Search,
  replace: Replace,
  filter: Filter,
  sort: ArrowUpDown,
  sortAsc: ArrowUp,
  sortDesc: ArrowDown,
  zoomIn: ZoomIn,
  zoomOut: ZoomOut,
  zoomReset: Maximize,
  refresh: RefreshCw,
  // ── generic edit ──
  edit: Pencil,
  add: Plus,
  remove: Minus,
  // ── navigation & disclosure ──
  close: X,
  menu: Menu,
  more: MoreVertical,
  moreHorizontal: MoreHorizontal,
  back: ArrowLeft,
  forward: ArrowRight,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  chevronUp: ChevronUp,
  chevronDown: ChevronDown,
  first: ChevronFirst,
  last: ChevronLast,
  home: House,
  // ── objects ──
  folder: Folder,
  folderOpen: FolderOpen,
  file: FileText,
  image: Image,
  link: Link,
  calendar: Calendar,
  mail: Mail,
  comment: MessageSquare,
  bookmark: Bookmark,
  star: Star,
  signature: Signature,
  // ── account & app ──
  user: User,
  users: Users,
  signIn: LogIn,
  signOut: LogOut,
  settings: Settings,
  preferences: Settings2,
  // ── visibility ──
  show: Eye,
  hide: EyeOff,
  // ── status ──
  check: Check,
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  error: CircleAlert,
  // ── rich-text formatting (our own editing surfaces; vendored ribbons keep theirs) ──
  bold: Bold,
  italic: Italic,
  underline: Underline,
  strikethrough: Strikethrough,
  alignLeft: AlignLeft,
  alignCenter: AlignCenter,
  alignRight: AlignRight,
  bulletList: ListGlyph,
  numberedList: ListOrdered,
  table: Table,
} satisfies Record<string, LucideIcon>;

/** A shared-shell operation name — the key set of {@link actionIcons}. */
export type ActionName = keyof typeof actionIcons;

export type ActionIconProps = Omit<LucideProps, "ref"> & {
  /** The operation to draw, e.g. `"delete"`. See {@link ActionName}. */
  name: ActionName;
};

/**
 * Draws the suite-canonical glyph for a shared operation.
 *
 * Decorative by default (aria-hidden); pass `aria-label` (or `title`) when the
 * icon is the only label for an interactive control, and it is exposed to
 * assistive tech instead.
 *
 *   <ActionIcon name="delete" />                     // decorative
 *   <ActionIcon name="delete" aria-label="Delete" /> // labelled
 */
export function ActionIcon({ name, size = 18, ...rest }: ActionIconProps) {
  const Glyph = actionIcons[name];
  const labelled = "aria-label" in rest || "aria-labelledby" in rest || "title" in rest;
  return <Glyph size={size} aria-hidden={labelled ? undefined : true} {...rest} />;
}
