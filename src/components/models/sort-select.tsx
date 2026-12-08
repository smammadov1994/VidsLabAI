"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronIcon, TickIcon } from "./icons";

/**
 * The live site's own dropdown (api-platform/select.js) for one <select>: the native select stays in the page, hidden,
 * and holds the value; a button in its place shows the choice and opens a listbox appended to <body> (or to the
 * <dialog> it sits in), fixed under the button or above it when there is no room.
 * Keyboard: Enter, Space, ArrowUp/Down open; arrows, Home, End, PageUp/PageDown and typing move; Enter or Space picks;
 * Escape closes (focus back on the button); Tab closes.
 *
 * Plain React rather than Radix Select: Radix renders its list inside a transformed positioning wrapper with a
 * viewport element between list and options, and no hidden native select carrying the original classes, so the live
 * `.vls-pop` (position: fixed from CSS variables) and `.vls-native` rules could not apply.
 */
export function SortSelect({
  id,
  className,
  label,
  value,
  options,
  onChange,
  selectProps,
}: {
  id: string;
  className: string;
  label: string;
  value: string;
  options: [string, string][];
  onChange: (v: string) => void;
  selectProps?: Record<string, string>;
}) {
  const btn = useRef<HTMLButtonElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [host, setHost] = useState<Element | null>(null);
  const typed = useRef({ s: "", at: 0 });
  const selected = Math.max(0, options.findIndex(([k]) => k === value));
  const listId = `${id}-vls-list`;

  const show = () => {
    setHost(btn.current?.closest("dialog") || document.body);
    setActive(selected);
    setOpen(true);
  };
  const close = (focusBack: boolean) => {
    setOpen(false);
    if (focusBack) btn.current?.focus({ preventScroll: true });
  };
  const pick = (i: number) => {
    close(true);
    if (i !== selected) onChange(options[i][0]);
  };

  // Where the list goes: under the button, or above it when there is less room below.
  const place = () => {
    const p = pop.current;
    const b = btn.current;
    if (!p || !b) return;
    const r = b.getBoundingClientRect();
    const vw = window.innerWidth || document.documentElement.clientWidth;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const width = Math.min(Math.max(r.width, 180), vw - 16);
    const below = vh - r.bottom - 8;
    const above = r.top - 8;
    const want = Math.min(p.scrollHeight || 320, 320);
    const up = below < Math.min(want, 200) && above > below;
    const room = Math.max(120, Math.min(320, (up ? above : below) - 6));
    p.style.setProperty("--vls-x", `${Math.round(Math.min(Math.max(8, r.left), vw - width - 8))}px`);
    p.style.setProperty("--vls-y", `${Math.round(up ? Math.max(8, r.top - 6 - Math.min(want, room)) : r.bottom + 6)}px`);
    p.style.setProperty("--vls-w", `${Math.round(width)}px`);
    p.style.setProperty("--vls-h", `${Math.round(room)}px`);
    p.classList.toggle("is-up", up);
  };

  useLayoutEffect(() => {
    if (!open) return;
    place();
    pop.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (open) pop.current?.querySelector(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!pop.current?.contains(t) && !btn.current?.contains(t)) close(false);
    };
    const onFocus = (e: FocusEvent) => {
      const t = e.target as Node;
      if (!pop.current?.contains(t) && t !== btn.current) close(false);
    };
    const onScroll = (e: Event) => {
      if (!pop.current?.contains(e.target as Node)) place();
    };
    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("focusin", onFocus);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("focusin", onFocus);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [open]);

  const onListKey = (e: React.KeyboardEvent) => {
    const k = e.key;
    const last = options.length - 1;
    if (k === "ArrowDown") setActive((a) => Math.min(last, a + 1));
    else if (k === "ArrowUp") setActive((a) => Math.max(0, a - 1));
    else if (k === "Home") setActive(0);
    else if (k === "End") setActive(last);
    else if (k === "PageDown") setActive((a) => Math.min(last, a + 5));
    else if (k === "PageUp") setActive((a) => Math.max(0, a - 5));
    else if (k === "Enter" || k === " ") pick(active);
    else if (k === "Escape") close(true);
    else if (k === "Tab") return close(false);
    else if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      // Typing a name goes to the first option that starts with it.
      const now = Date.now();
      typed.current = { s: (now - typed.current.at < 700 ? typed.current.s : "") + k.toLowerCase(), at: now };
      const hit = options.findIndex(([, l]) => l.trim().toLowerCase().startsWith(typed.current.s));
      if (hit >= 0) setActive(hit);
    } else return;
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <>
      <select
        className={`${className} vls-native`}
        aria-label={label}
        {...selectProps}
        id={id}
        tabIndex={-1}
        aria-hidden="true"
        data-vls="1"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => btn.current?.focus()}
      >
        {options.map(([k, l]) => (
          <option key={k} value={k}>
            {l}
          </option>
        ))}
      </select>
      <button
        ref={btn}
        type="button"
        id={`${id}-vls`}
        className={`${className} vls__btn`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        aria-controls={open ? listId : undefined}
        onClick={() => (open ? close(true) : show())}
        onKeyDown={(e) => {
          if (open) return onListKey(e);
          if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            show();
          }
        }}
      >
        <span className="vls__v">{options[selected]?.[1] ?? ""}</span>
        <ChevronIcon />
      </button>
      {open &&
        host &&
        createPortal(
          <div
            ref={pop}
            className="vls-pop"
            id={listId}
            role="listbox"
            tabIndex={-1}
            aria-labelledby={`${id}-vls`}
            aria-activedescendant={`${listId}-${active}`}
            onKeyDown={onListKey}
            onClick={(e) => {
              const opt = (e.target as Element).closest?.(".vls-opt") as HTMLElement | null;
              if (opt) {
                e.preventDefault();
                pick(Number(opt.dataset.i));
              }
            }}
            onPointerMove={(e) => {
              const opt = (e.target as Element).closest?.(".vls-opt") as HTMLElement | null;
              if (opt && Number(opt.dataset.i) !== active) setActive(Number(opt.dataset.i));
            }}
          >
            {options.map(([k, l], i) => (
              <div key={k} className={`vls-opt${i === active ? " is-active" : ""}`} role="option" id={`${listId}-${i}`} data-i={i} aria-selected={i === selected}>
                <span className="vls-opt__t">{l}</span>
                {i === selected && <TickIcon />}
              </div>
            ))}
          </div>,
          host,
        )}
    </>
  );
}
