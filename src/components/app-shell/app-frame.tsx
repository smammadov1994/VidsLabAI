"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";

/**
 * The signed-out app frame (live: api-platform/shell.js `frameHtml(null, def)` + `wireFrame`), used by /status and
 * /systems: the top bar (VidsLab, Docs, Support, Log in, Get started, the phone burger), the page column, and the phone
 * menu sheet. Signed out there is no side column, no balance and no Models mega menu; the scrim stays hidden (the live
 * shell only uses it for that menu).
 */

export type AppNav = "models" | "docs" | "pricing" | "systems" | "status";

const DOCS_SITE = "https://docs.vidslab.ai";
const SUPPORT_MAIL = "support@vidslab.ai";
const LOG_IN = "/sign-in?next=%2Fhome";
const GET_STARTED = "/sign-in?mode=up&next=%2Fhome";

// The phone sheet's site links, in the live order: Models, Docs, Pricing, then RESOURCES (Systems, Status), then mail.
const SHEET_LINKS: [id: AppNav | "mail", label: string, href: string][] = [
  ["models", "Models", "/models"],
  ["docs", "Docs", "docs-site"],
  ["pricing", "Pricing", "/pricing"],
  ["systems", "Systems", "/systems"],
  ["status", "Status", "/status"],
  ["mail", SUPPORT_MAIL, `mailto:${SUPPORT_MAIL}`],
];

/** The live `docsLink(cls, label)`: no class attribute at all when it is not lit. */
function DocsLink({ on, label = "Docs" }: { on: boolean; label?: string }) {
  return (
    <a href={`${DOCS_SITE}/`} target="_blank" rel="noopener" className={on ? "is-on" : undefined} data-docs-site="">
      {label}
    </a>
  );
}

export function AppFrame({ nav, serverPage, children }: { nav: AppNav; serverPage?: string; children: ReactNode }) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  // The page behind the open sheet does not scroll (app-v4.css: html.vla-locked).
  useEffect(() => {
    document.documentElement.classList.toggle("vla-locked", sheetOpen);
  }, [sheetOpen]);
  useEffect(() => () => document.documentElement.classList.remove("vla-locked"), []);

  const onRootKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Escape" || !sheetOpen) return;
    setSheetOpen(false);
    burgerRef.current?.focus();
  };
  // A press on the sheet's own backdrop, or on any of its links, closes it.
  const onSheetClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as Element;
    if (target === e.currentTarget || target.closest("a[href]")) setSheetOpen(false);
  };

  return (
    <div id="vla-root" data-server-page={serverPage} onKeyDown={onRootKeyDown}>
      <div className="vla-shell">
        <div className="vla-col">
          <header className="vla-top">
            {/* A plain link on purpose: / is another root layout, so it is a full page load either way, as on the live site. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="vla-brand" href="/" aria-label="VidsLab API home">
              <img src="/logo/vidslab-mark-32.png" srcSet="/logo/vidslab-mark-32.png 1x, /logo/vidslab-mark-64.png 2x" alt="" width="22" height="22" draggable="false" />
              VidsLab
            </a>
            <nav className="vla-topnav" aria-label="Main">
              <DocsLink on={nav === "docs"} />
              <a href="/support" className="">
                Support
              </a>
            </nav>
            <div className="vla-top__end vla-tb-ledger">
              <a className="vla-btn vla-btn--ghost vla-btn--sm vla-top__login" href={LOG_IN}>
                Log in
              </a>
              <a className="vla-btn vla-btn--primary vla-btn--sm" href={GET_STARTED}>
                Get started
              </a>
              <button
                ref={burgerRef}
                type="button"
                className="vla-burger"
                aria-expanded={sheetOpen}
                aria-controls="vla-sheet"
                aria-label={sheetOpen ? "Close menu" : "Open menu"}
                onClick={() => setSheetOpen((o) => !o)}
              >
                <span />
                <span />
              </button>
            </div>
          </header>
          <div className="vla-body">
            <main className="vla-main" id="vla-main">
              <div className="vla-page" id="vla-page">
                {children}
              </div>
            </main>
          </div>
        </div>
      </div>
      <div className="vla-scrim" hidden />
      <div className="vla-sheet" id="vla-sheet" hidden={!sheetOpen} onClick={onSheetClick}>
        <div className="vla-sheet__body">
          <nav className="vla-sheet__nav" aria-label="Site">
            <div className="vla-side__group vla-k">VidsLab API</div>
            {SHEET_LINKS.map(([id, label, href]) =>
              href === "docs-site" ? (
                <DocsLink key={id} on={id === nav} label={label} />
              ) : (
                <a key={id} href={href} className={id === nav ? "is-on" : ""}>
                  {label}
                </a>
              ),
            )}
          </nav>
          <div className="vla-sheet__foot vla-sheet__foot--cta">
            <a className="vla-btn" href={LOG_IN}>
              Log in
            </a>
            <a className="vla-btn vla-btn--primary" href={GET_STARTED}>
              Get started
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
