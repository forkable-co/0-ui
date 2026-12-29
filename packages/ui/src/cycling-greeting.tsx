// CyclingGreeting — the Backstage hero greeting, but alive: it opens on the local
// time-of-day greeting in English, then gently fades through the same greeting in a
// spread of world languages on a loop. Each phrase rises in as it fades in, holds,
// then drifts up and out before the next rises in. Drop it into Backstage's `greeting`
// (it renders the inline content of the `.ui-backstage-greeting` heading):
// `greeting={<CyclingGreeting />}`.
//
// Accessibility: the rotating words are decorative (`aria-hidden`); a single stable
// English label carries the heading's accessible name, so a screen reader announces
// "Good afternoon" once, not a new word every few seconds. The motion honours
// `prefers-reduced-motion` (a short fade, no long cross-fade) and pauses while the tab
// is hidden. Right-to-left phrases carry their own `dir`.
import { useEffect, useRef, useState } from "react";

export type GreetingPeriod = "morning" | "afternoon" | "evening";

type Phrase = {
  /** The greeting text. */
  text: string;
  /** BCP-47 language tag, for correct font/shaping. */
  lang: string;
  /** Script direction; omit for ltr. */
  dir?: "rtl";
};

// English first (it anchors the accessible name and the first paint), then a spread of
// languages. Each list is the *same* time-of-day sentiment.
//
// ORDERING INVARIANT — do not reorder casually: the non-Roman scripts (ja, ko, hi,
// ar, uk) sit at indices 1, 4, 7, 10, 13, each flanked by Roman-script greetings, so
// no two non-Roman phrases ever appear back-to-back, including across the loop wrap
// (index 14 → 0). Keep any additions Roman-script, or re-balance to preserve this.
const PHRASES: Record<GreetingPeriod, Phrase[]> = {
  morning: [
    { text: "Good morning", lang: "en" },
    { text: "おはよう", lang: "ja" },
    { text: "Buenos días", lang: "es" },
    { text: "Chào buổi sáng", lang: "vi" },
    { text: "좋은 아침이에요", lang: "ko" },
    { text: "Ata mārie", lang: "mi" },
    { text: "Selamat pagi", lang: "id" },
    { text: "सुप्रभात", lang: "hi" },
    { text: "Manuia le taeao", lang: "sm" },
    { text: "Mālō e lelei ki he pongipongi ni", lang: "to" },
    { text: "صباح الخير", lang: "ar", dir: "rtl" },
    { text: "Habari ya asubuhi", lang: "sw" },
    { text: "Barka da safe", lang: "ha" },
    { text: "Доброго ранку", lang: "uk" },
    { text: "Magandang umaga", lang: "tl" },
  ],
  afternoon: [
    { text: "Good afternoon", lang: "en" },
    { text: "こんにちは", lang: "ja" },
    { text: "Buenas tardes", lang: "es" },
    { text: "Chào buổi chiều", lang: "vi" },
    { text: "안녕하세요", lang: "ko" },
    { text: "Ahiahi mārie", lang: "mi" },
    { text: "Selamat siang", lang: "id" },
    { text: "नमस्ते", lang: "hi" },
    { text: "Manuia le aoauli", lang: "sm" },
    { text: "Mālō e lelei ki he hoʻatā ni", lang: "to" },
    { text: "مساء الخير", lang: "ar", dir: "rtl" },
    { text: "Habari ya mchana", lang: "sw" },
    { text: "Barka da rana", lang: "ha" },
    { text: "Добрий день", lang: "uk" },
    { text: "Magandang hapon", lang: "tl" },
  ],
  evening: [
    { text: "Good evening", lang: "en" },
    { text: "こんばんは", lang: "ja" },
    { text: "Buenas noches", lang: "es" },
    { text: "Chào buổi tối", lang: "vi" },
    { text: "좋은 저녁이에요", lang: "ko" },
    { text: "Pō mārie", lang: "mi" },
    { text: "Selamat malam", lang: "id" },
    { text: "शुभ संध्या", lang: "hi" },
    { text: "Manuia le afiafi", lang: "sm" },
    { text: "Mālō e lelei ki he efiafi ni", lang: "to" },
    { text: "مساء الخير", lang: "ar", dir: "rtl" },
    { text: "Habari ya jioni", lang: "sw" },
    { text: "Barka da yamma", lang: "ha" },
    { text: "Добрий вечір", lang: "uk" },
    { text: "Magandang gabi", lang: "tl" },
  ],
};

/** The local time-of-day period, matching the apps' own `< 12 / < 18 / else` rule. */
export function periodForHour(hour: number): GreetingPeriod {
  return hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
}

export type CyclingGreetingProps = {
  /** Force a period; by default it is derived from the local hour. */
  period?: GreetingPeriod;
  /** Full cycle per phrase in milliseconds — fade in, hold, fade out. Default 4800. */
  intervalMs?: number;
  className?: string;
};

export function CyclingGreeting({
  period,
  intervalMs = 4200,
  className,
}: CyclingGreetingProps) {
  const resolved: GreetingPeriod = period ?? periodForHour(new Date().getHours());
  const phrases = PHRASES[resolved];
  const [index, setIndex] = useState(0);
  // A monotonic tick so the animated span remounts (and re-runs its enter animation)
  // on every change, even if the list ever looped back to the same index.
  const tickRef = useRef(0);

  useEffect(() => {
    // Respect reduced motion by not driving the loop any faster, and pause when the
    // tab is hidden so we don't churn offscreen.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      timer = setTimeout(() => {
        if (!document.hidden) {
          setIndex((i) => (i + 1) % phrases.length);
          tickRef.current += 1;
        }
        schedule();
      }, intervalMs);
    };
    schedule();
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [phrases.length, intervalMs]);

  const current = phrases[index];
  return (
    <span className={`ui-cycling-greeting${className ? ` ${className}` : ""}`}>
      {/* Stable accessible name: announced once, never re-read on each tick. */}
      <span className="ui-cycling-greeting-sr">{phrases[0].text}</span>
      <span
        key={`${index}:${tickRef.current}`}
        className="ui-cycling-greeting-word"
        // The fade in → hold → fade out spans the whole cycle, so each phrase has
        // vanished exactly as the next remounts and begins its own fade-in.
        style={{ animationDuration: `${intervalMs}ms` }}
        lang={current.lang}
        dir={current.dir}
        aria-hidden="true"
      >
        {current.text}
      </span>
    </span>
  );
}
