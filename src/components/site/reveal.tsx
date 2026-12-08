"use client";

import { useEffect } from "react";

/**
 * The shared scroll reveal from the live site (landing/hero.js, window.VLLanding.reveal).
 *   <div data-reveal>                        fades up once it scrolls into view
 *   <div data-reveal="2">                    ... with a 2 x 80ms delay (--i = 2)
 *   <ul data-reveal-stagger><li data-reveal> direct children get --i = 0, 1, 2 ...
 * Content is visible by default; only items below the fold get .is-armed and wait for .is-in.
 * Content rendered later (client lists) calls revealScope(rootElement) after it mounts.
 */
let io: IntersectionObserver | null = null;
const still = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function show(el: Element) {
  el.classList.add("is-in");
  io?.unobserve(el);
}

function observer() {
  if (io || still() || !("IntersectionObserver" in window)) return io;
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting || e.boundingClientRect.bottom <= 0) show(e.target);
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0 },
  );
  return io;
}

export function revealScope(scope: Document | Element = document) {
  const asEl = scope instanceof Element ? scope : null;
  const obs = observer();
  const groups = [...scope.querySelectorAll<HTMLElement>("[data-reveal-stagger]")];
  if (asEl?.matches("[data-reveal-stagger]")) groups.push(asEl as HTMLElement);
  for (const g of groups) {
    let i = 0;
    for (const c of g.children) if (c.hasAttribute("data-reveal")) (c as HTMLElement).style.setProperty("--i", String(i++));
  }
  const items = [...scope.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)")];
  if (asEl?.matches("[data-reveal]:not(.is-in)")) items.push(asEl as HTMLElement);
  for (const item of items) {
    const raw = item.getAttribute("data-reveal");
    const n = Number(raw);
    if (raw && Number.isFinite(n)) item.style.setProperty("--i", String(n));
    if (!obs || item.getBoundingClientRect().top < (window.innerHeight || 0)) {
      item.classList.add("is-in");
      continue;
    }
    item.classList.add("is-armed");
    obs.observe(item);
  }
}

/** Mount once per page (home and public pages, as on the live site). */
export function RevealOnScroll() {
  useEffect(() => {
    revealScope(document);
    const onPrint = () => document.querySelectorAll("[data-reveal]:not(.is-in)").forEach(show);
    window.addEventListener("beforeprint", onPrint);
    return () => window.removeEventListener("beforeprint", onPrint);
  }, []);
  return null;
}
