/** Hub wordmark: "HuB" with a lying "i" as the underline. Shapes instead of text so it never depends on a font. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="8 15 49.5 36" role="img" aria-label="Hub" className={className}>
      <g fill="currentColor">
        <rect x="8" y="15" width="5.5" height="24" />
        <rect x="17.5" y="15" width="5.5" height="24" />
        <rect x="8" y="24.5" width="15" height="5" />
        <rect x="42" y="15" width="5.5" height="24" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="5.5">
        <path d="M28.5 24v8.5a4.25 4.25 0 0 0 8.5 0V24M37 24v15" />
        <path d="M44.75 17.75H50.5a4.5 4.5 0 0 1 0 9H44.75M44.75 26.75H51.5a4.5 4.5 0 0 1 0 9.5H44.75" />
      </g>
      <g className="fill-accent">
        <rect x="8" y="45" width="39" height="5" rx="2.5" />
        <circle cx="54" cy="47.5" r="3.25" />
      </g>
    </svg>
  );
}
