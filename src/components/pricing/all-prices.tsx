"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { GROUPS, groupOf, matches, type CatalogModel, type Group } from "@/lib/pricing";
import { IconSearch } from "./icons";
import { PriceRow } from "./price-row";
import { Kicker } from "./kicker";

type Type = Group | "all";
const TABS: [Type, string][] = [["all", "All"], ...GROUPS];
const isType = (v: string | null): v is Group => GROUPS.some(([k]) => k === v);
const noSubscribe = () => () => {};

/**
 * Every model's price: a search (name, id or maker; 120ms after typing) and the type tabs, both kept in the address
 * (?type=video&q=...), then one table per type.
 *
 * Plain buttons, not a Radix Tabs: the live tabs are a role=tablist of .vla-tab buttons that all stay in the tab order,
 * with no tab panels; Radix adds a wrapper, roving tabindex and panel ids the page does not have.
 */
export function AllPrices({ models }: { models: CatalogModel[] }) {
  // The address as the page opened with it (null while rendering on the server and hydrating): the live page reads
  // ?type= and ?q= when it draws. What the visitor picks afterwards overrides it.
  const [opened] = useState(() => ({ search: null as string | null }));
  const search = useSyncExternalStore(
    noSubscribe,
    () => (opened.search ??= location.search),
    () => null,
  );
  const start = new URLSearchParams(search ?? "");
  const startType = start.get("type");
  const [picked, setPicked] = useState<Type | null>(null);
  const [typed, setTyped] = useState<string | null>(null);
  const type: Type = picked ?? (isType(startType) ? startType : "all");
  const startQ = (start.get("q") || "").slice(0, 80);
  const q = typed ?? startQ;
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Keep the address in step (the live page rewrites it on every draw, so other parameters drop).
  useEffect(() => {
    if (search === null) return;
    const qs = new URLSearchParams();
    if (type !== "all") qs.set("type", type);
    if (q.trim()) qs.set("q", q.trim());
    const s = qs.toString();
    history.replaceState(history.state, "", `${location.pathname}${s ? `?${s}` : ""}${location.hash}`);
  }, [search, type, q]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const count = (t: Type) => (t === "all" ? models.length : models.filter((m) => groupOf(m) === t).length);
  const needle = q.trim().toLowerCase();
  const groups = GROUPS.filter(([k]) => type === "all" || type === k)
    .map(([k, l]) => ({ k, l, list: models.filter((m) => groupOf(m) === k && matches(m, needle)) }))
    .filter((g) => g.list.length);

  return (
    <section className="vlpr-all" aria-labelledby="vlpr-all-h">
      <div className="vlpr-sec__head">
        <Kicker n="04" label="All prices" />
        <h2 className="vlpr-sec__h" id="vlpr-all-h">
          Every model&apos;s price
        </h2>
      </div>
      <div className="vlpr-bar">
        <label className="vlmk-search">
          <IconSearch />
          <input
            type="search"
            className="vlmk-search__input"
            placeholder="Search by name, id or maker"
            aria-label="Search prices"
            data-q=""
            defaultValue={startQ}
            autoComplete="off"
            spellCheck={false}
            onInput={(e) => {
              const v = e.currentTarget.value;
              clearTimeout(timer.current);
              timer.current = setTimeout(() => setTyped(v.slice(0, 80)), 120);
            }}
          />
        </label>
        <div className="vla-tabs vlpr-tabs" role="tablist" aria-label="Model type">
          {TABS.filter(([k]) => count(k)).map(([k, l]) => (
            <button key={k} type="button" role="tab" className="vla-tab" data-type={k} aria-selected={type === k} onClick={() => setPicked(k)}>
              {l}
            </button>
          ))}
        </div>
      </div>
      <div data-groups="">
        {groups.length ? (
          groups.map(({ k, l, list }) => (
            <section key={k} className="vlpr-group" aria-labelledby={`vlpr-h-${k}`}>
              <div className="vlpr-group__head">
                <h3 className="vla-h2" id={`vlpr-h-${k}`}>
                  {l}
                </h3>
                <span className="vla-mono vla-muted">{list.length}</span>
              </div>
              <div className="vla-card vlpr-card">
                <table className="vla-table vlpr-table">
                  <thead>
                    <tr>
                      <th scope="col">Model</th>
                      <th scope="col">Maker</th>
                      <th scope="col">Unit</th>
                      <th scope="col">Prices</th>
                      <th scope="col">From</th>
                    </tr>
                  </thead>
                  <tbody>
                    {list.map((m) => (
                      <PriceRow key={m.id} m={m} />
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))
        ) : (
          <div className="vla-empty">No models match.</div>
        )}
      </div>
    </section>
  );
}
