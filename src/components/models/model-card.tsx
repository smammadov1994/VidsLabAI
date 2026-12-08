"use client";
/* eslint-disable @next/next/no-img-element -- the live markup is plain <img> (marks, and blank stand-ins for photos) */

import { useEffect, useRef, useState } from "react";
import { TYPE_LABEL, mediaPlaceholder, type CatalogEntry, type PriceView } from "@/lib/catalog";
import { ModelGlyph } from "./icons";

/** A maker's mark in a quiet tile: its real mark, or the neutral model glyph (models.js makerMark). */
export function MakerMark({ src, cls }: { src: string; cls: string }) {
  if (!src)
    return (
      <span className={`vlmk-logo ${cls} vlmk-logo--generic`} aria-hidden="true">
        <ModelGlyph />
      </span>
    );
  return (
    <span className={`vlmk-logo ${cls}`} aria-hidden="true">
      <img src={src} alt="" width="24" height="24" loading="lazy" decoding="async" draggable="false" />
    </span>
  );
}

/** "from $0.06 / second" and the Save badge (models.js priceHtml): the card and the pop-up share it. */
export function Price({ v }: { v: PriceView }) {
  if (v.t === "request")
    return (
      <span className="vlmk-price">
        <span className="vlmk-price__unit">Price on request</span>
      </span>
    );
  if (v.t === "text")
    return (
      <span className="vlmk-price">
        <strong className="vla-mono">{v.input}</strong>
        <span className="vlmk-price__unit">{" in, "}</span>
        <strong className="vla-mono">{v.output}</strong>
        <span className="vlmk-price__unit">{" out / 1M tokens"}</span>
      </span>
    );
  return (
    <>
      <span className="vlmk-price">
        {v.from && <span className="vlmk-price__unit">{"from "}</span>}
        {v.was && (
          <s className="vla-mono vlmk-was" title="List price">
            {v.was}
          </s>
        )}
        <strong className="vla-mono">{v.usd}</strong>
        <span className="vlmk-price__unit">{` / ${v.unit}`}</span>
      </span>
      {v.off !== null ? (
        <span className="vlmk-save vlmk-save--off">{`${v.off}% off`}</span>
      ) : v.save ? (
        <span className="vlmk-save" title={v.save.label ?? undefined} aria-label={v.save.label ?? undefined}>
          {v.save.text}
        </span>
      ) : null}
    </>
  );
}

/**
 * One model as a card (models.js cardHtml): its still over the maker's mark, its type, name and maker, one line of what
 * it does, its price and "View model". The whole card is the link; a plain click opens the preview instead (the parent).
 */
export function ModelCard({ e, onOpen }: { e: CatalogEntry; onOpen: (ev: React.MouseEvent<HTMLAnchorElement>, e: CatalogEntry) => void }) {
  const media = useRef<HTMLSpanElement>(null);
  // A picture that loads (the mark or the still) shows the media; one that fails hides the still (is-loaded / is-broken).
  const [state, setState] = useState({ loaded: false, broken: false });
  const onLoad = () => setState((s) => (s.loaded ? s : { ...s, loaded: true }));
  const onError = () => setState((s) => (s.broken ? s : { ...s, broken: true }));
  useEffect(() => {
    // Pictures that finished before hydration fired their load event before React was listening.
    for (const img of media.current?.querySelectorAll("img") ?? []) {
      if (img.complete && img.naturalWidth > 0) onLoad();
      else if (img.complete && img.getAttribute("src")) onError();
    }
  }, []);
  const desc = e.description.split(" · ")[0];
  const external = e.isText;
  return (
    <a
      className="vlmk-card"
      href={e.href}
      data-model={e.id}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
      onClick={(ev) => onOpen(ev, e)}
    >
      <span ref={media} className={`vlmk-card__media${state.loaded ? " is-loaded" : ""}${state.broken ? " is-broken" : ""}`}>
        <span className="vlmk-card__ph">
          {e.logo ? (
            <span className="vlmk-logo vlmk-logo--card" aria-hidden="true">
              <img src={e.logo} alt="" width="24" height="24" loading="lazy" decoding="async" draggable="false" onLoad={onLoad} onError={onError} />
            </span>
          ) : (
            <MakerMark src="" cls="vlmk-logo--card" />
          )}
        </span>
        {e.still && <img src={mediaPlaceholder(e.still.w, e.still.h)} alt="" loading="lazy" decoding="async" data-media-slot={e.still.src} onLoad={onLoad} onError={onError} />}
        <span className="vla-chip vlmk-type">{TYPE_LABEL[e.g]}</span>
      </span>
      <span className="vlmk-card__body">
        <span className="vlmk-card__name">
          <span className="vlmk-card__title">{e.name}</span>
          {e.maker && <span className="vlmk-card__maker">{e.maker}</span>}
        </span>
        {desc && <span className="vlmk-card__desc">{desc}</span>}
        <span className="vlmk-card__price">
          <Price v={e.priceView} />
        </span>
      </span>
      <span className="vlmk-card__go">View model</span>
    </a>
  );
}
