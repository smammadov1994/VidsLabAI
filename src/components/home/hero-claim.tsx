"use client";

import { useEffect, useRef, useState } from "react";
import { CLAIMS, CLAIM_START } from "@/data/home";
import { hasIO, reducedMotion, whileSeen } from "./motion";

const ROTATE_MS = 3200;
const SWAP_MS = 280;

/**
 * The hero headline (landing/agent.js, headline "A"): "Same {model} / {pct}% cheaper".
 *  - Rotates the claim every 3.2 s while on screen and the tab is visible; .is-out hides the model name and the
 *    number while they change. No rotation under reduced motion.
 *  - Sizes the first line so the longest model name fits on one line, measured with the hidden
 *    span.lp-hero2__probe at the end of the body (re-fit on resize and once the fonts are in).
 */
export function HeroClaim() {
  const h1 = useRef<HTMLHeadingElement>(null);
  const line1 = useRef<HTMLSpanElement>(null);
  const [i, setI] = useState(CLAIM_START);
  const [out, setOut] = useState(false);

  useEffect(() => {
    const h = h1.current;
    if (!h || CLAIMS.length < 2 || reducedMotion() || !hasIO()) return;
    let timer = 0;
    const swaps = new Set<number>();
    const next = () => {
      setOut(true);
      const t = window.setTimeout(() => {
        swaps.delete(t);
        setI((n) => (n + 1) % CLAIMS.length);
        setOut(false);
      }, SWAP_MS);
      swaps.add(t);
    };
    const stop = whileSeen(
      h,
      (on) => {
        if (on && !timer) timer = window.setInterval(next, ROTATE_MS);
        else if (!on && timer) {
          clearInterval(timer);
          timer = 0;
        }
      },
      { threshold: 0.2 },
    );
    return () => {
      stop();
      clearInterval(timer);
      swaps.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    const h = h1.current;
    const l1 = line1.current;
    const probe = document.querySelector<HTMLSpanElement>("span.lp-hero2__probe");
    if (!h || !l1 || !probe) return;
    const fit = () => {
      h.style.removeProperty("font-size");
      const hs = getComputedStyle(h);
      for (const k of ["font-family", "font-size", "font-weight", "letter-spacing", "font-variation-settings"])
        probe.style.setProperty(k, hs.getPropertyValue(k));
      const avail = l1.clientWidth;
      const same = l1.querySelector(".lp-hero2__same") ?? l1;
      const sameOwnLine = getComputedStyle(same).display === "block";
      let widest = 0;
      for (const c of CLAIMS) {
        probe.textContent = (sameOwnLine ? "" : "Same ") + c.model;
        widest = Math.max(widest, probe.getBoundingClientRect().width);
      }
      probe.textContent = "";
      if (avail > 0 && widest > avail) {
        const fs = parseFloat(hs.fontSize);
        h.style.setProperty("font-size", `${Math.floor(fs * (avail / widest) * 0.98)}px`);
      }
    };
    fit();
    let alive = true;
    document.fonts?.ready.then(() => alive && fit());
    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(fit);
    };
    window.addEventListener("resize", onResize);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const c = CLAIMS[i];
  return (
    <h1 className={out ? "lp-vh__title is-out" : "lp-vh__title"} id="lp-hero-h" data-claim="" ref={h1}>
      <span className="lp-hero2__line" data-claim-l1="" ref={line1}>
        <span className="lp-hero2__same">{"Same "}</span>
        <span className="lp-hero2__model" data-claim-model="">
          {c.model}
        </span>
      </span>
      <span className="lp-hero2__line">
        <span className="lp-hero2__upto" data-claim-upto="" />
        <span className="lp-hero2__num">
          <span data-claim-pct="">{c.pct}</span>%
        </span>
        {" cheaper"}
      </span>
    </h1>
  );
}

/** The measuring span hero.js appends to the body; render it last in the page. */
export function HeroProbe() {
  return <span className="lp-hero2__probe" aria-hidden="true" />;
}
