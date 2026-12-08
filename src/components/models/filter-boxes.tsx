"use client";

import { CAPS, makerSrc, type CatalogEntry, type Group, type MakerEntry } from "@/lib/catalog";
import { CheckIcon } from "./icons";
import { MakerMark } from "./model-card";

export type Filters = { type: Group; q: string; caps: string[]; makers: string[] };

/** A model passes the search and the Capability and Provider choices (`skip` leaves one group out, for its counts). */
export function passes(e: CatalogEntry, f: Filters, skip: "cap" | "maker" | null) {
  const q = f.q.trim().toLowerCase();
  if (q && !e.hay.includes(q)) return false;
  if (skip !== "cap" && f.caps.length && !e.caps.some((c) => f.caps.includes(c))) return false;
  if (skip !== "maker" && f.makers.length && !f.makers.includes(e.slug)) return false;
  return true;
}

function Opt({ attr, value, label, n, on, lead, onToggle }: { attr: "data-mk-cap" | "data-mk-maker"; value: string; label: string; n: number; on: boolean; lead?: React.ReactNode; onToggle: () => void }) {
  const dead = !on && !n;
  return (
    <button
      type="button"
      className={`vlmk-opt${dead ? " is-empty" : ""}`}
      role="checkbox"
      aria-checked={on}
      aria-disabled={dead ? "true" : undefined}
      {...{ [attr]: value }}
      onClick={() => !dead && onToggle()}
    >
      <span className="vlmk-opt__box">{on && <CheckIcon />}</span>
      {lead}
      <span className="vlmk-opt__label">{label}</span>
      <span className="vlmk-opt__n vla-mono">{n}</span>
    </button>
  );
}

/** The Capability and Provider boxes (models.js paintBoxes), with live counts and the More/Less toggle. */
export function FilterBoxes({
  tab,
  tabLabel,
  makers,
  filters,
  more,
  onCap,
  onMaker,
  onClear,
  onMore,
}: {
  tab: CatalogEntry[];
  tabLabel: string;
  makers: MakerEntry[];
  filters: Filters;
  more: boolean;
  onCap: (k: string) => void;
  onMaker: (k: string) => void;
  onClear: () => void;
  onMore: () => void;
}) {
  const capDefs = CAPS[filters.type].filter(([k]) => tab.some((e) => e.caps.includes(k)));
  const capPool = tab.filter((e) => passes(e, filters, "cap"));
  const counts = new Map<string, number>();
  for (const e of tab) if (passes(e, filters, "maker")) counts.set(e.slug, (counts.get(e.slug) || 0) + 1);
  const any = filters.caps.length || filters.makers.length;
  return (
    <>
      <section className="vlmk-box vlmk-box--cap" aria-label="Capability">
        <div className="vlmk-box__head">
          <h2 className="vlmk-box__title">Capability</h2>
          <span className="vlmk-box__sub">{tabLabel}</span>
        </div>
        <div className="vlmk-opts vlmk-opts--cap">
          {capDefs.map(([k, l]) => (
            <Opt key={k} attr="data-mk-cap" value={k} label={l} n={capPool.filter((e) => e.caps.includes(k)).length} on={filters.caps.includes(k)} onToggle={() => onCap(k)} />
          ))}
        </div>
      </section>
      <section className="vlmk-box vlmk-box--maker" aria-label="Provider">
        <div className="vlmk-box__head">
          <h2 className="vlmk-box__title">Provider</h2>
          <span className="vlmk-box__sub vla-mono">{makers.length}</span>
          {any ? (
            <button type="button" className="vlmk-clear" data-mk-clear="1" onClick={onClear}>
              Clear
            </button>
          ) : null}
        </div>
        <div className={`vlmk-opts vlmk-opts--maker${more ? " is-open" : ""}`}>
          {makers.map((mk) => (
            <Opt
              key={mk.slug}
              attr="data-mk-maker"
              value={mk.slug}
              label={mk.name}
              n={counts.get(mk.slug) || 0}
              on={filters.makers.includes(mk.slug)}
              lead={<MakerMark src={makerSrc(mk.company)} cls="vlmk-logo--sm" />}
              onToggle={() => onMaker(mk.slug)}
            />
          ))}
        </div>
        {makers.length > 6 && (
          <button type="button" className="vlmk-morebtn" data-mk-more-makers="1" aria-expanded={more} onClick={onMore}>
            {more ? "Less" : "More"}
          </button>
        )}
      </section>
    </>
  );
}
