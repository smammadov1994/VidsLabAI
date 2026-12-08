"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from "react";
import { MakerMark } from "./icons";
import { US_MARK, barWidths, dollars, pickDefaults, platLogo, posOf, spendAt, usd, SPEND_START, type CalcModel } from "@/lib/pricing";

type Picked = { m: number; set: string; rival: string };
const noSubscribe = () => () => {};
const still = () => !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Plays a bar's grow again (pricing.js replay): .is-swap holds it at nothing with no transition, a layout read commits
 * that, and taking the class off lets the width transition run to --w. Reduced motion: the bar just takes its width.
 */
function replay(bar: HTMLElement | null) {
  if (!bar || still()) return;
  bar.classList.add("is-swap");
  void bar.offsetWidth;
  bar.classList.remove("is-swap");
  bar.dataset.swap = String(Number(bar.dataset.swap || 0) + 1);
}

const ARROWS = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];
const ATTRS = ["data-cm", "data-cs", "data-cr"] as const;

/**
 * The savings calculator: pick a model, the platform you use now and a setting, drag the monthly spend; the two bars,
 * what you keep and the note redraw in place. A new model, setting or platform plays both bars' grow again.
 */
export function Calculator({ list }: { list: CalcModel[] }) {
  const [picked, setPicked] = useState<Picked>(() => {
    const d = pickDefaults(list, { m: 0, set: "", rival: "" });
    return { m: 0, set: d.set.id, rival: d.rival.id };
  });
  const [t, setT] = useState(() => posOf(SPEND_START));
  // The bars render at nothing until the page is hydrated, then grow (the live page draws them after its fetch).
  const grown = useSyncExternalStore(noSubscribe, () => true, () => false);
  const [swaps, setSwaps] = useState(0);
  const themBar = useRef<HTMLElement>(null);
  const usBar = useRef<HTMLElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const refocus = useRef<{ attr: string; val: string } | null>(null);

  const firstGrow = useRef(false);
  useEffect(() => {
    // data-swap counts the grows, as on the live page (once here, also under StrictMode's second effect run).
    if (firstGrow.current || still()) return;
    firstGrow.current = true;
    for (const bar of [themBar.current, usBar.current]) if (bar) bar.dataset.swap = String(Number(bar.dataset.swap || 0) + 1);
  }, []);
  useLayoutEffect(() => {
    if (swaps) for (const bar of [themBar.current, usBar.current]) replay(bar);
  }, [swaps]);
  useLayoutEffect(() => {
    const f = refocus.current;
    if (!f) return;
    refocus.current = null;
    root.current?.querySelector<HTMLElement>(`[${f.attr}="${CSS.escape(f.val)}"]`)?.focus();
  });

  const { x, set, rival } = pickDefaults(list, picked);

  function choose(next: Partial<Picked>) {
    const d = pickDefaults(list, { ...picked, ...next });
    setPicked({ m: next.m ?? picked.m, set: d.set.id, rival: d.rival.id });
    setSwaps((n) => n + 1);
  }

  // Arrow keys move inside each radio group, as radios do.
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (!ARROWS.includes(e.key)) return;
    const b = (e.target as HTMLElement).closest<HTMLElement>('[role="radio"]');
    if (!b || !b.parentElement) return;
    const group = [...b.parentElement.querySelectorAll<HTMLElement>('[role="radio"]')];
    const back = e.key === "ArrowLeft" || e.key === "ArrowUp";
    const next = group[(group.indexOf(b) + (back ? -1 : 1) + group.length) % group.length];
    e.preventDefault();
    const attr = ATTRS.find((a) => next.hasAttribute(a))!;
    refocus.current = { attr, val: next.getAttribute(attr)! };
    next.click();
  }

  const spend = spendAt(t);
  const ours = (spend * set.ours) / rival.usd;
  const keep = spend - Math.round(ours);
  const pct = Math.floor((1 - set.ours / rival.usd) * 100);
  const w = barWidths(t, set.ours, rival.usd);
  const swapCls = grown ? "" : "is-swap";

  return (
    <div className="vlpr-calc" data-calc="" aria-label="Savings calculator" ref={root} onKeyDown={onKeyDown}>
      <div className="vlpr-calc__head">
        <p className="vlpr-calc__title">What you&apos;d save</p>
        <span className="vla-mono vlpr-calc__live">
          <i aria-hidden="true"></i>Live prices
        </span>
      </div>
      <div className="vlpr-calc__f">
        <p className="vlpr-calc__l" id="vlpr-c-m">
          Model
        </p>
        <div className="vlpr-calc__models" role="radiogroup" aria-labelledby="vlpr-c-m">
          {list.map((c, i) => (
            <button key={i} type="button" role="radio" className="vlpr-mdl" data-cm={i} aria-checked={i === picked.m} onClick={() => choose({ m: i })}>
              <MakerMark company={c.company} />
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="vlpr-calc__f">
        <p className="vlpr-calc__l" id="vlpr-c-r">
          You use now
        </p>
        <div className="vlpr-plats" role="radiogroup" aria-labelledby="vlpr-c-r" data-rivals="">
          {set.rivals.map((r) => (
            <button key={r.id} type="button" role="radio" className="vlpr-plat" data-cr={r.id} aria-checked={r.id === rival.id} onClick={() => choose({ rival: r.id })}>
              <img className="vlpr-logo" src={platLogo(r.id)} alt="" width="20" height="20" loading="lazy" decoding="async" draggable={false} />
              <span>{r.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="vlpr-calc__f">
        <p className="vlpr-calc__l" id="vlpr-c-s">
          Setting
        </p>
        <div className="vlpr-seg" role="radiogroup" aria-labelledby="vlpr-c-s" data-sets="">
          {x.sets.map((s) => (
            <button key={s.id} type="button" role="radio" className="vlpr-seg__b" data-cs={s.id} aria-checked={s.id === set.id} onClick={() => choose({ set: s.id })}>
              {s.label}
            </button>
          ))}
        </div>
      </div>
      <div className="vlpr-calc__f">
        <div className="vlpr-spend">
          <label className="vlpr-calc__l" htmlFor="vlpr-spend">
            Monthly spend
          </label>
          <output className="vlpr-spend__v" htmlFor="vlpr-spend" data-spend-out="">
            {dollars(spend)}
          </output>
        </div>
        <input
          type="range"
          className="vlpr-range"
          id="vlpr-spend"
          min="0"
          max="1000"
          step="1"
          data-spend=""
          aria-describedby="vlpr-spend-ticks"
          value={t}
          onChange={(e) => setT(Number(e.target.value))}
          style={{ "--p": `${t / 10}%` } as CSSProperties}
        />
        <div className="vlpr-range__ticks vla-mono" id="vlpr-spend-ticks">
          <span>$100</span>
          <span>$1K</span>
          <span>$10K</span>
          <span>$100K</span>
        </div>
      </div>
      <div className="vlpr-calc__out" aria-live="polite">
        <div className="vlpr-vs">
          <div className="vlpr-vs__row">
            <span className="vlpr-vs__k">
              <img className="vlpr-logo" data-them-logo="" src={platLogo(rival.id)} alt="" width="20" height="20" draggable={false} />
              <span data-them-k="">{`On ${rival.name}`}</span>
            </span>
            <span className="vlpr-vs__bar">
              <i data-them-bar="" ref={themBar} className={swapCls} style={{ "--w": `${w.them}%` } as CSSProperties}></i>
            </span>
            <span className="vla-mono vlpr-vs__v" data-them-v="">
              {dollars(spend)}
            </span>
          </div>
          <div className="vlpr-vs__row is-us">
            <span className="vlpr-vs__k">
              <img className="vlpr-logo" src={US_MARK} alt="" width="20" height="20" draggable={false} />
              <span>On VidsLab</span>
            </span>
            <span className="vlpr-vs__bar">
              <i data-us-bar="" ref={usBar} className={swapCls} style={{ "--w": `${w.us}%` } as CSSProperties}></i>
            </span>
            <span className="vla-mono vlpr-vs__v" data-us-v="">
              {dollars(ours)}
            </span>
          </div>
        </div>
        <div className="vlpr-keep">
          <div>
            <p className="vlpr-keep__k">You keep</p>
            <p className="vlpr-keep__n">
              <span data-keep="">{dollars(keep)}</span>
              <span className="vlpr-keep__u">/ month</span>
            </p>
          </div>
          <div className="vlpr-keep__side">
            <span className="vlpr-keep__pct" data-pct="">{`${pct}% less`}</span>
            <span className="vla-mono vlpr-keep__yr" data-year="">{`${dollars(keep * 12)} a year`}</span>
          </div>
        </div>
        <p className="vlpr-calc__note" data-note="">
          {`${x.name} at ${set.label}: ${usd(set.ours)} on VidsLab, ${usd(rival.usd)} on ${rival.name}, per ${x.unit}. Same model, same output.`}
        </p>
      </div>
    </div>
  );
}
