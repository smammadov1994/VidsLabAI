const VDX_ROOT = ((document.currentScript && document.currentScript.src) || location.origin + "/docs/_docs/site.js").replace(/_docs\/site\.js(?:[?#].*)?$/, "");
const vdxHref = (u) => (u && u[0] === "/" ? VDX_ROOT + u.slice(1) : u);
/*
 * docs.vidslab.ai: the page's few moving parts (api-platform/docs-site/site.mjs draws the pages on the server).
 * Language tabs (the choice is kept and every block on the page follows it), Copy buttons, Copy page, the search dialog (press / or
 * Ctrl K; reads /search.json once), the phone menu, the models filter, and the "On this page" list following the scroll.
 * No inline style or script anywhere (CSP).
 */
(function () {
  "use strict";
  const PREF = "vidslab_docs_lang";
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));

  /* ---------- tabs ---------- */
  function show(block, label) {
    const tabs = $$(".vdx-code__tab", block);
    const tab = tabs.find((t) => t.dataset.tab === label);
    if (!tab) return false;
    const k = tab.dataset.k;
    for (const t of tabs) {
      const on = t === tab;
      t.classList.toggle("is-on", on);
      t.setAttribute("aria-selected", String(on));
    }
    for (const p of $$(".vdx-code__pre", block)) p.hidden = p.dataset.k !== k;
    return true;
  }
  const LANG_TABS = new Set(["cURL", "Python", "JavaScript", "Go", "Java", "PHP", "C#", "JSON"]);
  let pref = "";
  try {
    pref = localStorage.getItem(PREF) || "";
  } catch {}
  if (pref) for (const b of $$(".vdx-code")) show(b, pref);
  document.addEventListener("click", (e) => {
    const tab = e.target.closest(".vdx-code__tab");
    if (!tab) return;
    const label = tab.dataset.tab;
    const block = tab.closest(".vdx-code");
    if (!LANG_TABS.has(label)) return void show(block, label);
    for (const b of $$(".vdx-code")) show(b, label);
    try {
      localStorage.setItem(PREF, label);
    } catch {}
  });

  /* ---------- copy ---------- */
  async function copy(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.className = "vdx-offscreen";
      document.body.append(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {}
      ta.remove();
    }
    // A button with a title and a line under it says Copied in its title only.
    const label = btn.querySelector("[data-copy-label]") || btn;
    const was = label.textContent;
    label.textContent = "Copied";
    btn.classList.add("is-done");
    setTimeout(() => {
      label.textContent = was;
      btn.classList.remove("is-done");
    }, 1400);
  }
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-copy], [data-copy-text]");
    if (!btn) return;
    if (btn.hasAttribute("data-copy-text")) return void copy(btn.getAttribute("data-copy-text"), btn);
    const block = btn.closest(".vdx-code");
    const pane = block && $$(".vdx-code__pre", block).find((p) => !p.hidden);
    if (pane) copy(pane.textContent, btn);
  });

  // Copy page: the page's Markdown twin, to paste into an agent or a note.
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy-page]");
    if (!btn || btn.disabled) return;
    btn.disabled = true;
    try {
      const r = await fetch(btn.getAttribute("data-copy-page"), { credentials: "omit" });
      if (!r.ok) throw new Error("not found");
      await copy(await r.text(), btn);
    } catch {
      const label = btn.querySelector("[data-copy-label]") || btn;
      const was = label.textContent;
      label.textContent = "Could not copy";
      setTimeout(() => (label.textContent = was), 1800);
    }
    btn.disabled = false;
  });

  /* ---------- Copy for agent: the top bar's menu closes on a press outside it, and on Escape ---------- */
  const agent = $("[data-agent-menu]");
  if (agent) {
    document.addEventListener("click", (e) => {
      if (agent.open && !agent.contains(e.target)) agent.open = false;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && agent.open) {
        agent.open = false;
        $("summary", agent).focus();
      }
    });
  }

  /* ---------- phone menu ---------- */
  const menuBtn = $("[data-menu]");
  const setMenu = (open) => {
    document.body.classList.toggle("vdx-menu-open", open);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
    const scrim = $("[data-scrim]");
    if (scrim) scrim.hidden = !open;
  };
  if (menuBtn) menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("vdx-menu-open")));
  const scrim = $("[data-scrim]");
  if (scrim) scrim.addEventListener("click", () => setMenu(false));
  // The current page's link is in view when the sidebar opens.
  const on = $(".vdx-side .is-on");
  if (on && on.scrollIntoView) on.scrollIntoView({ block: "center" });

  /* ---------- search ---------- */
  const dlg = $("[data-search]");
  const input = $("[data-search-in]");
  const out = $("[data-search-out]");
  let index = null;
  let hits = [];
  let at = 0;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  function load() {
    if (!index) index = fetch(VDX_ROOT + "search.json", { credentials: "omit" }).then((r) => (r.ok ? r.json() : [])).catch(() => ((index = null), []));
    return index;
  }
  function score(item, terms) {
    const t = item.t.toLowerCase();
    const s = (item.s || "").toLowerCase();
    const x = (item.x || "").toLowerCase();
    let n = 0;
    for (const w of terms) {
      if (t === w) n += 12;
      else if (t.startsWith(w)) n += 8;
      else if (t.includes(w)) n += 6;
      else if (s.includes(w)) n += 3;
      else if (x.includes(w)) n += 1;
      else return 0;
    }
    return n + (item.m ? 0.5 : 0);
  }
  function draw() {
    if (!out) return;
    if (!input.value.trim()) {
      out.innerHTML = "";
      return;
    }
    if (!hits.length) {
      out.innerHTML = `<div class="vdx-search__none">No results.</div>`;
      return;
    }
    out.innerHTML = hits
      .map((h, k) => `<a class="vdx-search__hit${k === at ? " is-on" : ""}" href="${esc(vdxHref(h.u))}" role="option" aria-selected="${k === at}"><b>${esc(h.t)}</b><small>${esc(h.s)}</small></a>`)
      .join("");
  }
  async function run() {
    const q = input.value.trim().toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);
    const list = await load();
    if (q !== input.value.trim().toLowerCase()) return;
    hits = terms.length
      ? list
          .map((it) => ({ it, n: score(it, terms) }))
          .filter((r) => r.n > 0)
          .sort((a, b) => b.n - a.n)
          .slice(0, 12)
          .map((r) => r.it)
      : [];
    at = 0;
    draw();
  }
  function openSearch() {
    if (!dlg || dlg.open) return;
    setMenu(false);
    dlg.showModal();
    input.select();
    load();
  }
  for (const b of $$("[data-search-open]")) b.addEventListener("click", openSearch);
  const closeBtn = $("[data-search-close]");
  if (closeBtn) closeBtn.addEventListener("click", () => dlg.close());
  if (dlg) dlg.addEventListener("click", (e) => e.target === dlg && dlg.close());
  if (input) {
    input.addEventListener("input", run);
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!hits.length) return;
        at = (at + (e.key === "ArrowDown" ? 1 : hits.length - 1)) % hits.length;
        draw();
        const el = $(".vdx-search__hit.is-on", out);
        if (el) el.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Escape") {
        // A search field clears itself on Escape and keeps the dialog open: one press closes it here.
        e.preventDefault();
        dlg.close();
      } else if (e.key === "Enter" && hits[at]) {
        e.preventDefault();
        location.href = vdxHref(hits[at].u);
      }
    });
  }
  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || "") || (e.target && e.target.isContentEditable);
    if ((e.key === "/" && !typing) || (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))) {
      e.preventDefault();
      openSearch();
    }
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- models filter ---------- */
  const filter = $("[data-model-filter]");
  if (filter) {
    // The words typed and the kind picked (All, Video, Image, Audio) narrow the cards together.
    let kind = "";
    const apply = () => {
      const terms = filter.value.toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      for (const sec of $$(".vdx-mlist")) {
        const inKind = !kind || sec.dataset.modelKindOf === kind;
        let any = false;
        for (const row of $$("[data-model-row]", sec)) {
          const words = row.dataset.words || "";
          const ok = inKind && terms.every((t) => words.includes(t));
          row.hidden = !ok;
          if (ok) {
            any = true;
            shown++;
          }
        }
        sec.hidden = !any;
      }
      const empty = $("[data-model-empty]");
      if (empty) empty.hidden = shown > 0;
    };
    filter.addEventListener("input", apply);
    for (const b of $$("[data-model-kind]")) {
      b.addEventListener("click", () => {
        kind = b.dataset.modelKind || "";
        for (const o of $$("[data-model-kind]")) {
          const on = o === b;
          o.classList.toggle("is-on", on);
          o.setAttribute("aria-pressed", String(on));
        }
        apply();
      });
    }
  }

  /* ---------- on this page ---------- */
  const tocLinks = $$(".vdx-toc a[href^='#']");
  if (tocLinks.length && "IntersectionObserver" in window) {
    // "Overview" is the top of the page: current until the first heading comes up, and again when the reader is back there.
    const top = tocLinks.find((a) => a.getAttribute("href") === "#main");
    const byId = new Map(tocLinks.filter((a) => a !== top).map((a) => [a.getAttribute("href").slice(1), a]));
    const mark = (on) => {
      for (const a of tocLinks) a.classList.toggle("is-on", a === on);
    };
    if (top) {
      const atTop = () => window.scrollY < 120 && mark(top);
      window.addEventListener("scroll", atTop, { passive: true });
      atTop();
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting || window.scrollY < 120) continue;
          mark(byId.get(en.target.id));
        }
      },
      { rootMargin: "-80px 0px -70% 0px" },
    );
    for (const id of byId.keys()) {
      const h = document.getElementById(id);
      if (h) io.observe(h);
    }
  }
})();
