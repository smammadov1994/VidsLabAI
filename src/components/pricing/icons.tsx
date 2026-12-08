import { makerSrc, type Company } from "@/lib/pricing";

export const IconTick = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M4 8.5l2.5 2.5L12 5.5"></path>
  </svg>
);

export const IconSearch = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" focusable="false">
    <circle cx="11" cy="11" r="7"></circle>
    <path d="M20 20l-3.5-3.5"></path>
  </svg>
);

export const IconCopy = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <rect x="5.5" y="5.5" width="8" height="8" rx="2"></rect>
    <path d="M10.5 5.5V4a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 4v5A1.5 1.5 0 0 0 4 10.5h1.5"></path>
  </svg>
);

/** The neutral model glyph (a small cube) for a maker whose mark we do not hold. */
const ModelGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" focusable="false" aria-hidden="true">
    <path d="M12 3.5l7.5 4.2v8.6L12 20.5l-7.5-4.2V7.7L12 3.5z"></path>
    <path d="M4.5 7.7L12 12l7.5-4.3M12 12v8.5"></path>
  </svg>
);

/** A maker's mark in a quiet tile (models.js makerMark): its real mark, or the neutral glyph. */
export function MakerMark({ company, small }: { company: Company; small?: boolean }) {
  const tile = `vlmk-logo${small ? " vlmk-logo--sm" : ""}`;
  const src = makerSrc(company);
  if (!src)
    return (
      <span className={`${tile} vlmk-logo--generic`} aria-hidden="true">
        <ModelGlyph />
      </span>
    );
  return (
    <span className={tile} aria-hidden="true">
      <img src={src} alt="" width="24" height="24" loading="lazy" decoding="async" draggable={false} />
    </span>
  );
}
