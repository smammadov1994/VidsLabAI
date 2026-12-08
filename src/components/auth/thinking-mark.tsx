/**
 * The "working" mark (live: /vidslab-thinking-mark.js `window.__vlThinkingMark(size, opts)`): three dots that turn and
 * drift apart and back around a breathing core. Its motion is all in /vidslab-thinking-mark.css (loaded by the (auth)
 * layout), keyed off these classes and data attributes, so this only reproduces the markup.
 */
type State = "working" | "done" | "idle";

function Glyph() {
  return (
    <>
      <g className="tm-orbit" fill="currentColor">
        <circle className="tm-o1" cx="12" cy="7" r="2.7" />
        <circle className="tm-o2" cx="16.33" cy="14.5" r="2.7" />
        <circle className="tm-o3" cx="7.67" cy="14.5" r="2.7" />
      </g>
      <circle className="tm-core tm-accent" cx="12" cy="12" r="1.7" stroke="none" />
    </>
  );
}

export function ThinkingMark({
  size = 16,
  state = "working",
  still,
  onLight,
  label,
  className,
}: {
  size?: number;
  state?: State;
  still?: boolean;
  onLight?: boolean;
  label?: string;
  className?: string;
}) {
  return (
    <svg
      data-thinking-mark=""
      data-state={state}
      viewBox="0 0 24 24"
      width={String(size)}
      height={String(size)}
      className={`tm${className ? ` ${className}` : ""}`}
      data-still={still ? "" : undefined}
      data-on-light={onLight ? "" : undefined}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : "true"}
    >
      <g className="tm-live">
        <Glyph />
      </g>
      {state === "idle" ? (
        <g className="tm-rest" opacity="0">
          <Glyph />
        </g>
      ) : null}
      <path className="tm-check" d="M5 12.6l4.4 4.4L19 7.4" pathLength={1} fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0" />
    </svg>
  );
}
