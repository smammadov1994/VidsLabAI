"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CAPS, CHUNK, SORTS, type CatalogEntry, type CatalogView, type Group } from "@/lib/catalog";
import { FilterBoxes, passes, type Filters } from "./filter-boxes";
import { SearchIcon } from "./icons";
import { ModelCard } from "./model-card";
import { ModelDialog } from "./model-dialog";
import { SortSelect } from "./sort-select";
import { withBase } from "@/lib/base-path";

const TAB_KEY = "vidslab_models_tab";
const store = {
  get: (k: string) => {
    try {
      return window.localStorage.getItem(k) || "";
    } catch {
      return "";
    }
  },
  set: (k: string, v: string) => {
    try {
      window.localStorage.setItem(k, v);
    } catch {}
  },
};
/** Old model ids still reach today's model (shell.js OLD_MODEL_IDS). */
const OLD_MODEL_IDS: Record<string, string> = { "ugc-video-1": "vidslab-video-flash", "vidslab-image-cartoon": "seedream-5.5" };
const nowId = (id: string) => (Object.hasOwn(OLD_MODEL_IDS, id) ? OLD_MODEL_IDS[id] : id);

type State = Filters & { sort: string; more: boolean };

function sortRows(list: CatalogEntry[], sort: string) {
  const byOrder = (a: CatalogEntry, b: CatalogEntry) => a.i - b.i;
  const price = (e: CatalogEntry) => e.price ?? Infinity;
  if (sort === "price-asc") return list.sort((a, b) => (price(a) === price(b) ? byOrder(a, b) : price(a) - price(b)));
  if (sort === "name") return list.sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true }));
  if (sort === "newest") return list.sort((a, b) => (a.when !== null && b.when !== null && a.when !== b.when ? b.when - a.when : b.i - a.i));
  // Featured, and (as on the live market) "Price high to low", which its sort has no branch for.
  return list.sort((a, b) => Number(b.featured) - Number(a.featured) || byOrder(a, b));
}

function listQuery(st: State) {
  const q = new URLSearchParams();
  q.set("type", st.type);
  if (st.q.trim()) q.set("q", st.q.trim());
  if (st.sort !== "featured") q.set("sort", st.sort);
  if (st.caps.length) q.set("cap", st.caps.join(","));
  if (st.makers.length) q.set("maker", st.makers.join(","));
  return `?${q.toString()}`;
}

type Open = { e: CatalogEntry; back: string; list: string; detail: string };

/**
 * The model market (/models, models.js `market`): type tabs, search, sort, the Capability and Provider boxes and a grid
 * of cards drawn in chunks of 24 as the sentinel nears. The state lives in the address (?type, q, sort, cap, maker).
 * On /models/<maker>/<model> (`modelId`) the same market sits behind that model's preview.
 */
export function ModelsCatalog({ view, modelId }: { view: CatalogView; modelId?: string }) {
  const { entries, tabs, makers } = view;
  const tabRows = useMemo(() => Object.fromEntries(tabs.map(([k]) => [k, entries.filter((e) => e.g === k)])) as Record<Group, CatalogEntry[]>, [entries, tabs]);
  const defaultType: Group = tabs.some(([k]) => k === "video") ? "video" : tabs[0][0];

  const [st, setSt] = useState<State>({ type: defaultType, q: "", sort: "featured", caps: [], makers: [], more: false });
  const [qInput, setQInput] = useState("");
  // The live page redraws the boxes and the grid from scratch on each change (new elements: focus drops, stills fade
  // in again); these keys do the same.
  const [boxesKey, setBoxesKey] = useState(0);
  const [gridKey, setGridKey] = useState(0);
  const [shown, setShown] = useState(CHUNK);
  const [open, setOpen] = useState<Open | null>(null);
  const sentinel = useRef<HTMLDivElement>(null);
  const tabsEl = useRef<HTMLDivElement>(null);
  const qTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const stRef = useRef(st);
  useEffect(() => {
    stRef.current = st;
  });

  const list = useMemo(() => sortRows(tabRows[st.type].filter((e) => passes(e, st, null)), st.sort), [tabRows, st]);

  /** Keeps only the choices the tab has. */
  const prune = (s: State): State => {
    const caps = new Set(CAPS[s.type].map(([k]) => k));
    const mk = new Set(makers[s.type].map((m) => m.slug));
    return { ...s, caps: s.caps.filter((k) => caps.has(k)), makers: s.makers.filter((k) => mk.has(k)) };
  };
  const paint = (next: State, what: { boxes?: boolean; grid?: boolean }) => {
    setSt(next);
    if (what.boxes) {
      // The redrawn boxes take the focus away, as on the live page; letting go of it first keeps Chrome from
      // scrolling to follow the button that had it.
      const a = document.activeElement;
      if (a instanceof HTMLElement && a.closest(".vlmk-boxes")) a.blur();
      setBoxesKey((k) => k + 1);
    }
    if (what.grid) {
      setGridKey((k) => k + 1);
      setShown(CHUNK);
    }
  };

  function openModel(e: CatalogEntry, back = "") {
    const at = new URL(location.href);
    at.searchParams.delete("model");
    const list = at.pathname + at.search + at.hash;
    // A text model's address is the docs, not this preview: the list keeps its own.
    const detail = e.isText ? list : e.href;
    if (!back) history.replaceState(history.state, "", detail);
    setOpen({ e, back, list, detail });
  }
  function closed() {
    const o = open;
    setOpen(null);
    if (!o) return;
    // A model page's preview closes to the market by loading it afresh, as the live page does (location.replace); a
    // client navigation would also leave the model page's tree mounted, hidden, beside the new one.
    if (o.back) location.replace(withBase(o.back));
    else if (location.pathname === withBase(o.detail)) history.replaceState(history.state, "", o.list);
  }

  // First paint in the browser: the address (and the remembered tab) decide the state, before anything shows.
  useLayoutEffect(() => {
    const sp = new URLSearchParams(location.search);
    const want = sp.get("type") || sp.get("kind") || store.get(TAB_KEY);
    const sort = sp.get("sort") || "";
    const split = (v: string | null) => [...new Set((v || "").split(",").map((s) => s.trim()).filter(Boolean))];
    const next = prune({
      type: tabs.some(([k]) => k === want) ? (want as Group) : defaultType,
      q: (sp.get("q") || "").slice(0, 80),
      sort: SORTS.some(([k]) => k === sort) ? sort : "featured",
      caps: split(sp.get("cap")),
      makers: split(sp.get("maker")),
      more: false,
    });
    store.set(TAB_KEY, next.type);
    if (next.type !== st.type || next.q || next.sort !== "featured" || next.caps.length || next.makers.length) {
      // The server drew the default market; the address only exists here. A layout effect re-renders before paint.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQInput(next.q);
      paint(next, { boxes: true, grid: true });
    }
    if (!modelId) history.replaceState(history.state, "", location.pathname + listQuery(next));
    const asked = modelId || nowId(sp.get("model") || "");
    const row = asked && entries.find((e) => e.id === asked);
    if (row) openModel(row, modelId ? "/models" + listQuery(next) : "");
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Every later change keeps the address in step (the list's own address; a model page keeps its own).
  const firstSync = useRef(true);
  useEffect(() => {
    if (firstSync.current) {
      firstSync.current = false;
      return;
    }
    if (!modelId) history.replaceState(history.state, "", location.pathname + listQuery(st));
  }, [st.type, st.q, st.sort, st.caps, st.makers]); // eslint-disable-line react-hooks/exhaustive-deps

  // The next chunk of cards as the sentinel comes within 1400px; still in range after it (a tall window): the next.
  useEffect(() => {
    const el = sentinel.current;
    if (!el || shown >= list.length) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((x) => x.isIntersecting)) setShown((s) => s + CHUNK);
      },
      { rootMargin: "1400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [list, shown, gridKey]);

  const toggle = (arr: string[], k: string) => (arr.includes(k) ? arr.filter((x) => x !== k) : [...arr, k]);
  const setTab = (k: Group) => {
    if (k === st.type) return;
    store.set(TAB_KEY, k);
    paint(prune({ ...st, type: k, more: false }), { boxes: true, grid: true });
  };
  const clear = (all: boolean) => {
    if (all) {
      setQInput("");
      clearTimeout(qTimer.current);
    }
    paint({ ...st, caps: [], makers: [], q: all ? "" : st.q }, { boxes: true, grid: true });
  };

  const onTabsKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const i = tabs.findIndex(([k]) => k === st.type);
    const [next] = tabs[(i + step + tabs.length) % tabs.length];
    setTab(next);
    tabsEl.current?.querySelector<HTMLButtonElement>(`[data-mk-tab="${next}"]`)?.focus();
  };

  // A card opens its model's preview; a new-tab click still follows the link.
  const onCard = (ev: React.MouseEvent<HTMLAnchorElement>, e: CatalogEntry) => {
    if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    ev.preventDefault();
    openModel(e);
  };

  const n = Math.min(shown, list.length);
  const tabLabel = tabs.find(([k]) => k === st.type)?.[1] ?? "";
  return (
    <div className="vlmk">
      <header className="vlmk-head">
        <h1 className="vlmk-title">
          One API for
          <br />
          Every AI Model
        </h1>
        <p className="vlmk-lede">
          <span className="vla-mono vlmk-lede__n">{entries.length}</span>
          {` ${tabRows.text?.length ? "video, image, audio and text" : "video, image and audio"} models behind one API, each at the lowest price.`}
        </p>
      </header>
      <div className="vlmk-bar">
        <div ref={tabsEl} className="vlmk-tabs" role="tablist" aria-label="Model type" onKeyDown={onTabsKey}>
          {tabs.map(([k, l]) => (
            <button key={k} type="button" role="tab" className="vlmk-tab" data-mk-tab={k} aria-selected={k === st.type} tabIndex={k === st.type ? 0 : -1} onClick={() => setTab(k)}>
              {l}
            </button>
          ))}
        </div>
        <label className="vlmk-search">
          <SearchIcon />
          <input
            type="search"
            className="vlmk-search__input"
            placeholder="Search models..."
            aria-label="Search models"
            data-mk-q=""
            value={qInput}
            autoComplete="off"
            spellCheck="false"
            onChange={(ev) => {
              const v = ev.target.value;
              setQInput(v);
              clearTimeout(qTimer.current);
              qTimer.current = setTimeout(() => paint({ ...stRef.current, q: v.slice(0, 80) }, { boxes: true, grid: true }), 120);
            }}
          />
        </label>
        <SortSelect
          id="vls-s1"
          className="vla-select vlmk-sort"
          label="Sort"
          selectProps={{ "data-mk-sort": "" }}
          value={st.sort}
          options={SORTS}
          onChange={(v) => paint({ ...st, sort: SORTS.some(([k]) => k === v) ? v : "featured" }, { grid: true })}
        />
      </div>
      <div className="vlmk-boxes" data-mk-boxes="">
        <FilterBoxes
          key={boxesKey}
          tab={tabRows[st.type]}
          tabLabel={tabLabel}
          makers={makers[st.type]}
          filters={st}
          more={st.more}
          onCap={(k) => paint({ ...st, caps: toggle(st.caps, k) }, { boxes: true, grid: true })}
          onMaker={(k) => paint({ ...st, makers: toggle(st.makers, k) }, { boxes: true, grid: true })}
          onClear={() => clear(false)}
          onMore={() => paint({ ...st, more: !st.more }, { boxes: true })}
        />
      </div>
      <div className="vlmk-grid" data-mk-grid="">
        {list.length ? (
          list.slice(0, n).map((e) => <ModelCard key={`${gridKey}:${e.id}`} e={e} onOpen={onCard} />)
        ) : (
          <div className="vlmk-none">
            <p>No models match</p>
            <button type="button" className="vla-btn vla-btn--sm" data-mk-clear="all" onClick={() => clear(true)}>
              Clear
            </button>
          </div>
        )}
      </div>
      <div ref={sentinel} className="vlmk-sentinel" data-mk-sentinel="" hidden={n >= list.length} />
      {open && <ModelDialog key={open.e.id} e={open.e} onClosed={closed} />}
    </div>
  );
}
