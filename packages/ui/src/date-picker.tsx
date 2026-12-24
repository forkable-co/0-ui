// DatePicker — a calendar popover. Base UI has no calendar primitive, so the
// overlay (anchored positioning, focus management, outside-dismiss, Escape) is
// Base UI's Popover; the calendar grid and its keyboard model are @forkable-co/ui's,
// styled from @forkable-co/tokens. Replaces <input type="date">, whose popup is browser
// chrome that CSS can't touch.
//
// i18n-neutral: the host passes `locale` (for month/weekday formatting and the
// first day of the week) and `labels` (translated control text). Both default
// to English / the browser locale so the component works with no wiring.
import { useLayoutEffect, useRef, useState } from "react";
import { Popover } from "@base-ui/react/popover";
import { CalendarIcon, ChevronIcon } from "./icons";

export type DatePickerLabels = {
  previousMonth: string;
  nextMonth: string;
  clear: string;
  today: string;
};

const DEFAULT_LABELS: DatePickerLabels = {
  previousMonth: "Previous month",
  nextMonth: "Next month",
  clear: "Clear",
  today: "Today",
};

export type DatePickerProps = {
  /** ISO date `YYYY-MM-DD`, or "" for no selection. */
  value: string;
  onChange: (value: string | null) => void;
  className?: string;
  ariaLabel?: string;
  placeholder?: string;
  /** BCP-47 locale; defaults to the browser locale (or "en"). */
  locale?: string;
  /** Translated control labels; English by default. */
  labels?: Partial<DatePickerLabels>;
};

const pad2 = (n: number) => String(n).padStart(2, "0");
const toISO = (d: Date) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
function fromISO(s: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
}
function addDays(d: Date, n: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}
const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();
function normMonth(y: number, m: number): { y: number; m: number } {
  if (m < 0) return { y: y - 1, m: 11 };
  if (m > 11) return { y: y + 1, m: 0 };
  return { y, m };
}
/** First day of week for a locale as a JS getDay() index (0=Sun..6=Sat). */
function firstDOW(locale: string): number {
  try {
    const l = new Intl.Locale(locale) as Intl.Locale & {
      weekInfo?: { firstDay: number };
      getWeekInfo?: () => { firstDay: number };
    };
    const wi = typeof l.getWeekInfo === "function" ? l.getWeekInfo() : l.weekInfo;
    if (wi?.firstDay) return wi.firstDay % 7; // 7(Sun)→0, 1(Mon)→1…
  } catch {
    /* fall through */
  }
  return locale.toLowerCase().startsWith("en") ? 0 : 1;
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const browserLocale = () =>
  typeof navigator !== "undefined" && navigator.language ? navigator.language : "en";

export function DatePicker({
  value,
  onChange,
  className,
  ariaLabel,
  placeholder = "—",
  locale,
  labels,
}: DatePickerProps) {
  const loc = locale ?? browserLocale();
  const L = { ...DEFAULT_LABELS, ...labels };

  const [open, setOpen] = useState(false);
  const selected = fromISO(value);
  const today = new Date();
  const [view, setView] = useState(() => {
    const d = selected ?? today;
    return { y: d.getFullYear(), m: d.getMonth() };
  });
  const [active, setActive] = useState<Date>(() => selected ?? today);
  const activeRef = useRef<HTMLButtonElement>(null);

  // On open, re-sync the view/active day to the current value and focus it.
  useLayoutEffect(() => {
    if (!open) return;
    const d = fromISO(value) ?? new Date();
    setView({ y: d.getFullYear(), m: d.getMonth() });
    setActive(d);
  }, [open, value]);

  // Roving focus: keep the keyboard-active day focused (keyboard nav only).
  useLayoutEffect(() => {
    if (open) activeRef.current?.focus();
  }, [open, active]);

  const fdow = firstDOW(loc);
  const monthLabel = new Intl.DateTimeFormat(loc, { month: "long", year: "numeric" }).format(
    new Date(view.y, view.m, 1),
  );
  const narrow = new Intl.DateTimeFormat(loc, { weekday: "narrow" });
  const sundayRef = new Date(2023, 0, 1); // a Sunday
  const weekdays = Array.from({ length: 7 }, (_, i) => narrow.format(addDays(sundayRef, fdow + i)));

  const first = new Date(view.y, view.m, 1);
  const lead = (first.getDay() - fdow + 7) % 7;
  const gridStart = addDays(first, -lead);
  const days = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));

  const display = selected
    ? new Intl.DateTimeFormat(loc, { day: "2-digit", month: "2-digit", year: "numeric" }).format(
        selected,
      )
    : null;

  const commit = (d: Date) => {
    onChange(toISO(d));
    setOpen(false);
  };
  const clear = () => {
    onChange(null);
    setOpen(false);
  };
  const shift = (delta: number) =>
    setActive((a) => {
      const n = addDays(a, delta);
      setView({ y: n.getFullYear(), m: n.getMonth() });
      return n;
    });

  const onGridKey = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case "ArrowLeft": e.preventDefault(); shift(-1); break;
      case "ArrowRight": e.preventDefault(); shift(1); break;
      case "ArrowUp": e.preventDefault(); shift(-7); break;
      case "ArrowDown": e.preventDefault(); shift(7); break;
      case "PageUp": e.preventDefault(); setView((v) => normMonth(v.y, v.m - 1)); break;
      case "PageDown": e.preventDefault(); setView((v) => normMonth(v.y, v.m + 1)); break;
      case "Enter":
      case " ": e.preventDefault(); commit(active); break;
    }
  };

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        className={`ui-select ui-date${className ? ` ${className}` : ""}`}
        aria-label={ariaLabel}
      >
        <span className={`ui-select-text${display ? "" : " is-placeholder"}`}>
          {display ?? placeholder}
        </span>
        <span className="ui-date-ic">
          <CalendarIcon />
        </span>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner className="ui-cal-positioner" sideOffset={6} align="start">
          <Popover.Popup className="ui-cal" aria-label={ariaLabel}>
            <div className="ui-cal-head">
              <button
                type="button"
                className="ui-cal-nav ui-cal-prev"
                onClick={() => setView((v) => normMonth(v.y, v.m - 1))}
                aria-label={L.previousMonth}
              >
                <ChevronIcon />
              </button>
              <span className="ui-cal-title">{cap(monthLabel)}</span>
              <button
                type="button"
                className="ui-cal-nav ui-cal-next"
                onClick={() => setView((v) => normMonth(v.y, v.m + 1))}
                aria-label={L.nextMonth}
              >
                <ChevronIcon />
              </button>
            </div>
            <div className="ui-cal-grid ui-cal-dow" aria-hidden="true">
              {weekdays.map((w, i) => (
                <span key={i} className="ui-cal-dowc">
                  {w}
                </span>
              ))}
            </div>
            {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
            <div className="ui-cal-grid" role="grid" onKeyDown={onGridKey}>
              {days.map((d, i) => {
                const inMonth = d.getMonth() === view.m;
                const isSel = !!selected && sameDay(d, selected);
                const isToday = sameDay(d, today);
                const isActive = sameDay(d, active);
                return (
                  <button
                    key={i}
                    ref={isActive ? activeRef : undefined}
                    type="button"
                    tabIndex={isActive ? 0 : -1}
                    aria-selected={isSel}
                    className={`ui-cal-day${inMonth ? "" : " is-out"}${isSel ? " is-sel" : ""}${
                      isToday ? " is-today" : ""
                    }`}
                    onClick={() => commit(d)}
                  >
                    {d.getDate()}
                  </button>
                );
              })}
            </div>
            <div className="ui-cal-foot">
              <button type="button" className="ui-cal-link" onClick={clear}>
                {L.clear}
              </button>
              <button type="button" className="ui-cal-link" onClick={() => commit(new Date())}>
                {L.today}
              </button>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
