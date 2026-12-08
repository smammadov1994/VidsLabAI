"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BrandMark } from "./brand-mark";

export const DOCS_URL = "https://docs.vidslab.ai/";

/**
 * The public nav bar and its phone menu sheet (landing/hero.js on the live site):
 * .is-stuck once the page scrolls, burger opens the sheet under the bar, Esc / a link tap /
 * widening past 860px closes it, and the page scroll is locked while it is open.
 */
export function SiteNav({ onHome = false }: { onHome?: boolean }) {
  const models = onHome ? "#sota" : "/#sota";
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpenState] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [menuTop, setMenuTop] = useState<string>();

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const nav = navRef.current;
      if (nav) setStuck(nav.getBoundingClientRect().top <= 0 && window.scrollY > 8);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const setOpen = useCallback((next: boolean, focus = true) => {
    setOpenState((cur) => {
      if (cur === next) return cur;
      if (next && navRef.current)
        setMenuTop(`${Math.max(0, Math.round(navRef.current.getBoundingClientRect().bottom))}px`);
      document.documentElement.classList.toggle("lp-lock", next);
      if (focus)
        requestAnimationFrame(() => {
          if (next) menuRef.current?.querySelector("a")?.focus({ preventScroll: true });
          else burgerRef.current?.focus({ preventScroll: true });
        });
      return next;
    });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 861px)");
    const onWide = () => wide.matches && setOpen(false, false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.documentElement.classList.remove("lp-lock");
    };
  }, [setOpen]);

  const navClass = ["lp-nav", stuck && "is-stuck", open && "is-open"].filter(Boolean).join(" ");

  return (
    <>
      <header className={navClass} id="lp-nav" ref={navRef}>
        <div className="lp-top lp-nav__inner">
          <a className="lp-nav__brand" href="/" aria-label="VidsLab home">
            <BrandMark />
            <span>VidsLab</span>
          </a>
          <nav className="lp-nav__links" aria-label="Main">
            <a href={models}>Models</a>
            <a href="/pricing">Pricing</a>
            <a href={DOCS_URL} target="_blank" rel="noopener" data-docs-site="">
              Docs
            </a>
          </nav>
          <div className="lp-nav__right">
            <a className="lp-nav__login" href="/sign-in?next=%2Fhome">
              Sign in
            </a>
            <a className="lp-btn lp-btn--primary lp-nav__cta" href="/sign-in?mode=up&next=%2Fhome">
              Sign up
            </a>
            <button
              ref={burgerRef}
              className="lp-nav__burger"
              type="button"
              aria-expanded={open}
              aria-controls="lp-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <div
        className="lp-menu"
        id="lp-menu"
        ref={menuRef}
        hidden={!open}
        style={menuTop ? ({ "--lp-menu-top": menuTop } as React.CSSProperties) : undefined}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false, false);
        }}
      >
        <nav className="lp-menu__links" aria-label="Menu">
          <a href={models}>Models</a>
          <a href="/pricing">Pricing</a>
          <a href={DOCS_URL} target="_blank" rel="noopener" data-docs-site="">
            Docs
          </a>
        </nav>
        <div className="lp-menu__actions">
          <a className="lp-btn lp-btn--ghost" href="/sign-in?next=%2Fhome">
            Sign in
          </a>
          <a className="lp-btn lp-btn--primary" href="/sign-in?mode=up&next=%2Fhome">
            Sign up
          </a>
        </div>
      </div>
    </>
  );
}
