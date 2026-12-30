/** Small north-east arrow for links that open another site in a new tab
 *  (and says so to screen readers). Nudges on hover when its link has the
 *  `group/link` class. */
export function ExternalIcon() {
  return (
    <>
      <span className="sr-only"> (opens in a new tab)</span>
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="ml-1 inline-block size-3.5 translate-y-px transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      >
        <path d="M5 11 11 5M6 5h5v5" />
      </svg>
    </>
  );
}
