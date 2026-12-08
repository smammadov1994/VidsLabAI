/** Shared helpers for the front page's client parts (the live scripts check these once, at load). */
export const reducedMotion = () =>
  typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export const hasIO = () => typeof window !== "undefined" && "IntersectionObserver" in window;

/**
 * Calls onChange(true) while `el` is on screen and the tab is visible, onChange(false) otherwise
 * (agent.js whileSeen). Returns a cleanup.
 */
export function whileSeen(el: Element, onChange: (on: boolean) => void, options: IntersectionObserverInit) {
  let seen = false;
  const sync = () => onChange(seen && !document.hidden);
  const io = new IntersectionObserver((es) => {
    for (const e of es) seen = e.isIntersecting;
    sync();
  }, options);
  io.observe(el);
  document.addEventListener("visibilitychange", sync);
  return () => {
    io.disconnect();
    document.removeEventListener("visibilitychange", sync);
  };
}
