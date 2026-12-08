"use client";

import { useEffect } from "react";
import { reducedMotion } from "./motion";

const sectionOf = (hash: string | null) => {
  const id = decodeURIComponent(String(hash || "").replace(/^#/, ""));
  return /^[a-z][a-z0-9-]*$/i.test(id) ? document.getElementById(id) : null;
};

/**
 * In-page links (landing/v4.js): a link to a part of this page scrolls there (smoothly, unless reduced motion) and
 * leaves the address as it is. Arriving with one (/#sota) scrolls there, then the address loses the hash.
 */
export function HashLinks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      const target = a && sectionOf(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
    };
    document.addEventListener("click", onClick);
    const target = location.hash ? sectionOf(location.hash) : null;
    if (target) {
      history.replaceState(history.state, "", location.pathname + location.search);
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    }
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
