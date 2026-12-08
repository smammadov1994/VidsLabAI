"use client";
/* eslint-disable @next/next/no-img-element -- the live markup is plain <img> (marks, and blank stand-ins for photos) */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { TYPE_LABEL, apiCallOf, mediaPlaceholder, tryHrefOf, type CatalogEntry } from "@/lib/catalog";
import { CloseIcon, CopiedIcon } from "./icons";
import { Price } from "./model-card";

/** The shell's plain toast (shell.js toast): one white pill at the bottom, gone after 2.6 s. */
let toastTimer: ReturnType<typeof setTimeout> | undefined;
function toast(msg: string) {
  let el = document.querySelector<HTMLDivElement>(".vla-toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "vla-toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.hidden = true), 2600);
}

/**
 * A model's preview (models.js openModel + shell.js dialog): a modal <dialog> appended to <body>, opened with
 * showModal(); Esc, a click on the backdrop or the × close it, and it leaves the page when closed.
 *
 * A native <dialog> rather than the shadcn/Radix Dialog: the live CSS styles `.vla-dialog` as a top-layer modal
 * dialog (UA `dialog:modal` centring, `.vla-dialog::backdrop`), which a Radix portal <div> cannot get.
 */
export function ModelDialog({ e, onClosed }: { e: CatalogEntry; onClosed: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const flash = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const closed = useRef(onClosed);
  useEffect(() => {
    closed.current = onClosed;
  });

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => closed.current();
    d.addEventListener("close", onClose);
    if (!d.open) d.showModal();
    // Focus starts on the pop-up itself, so no ring sits around the close button the moment it opens.
    d.focus();
    return () => {
      d.removeEventListener("close", onClose);
      clearTimeout(flash.current);
    };
  }, []);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(apiCallOf(e.id, e.isText));
      ok = true;
    } catch {}
    if (!ok) return toast("Copy did not work in this browser.");
    setCopied(true);
    clearTimeout(flash.current);
    flash.current = setTimeout(() => setCopied(false), 1800);
  };

  const kind = TYPE_LABEL[e.g] || "";
  const by = [e.maker, kind].filter(Boolean).join(" · ");
  return createPortal(
    <dialog
      ref={ref}
      className="vla-dialog vla-dialog--wide vlmk-pop-dlg"
      aria-label={e.name}
      tabIndex={-1}
      onClick={(ev) => {
        const t = ev.target as Element;
        if (t === ref.current || t.closest?.("[data-close]")) ref.current?.close();
      }}
    >
      <div className="vla-dialog__box">
        <div className="vlmk-pop">
          <button type="button" className="vlmk-pop__x" data-close="" aria-label="Close">
            <CloseIcon />
          </button>
          {(e.video || e.still) && (
            <div className="vlmk-pop__media">
              {e.video ? (
                <video autoPlay muted loop playsInline aria-hidden="true" data-media-slot={e.video} />
              ) : (
                <img src={mediaPlaceholder(e.still!.w, e.still!.h)} alt="" data-media-slot={e.still!.src} />
              )}
            </div>
          )}
          <div className="vlmk-pop__body">
            <div className="vlmk-pop__head">
              <div>
                <h2 className="vlmk-pop__name">{e.name}</h2>
                {by && <p className="vlmk-pop__maker">{by}</p>}
              </div>
            </div>
            {e.description && <p className="vlmk-pop__desc">{e.description.replace(/ · /g, ". ")}</p>}
            <div className="vlmk-pop__foot">
              <div className="vlmk-pop__price">
                <Price v={e.priceView} />
              </div>
              <div className="vlmk-pop__btns">
                <button type="button" className="vla-btn vlmk-pop__btn" data-copy-call="" onClick={copy}>
                  {copied ? (
                    <>
                      <CopiedIcon />
                      Copied
                    </>
                  ) : (
                    "Copy API call"
                  )}
                </button>
                <a className="vla-btn vla-btn--primary vlmk-pop__btn vlmk-pop__cta" href={tryHrefOf(e)}>
                  Try it in playground
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
