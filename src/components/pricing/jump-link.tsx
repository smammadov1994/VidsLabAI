"use client";

import type { ReactNode } from "react";

/** A link to a section of this page (See FAQ): scrolls to it (smoothly unless reduced motion) and keeps the address. */
export function JumpLink({ href, className, children }: { href: `#${string}`; className?: string; children: ReactNode }) {
  return (
    <a
      className={className}
      href={href}
      onClick={(e) => {
        const to = document.querySelector(href);
        if (!to) return;
        e.preventDefault();
        const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        to.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
        history.replaceState(history.state, "", `${location.pathname}${location.search}${href}`);
      }}
    >
      {children}
    </a>
  );
}
