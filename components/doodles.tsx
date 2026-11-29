export function Spark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m20 2 4 12 12-4-7 10 9 7-13-1-3 12-5-11-12 4 8-10L3 14l13 1 4-13Z"
        fill="currentColor"
      />
    </svg>
  );
}
export function Pencil() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="m8 21 15-15 4 4-15 15-6 2 2-6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="m21 8 4 4M8 21l4 4M6 27l3-1"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
export function Dice() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect
        x="4"
        y="4"
        width="24"
        height="24"
        rx="6"
        stroke="currentColor"
        strokeWidth="2"
      />
      <g fill="currentColor">
        <circle cx="11" cy="11" r="2" />
        <circle cx="21" cy="11" r="2" />
        <circle cx="16" cy="16" r="2" />
        <circle cx="11" cy="21" r="2" />
        <circle cx="21" cy="21" r="2" />
      </g>
    </svg>
  );
}
export function BookIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M4 6h7c3 0 5 2 5 4 0-2 2-4 5-4h7v20h-7c-3 0-5 2-5 2s-2-2-5-2H4V6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M16 10v18" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
export function Tick() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m5 12 5 5L20 7"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
