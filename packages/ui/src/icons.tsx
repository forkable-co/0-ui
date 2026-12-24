// Internal icons for @forkable-co/ui, so the package carries no dependency on any app's
// icon set. All are presentational (aria-hidden); they inherit `currentColor`.

export function AppsIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="5" height="5" rx="1.3" />
      <rect x="9.5" y="3" width="5" height="5" rx="1.3" />
      <rect x="16" y="3" width="5" height="5" rx="1.3" />
      <rect x="3" y="9.5" width="5" height="5" rx="1.3" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1.3" />
      <rect x="16" y="9.5" width="5" height="5" rx="1.3" />
      <rect x="3" y="16" width="5" height="5" rx="1.3" />
      <rect x="9.5" y="16" width="5" height="5" rx="1.3" />
      <rect x="16" y="16" width="5" height="5" rx="1.3" />
    </svg>
  );
}

export function SignOutIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" />
      <path d="M10 17l-5-5 5-5M4.5 12H16" />
    </svg>
  );
}

export function ChevronIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export function CalendarIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4.5" width="18" height="17" rx="2.5" />
      <path d="M3 9h18M8 2.5v4M16 2.5v4" />
    </svg>
  );
}
