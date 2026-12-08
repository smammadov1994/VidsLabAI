"use client";

import { useState } from "react";
import { STATES, type StatusKey, type StatusRow } from "./status-data";

/*
 * /status (live: api-platform/pages/status.js): the summary line, three count cards, the filter tabs and the table.
 * The tabs are the app's own `.vla-tabs` buttons (role="tab"), not a Radix Tabs: the live page has no tab panels, the
 * one table is repainted per filter, and the button DOM has to stay exactly as drawn.
 */

type Filter = "all" | Exclude<StatusKey, "unknown">;
const FILTERS: [Filter, string][] = [
  ["all", "All"],
  ["operational", "Operational"],
  ["degraded", "Degraded"],
  ["down", "Down"],
];
const COUNTED = ["operational", "degraded", "down"] as const;

// shell.js MODEL_GLYPH: the neutral cube for a maker whose mark the site does not hold.
function GenericMaker() {
  return (
    <span className="vla-maker vla-maker--18 vla-maker--generic" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" focusable="false" aria-hidden="true">
        <path d="M12 3.5l7.5 4.2v8.6L12 20.5l-7.5-4.2V7.7L12 3.5z" />
        <path d="M4.5 7.7L12 12l7.5-4.3M12 12v8.5" />
      </svg>
    </span>
  );
}

function Row({ row }: { row: StatusRow }) {
  const s = row.status === "unknown" ? { label: "Unknown", chip: "" } : STATES[row.status];
  return (
    <tr>
      <td>
        <a className="vls-model" href={row.href}>
          {row.logo === "generic" ? (
            <GenericMaker />
          ) : row.logo ? (
            <img className="vla-maker vla-maker--18" src={row.logo} alt="" width="18" height="18" loading="lazy" decoding="async" draggable="false" />
          ) : null}
          <span>{row.name}</span>
        </a>
      </td>
      <td className="vls-kind">{row.kind}</td>
      <td className="vls-state">
        <span className={`vla-chip ${s.chip}`}>{s.label}</span>
      </td>
    </tr>
  );
}

export function StatusView({ rows }: { rows: StatusRow[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const count = (k: StatusKey) => rows.filter((x) => x.status === k).length;
  const ok = count("operational");
  const sum = !rows.length
    ? "No models to show yet."
    : ok === rows.length
      ? `All ${rows.length} models are taking requests.`
      : `${ok} of ${rows.length} models are taking requests now.`;
  const shown = filter === "all" ? rows : rows.filter((x) => x.status === filter);

  return (
    <>
      <header className="vls-head">
        <h1 className="vla-h1">Status</h1>
        <p className="vla-sub" data-sum="">
          {sum}
        </p>
      </header>
      <div data-body="">
        {rows.length ? (
          <>
            <section className="vls-counts" aria-label="Summary">
              {COUNTED.map((k) => (
                <div key={k} className={`vla-card vls-count vls-count--${k}`}>
                  <span className="vla-k">{STATES[k].label}</span>
                  <span className="vls-count__n">{count(k)}</span>
                </div>
              ))}
            </section>
            <div className="vls-bar">
              <div className="vla-tabs" role="tablist" aria-label="Filter">
                {FILTERS.map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    className={`vla-tab${id === filter ? " is-on" : ""}`}
                    aria-selected={id === filter}
                    data-f={id}
                    onClick={() => setFilter(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <section className="vla-card vls-list" aria-label="Models">
              <table className="vla-table vls-table">
                <thead>
                  <tr>
                    <th scope="col">Model</th>
                    <th scope="col" className="vls-kind">
                      Type
                    </th>
                    <th scope="col" className="vls-state">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody data-rows="">
                  {shown.length ? (
                    shown.map((row) => <Row key={row.id} row={row} />)
                  ) : (
                    <tr>
                      <td colSpan={3} className="vls-none">
                        No models in this state.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </section>
          </>
        ) : null}
      </div>
    </>
  );
}
