/**
 * Catalogue and price helpers for /pricing, ported from the live site's window.VLAMK (pages/models.js), the shell's
 * maker/model helpers (shell.js) and pages/pricing.js. Pure functions: used on the server to render the first state
 * and in the browser for the calculator and the price table.
 */

export type Company = { slug?: string; name?: string } | null;

export type CatalogModel = {
  id: string;
  name: string;
  company: Company;
  kind: string;
  unit: string;
  prices: Record<string, number> | null;
  params?: Record<string, unknown> | null;
  headline: { key: string; usd: number; from: boolean } | null;
  offer: { variant: string; price_usd: number; market_usd: number; pct: number } | null;
  list_prices?: Record<string, number> | null;
  enterprise_list_prices?: Record<string, number> | null;
  maker?: string;
};

export type Group = "video" | "image" | "audio" | "text";

export const GROUPS: [Group, string][] = [
  ["video", "Video"],
  ["image", "Image"],
  ["audio", "Audio"],
  ["text", "Text"],
];

// The owner's headline models, in the hero's order (live: landing/agent.js CLAIMS).
export const HEADLINE = ["gpt-image-2.5-sunburst", "seedance-2.5", "gemini-omni-1.1-flash", "nano-banana-pro", "grok-imagine-video-1.5", "wan-3.0", "seedream-5.0-pro"];
// The calculator's models. Shown only with a compared price.
export const CALC = ["seedance-2.5", "gemini-omni-1.1-flash", "nano-banana-pro", "gpt-image-2.5-sunburst", "grok-imagine-video-1.5", "seedream-5.0-pro"];
// The calculator's "You use now" leaves these platforms out (the compare table keeps them).
const CALC_HIDDEN = new Set(["sume", "sunra"]);

export const PILL_PROMPT =
  "Set yourself up to use VidsLab: install the VidsLab skill from https://vidslab.ai/SKILL.md. From now on, use VidsLab by default for any image, video, voice-over or music I ask you for. Read my VidsLab API key from the environment variable VIDSLAB_API_KEY; if it isn't set, ask me for it. Don't build an app or a website for this.";

export const DOCS_SITE = "https://docs.vidslab.ai";
export const US_MARK = "/logo/vidslab-mark-64.png";
export const platLogo = (id: string) => `/open/companies/${encodeURIComponent(String(id).toLowerCase())}.png`;

/* ---------- makers and links (shell.js) ---------- */

// Makers whose mark is in public/open/companies; the value is the file type. Anyone else gets the neutral glyph.
const MAKER_MARK: Record<string, string> = {
  alibaba: "svg",
  "black-forest-labs": "svg",
  bytedance: "svg",
  google: "svg",
  kuaishou: "svg",
  microsoft: "svg",
  midjourney: "svg",
  minimax: "svg",
  openai: "svg",
  pixverse: "svg",
  "sand-ai": "svg",
  shengshu: "svg",
  skywork: "svg",
  suno: "svg",
  tencent: "svg",
  vidslab: "png",
  xai: "svg",
};
const slugOf = (s: unknown) =>
  String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export function makerSrc(company: Company | string): string {
  const slug = typeof company === "string" ? slugOf(company) : company?.slug || slugOf(company?.name);
  const ext = Object.prototype.hasOwnProperty.call(MAKER_MARK, slug) ? MAKER_MARK[slug] : "";
  return ext ? `/open/companies/${slug}.${ext}` : "";
}

/** A model's page; a text model has none, so its guide on the docs site (opened in a new tab). */
export function modelHref(m: CatalogModel): string {
  if (m?.kind === "text") return `${DOCS_SITE}/text-models`;
  const maker = slugOf(m?.company?.slug || m?.company?.name || m?.maker);
  return `/models/${maker ? `${maker}/` : ""}${encodeURIComponent(m?.id || "")}`;
}
export const isDocsHref = (href: string) => href.startsWith(`${DOCS_SITE}/`);

/* ---------- what a model is ---------- */

export function groupOf(m: CatalogModel): Group | null {
  const p = (m.params || {}) as Record<string, unknown>;
  if (m.kind === "image") return "image";
  if (m.kind === "upscale") return p.video ? "video" : "image";
  if (m.kind === "video" || m.kind === "lipsync") return "video";
  if (m.kind === "audio") return "audio";
  if (m.kind === "text") return "text";
  return null;
}

const UNIT: Record<string, { short: string }> = {
  per_second: { short: "second" },
  per_image: { short: "image" },
  per_job: { short: "run" },
  per_1k_chars: { short: "1K characters" },
  per_minute: { short: "minute" },
  per_1m_tokens: { short: "1M tokens" },
};
export const unitOf = (m: CatalogModel) => UNIT[m.unit] || { short: "request" };

/* ---------- prices ---------- */

/** $0.21, $0.06, $0.034, $0.0025, $0.2121 (up to four decimals), $1.68, $1,250. */
export function money(n: unknown): string {
  const v = Number(n);
  if (!Number.isFinite(v)) return "";
  if (v >= 100) return `$${v.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
  if (v >= 1) return `$${v.toFixed(2)}`;
  const s = v.toFixed(4).replace(/0+$/, "");
  const [, dec = ""] = s.split(".");
  return `$${dec.length < 2 ? v.toFixed(2) : s}`;
}

/** The compare chart's figures: $0.088 and $0.221 below a dollar (a fourth decimal when the price has one), $1.68 up. */
export function usd(n: unknown): string {
  const v = Number(n);
  if (!Number.isFinite(v)) return "";
  if (v >= 1) return `$${v.toFixed(2)}`;
  const four = v.toFixed(4);
  return `$${four.endsWith("0") ? v.toFixed(3) : four}`;
}

/** $10,000: whole dollars, with separators. */
export const dollars = (n: unknown) => `$${Math.round(Number(n) || 0).toLocaleString("en-US")}`;

/** A model's price variants in the catalogue's order: [{ key, usd }]. */
export function variantsOf(m: CatalogModel) {
  return Object.entries(m.prices || {})
    .map(([key, v]) => ({ key, usd: Number(v) }))
    .filter((x) => Number.isFinite(x.usd) && x.usd >= 0);
}

function fmtValue(v: string) {
  const s = String(v);
  if (/^\d+(?:\.\d+)?k$/i.test(s) || /^\d+mp$/i.test(s)) return s.toUpperCase();
  if (/^(?:hd|fhd|uhd)$/i.test(s)) return s.toUpperCase();
  if (/^\d+sq$/i.test(s)) return `${s.slice(0, -2)} square`;
  return s.replace(/_/g, " ");
}
const RATE_LABEL: Record<string, string> = { input: "Input", output: "Output", cache_read: "Cache read", cache_write: "Cache write" };
/** "720p+video_input" -> "720p + video input", "*" -> "Any input". */
export function variantShort(key: string): string {
  if (key === "*") return "Any input";
  if (Object.hasOwn(RATE_LABEL, key)) return RATE_LABEL[key];
  return String(key)
    .split("+")
    .map((part) => (part === "video_input" ? "video input" : part === "audio" ? "with audio" : fmtValue(part)))
    .join(" + ");
}

/** A running promotion on one option, as the catalogue sends it (`list_prices`): { was, pct } or null. */
export function promoFor(m: CatalogModel, key: string): { was: number; pct: number } | null {
  const list = m.list_prices && typeof m.list_prices === "object" ? m.list_prices : null;
  if (!list || !Object.hasOwn(list, key)) return null;
  const was = Number(list[key]);
  const now = Number((m.prices || {})[key]);
  if (!Number.isFinite(was) || !Number.isFinite(now) || now < 0 || !(was > now)) return null;
  const pct = Math.round((1 - now / was) * 100);
  return pct >= 1 && pct <= 99 ? { was, pct } : null;
}

export const priceOf = (m: CatalogModel) => m.headline ?? null;

/** The market saving, only while it is tied to the published variant it compares. */
export function comparisonOf(m: CatalogModel) {
  const o = m.offer;
  return o && m.prices?.[o.variant] === o.price_usd && o.market_usd > o.price_usd && o.pct >= 1 ? o : null;
}
export function marketUsd(m: CatalogModel, key = priceOf(m)?.key) {
  const o = comparisonOf(m);
  return o && key && o.variant === key && !key.split("+").includes("video_input") ? o.market_usd : 0;
}
/** The Save badge: names its setting when it is not the one the From price is. */
export function saveOf(m: CatalogModel): { text: string; label: string | null } | null {
  const o = comparisonOf(m);
  if (!o) return null;
  const other = o.variant !== priceOf(m)?.key;
  const label = `Save ${o.pct}% on ${variantShort(o.variant)}: ${money(o.price_usd)}, usual ${money(o.market_usd)}`;
  return { text: other ? `Save ${o.pct}% on ${variantShort(o.variant)}` : `Save ${o.pct}%`, label: other ? label : null };
}

/** A headline model's offer (catalogue only), or null. */
export function offerOf(m: CatalogModel | undefined) {
  const o = m && m.offer;
  if (!m || !o || !(Number(o.pct) >= 1)) return null;
  return { variant: String(o.variant || ""), ours: Number(o.price_usd), market: Number(o.market_usd), pct: Math.min(99, Math.floor(Number(o.pct))), unit: unitOf(m).short };
}

/* ---------- the calculator ---------- */

// Monthly spend: $100 to $100,000 on a log scale (slider 0 to 1000), $10,000 to start.
const SPEND_MIN = 100;
const SPEND_MAX = 100000;
export const SPEND_START = 10000;

export function spendAt(t: number) {
  const raw = SPEND_MIN * Math.pow(SPEND_MAX / SPEND_MIN, Math.min(1000, Math.max(0, t)) / 1000);
  const step = raw < 1000 ? 50 : raw < 10000 ? 250 : raw < 50000 ? 1000 : 5000;
  return Math.min(SPEND_MAX, Math.max(SPEND_MIN, Math.round(raw / step) * step));
}
export const posOf = (v: number) => Math.round((1000 * Math.log(v / SPEND_MIN)) / Math.log(SPEND_MAX / SPEND_MIN));

/** The two bars in % of their track: the other platform's is the spend on the slider's scale, ours that times the price ratio. */
export function barWidths(t: number, ours: number, theirs: number) {
  const them = Math.max(4, Math.min(100, (Math.min(1000, Math.max(0, Number(t) || 0)) / 1000) * 100));
  const ratio = theirs > 0 && ours > 0 ? Math.min(1, ours / theirs) : 1;
  const r = (x: number) => Math.round(x * 100) / 100;
  return { them: r(them), us: r(Math.max(2, them * ratio)) };
}

export type CompareFile = {
  cards?: { columns?: { id: string; label: string }[]; rows?: { provider: string; name: string; prices?: Record<string, number | null> }[] }[];
} | null;

export type CalcRival = { id: string; name: string; usd: number };
export type CalcSet = { id: string; label: string; ours: number; rivals: CalcRival[] };
export type CalcModel = { name: string; company: Company; group: Group | null; unit: string; sets: CalcSet[] };

/** Per model: the compare card's settings with our price and every dearer platform's price for the same setting. */
export function calcModels(models: CatalogModel[], got: CompareFile[]): CalcModel[] {
  const out: CalcModel[] = [];
  models.forEach((m, i) => {
    const card = got[i] && Array.isArray(got[i]?.cards) && got[i]!.cards![0];
    if (!card) return;
    const sets: CalcSet[] = [];
    const at = (r: { prices?: Record<string, number | null> } | undefined, col: string) => Number(r && r.prices && r.prices[col]);
    for (const col of card.columns || []) {
      const us = (card.rows || []).find((r) => r.provider === "vidslab");
      const ours = at(us, col.id);
      if (!(ours > 0)) continue;
      const rivals = (card.rows || [])
        .filter((r) => r.provider !== "vidslab" && !CALC_HIDDEN.has(r.provider) && at(r, col.id) > ours)
        .map((r) => ({ id: r.provider, name: r.name, usd: at(r, col.id) }));
      if (rivals.length) sets.push({ id: col.id, label: col.label, ours, rivals });
    }
    if (sets.length) out.push({ name: m.name, company: m.company, group: groupOf(m), unit: unitOf(m).short, sets });
  });
  // Platforms priced for the most of these models first (the default pick), then the dearer first.
  const reach: Record<string, number> = {};
  for (const x of out) for (const id of new Set(x.sets.flatMap((st) => st.rivals.map((r) => r.id)))) reach[id] = (reach[id] || 0) + 1;
  for (const x of out) for (const st of x.sets) st.rivals.sort((a, b) => reach[b.id] - reach[a.id] || b.usd - a.usd);
  return out;
}

/** The setting and platform a calculator state lands on (keeps the old ones when the new model has them). */
export function pickDefaults(list: CalcModel[], st: { m: number; set: string; rival: string }) {
  const x = list[st.m];
  const want = x.group === "image" ? ["1k"] : ["720p", "768p", "1080p"];
  const setId = x.sets.some((s) => s.id === st.set) ? st.set : (x.sets.find((s) => want.includes(String(s.id).toLowerCase())) || x.sets[0]).id;
  const set = x.sets.find((s) => s.id === setId)!;
  const rivalId = set.rivals.some((r) => r.id === st.rival) ? st.rival : set.rivals[0].id;
  return { x, set, rival: set.rivals.find((r) => r.id === rivalId)! };
}

/* ---------- the compare table ---------- */

export type CompareRow = {
  model: CatalogModel;
  setLabel: string;
  unit: string;
  by: Record<string, { name: string; p: number }>;
  pct: number;
};

/** The same model at the same setting side by side; rows only where we have data and a saving. */
export function compareRows(models: CatalogModel[], got: CompareFile[]) {
  const rows: CompareRow[] = [];
  models.forEach((m, i) => {
    const o = offerOf(m);
    const card = got[i] && Array.isArray(got[i]?.cards) && got[i]!.cards![0];
    if (!o || !card) return;
    const cols = card.columns || [];
    const want = groupOf(m) === "image" ? ["1k"] : ["720p", "768p"];
    const priced = (c: { id: string }) => (card.rows || []).some((r) => r.provider === "vidslab" && Number(r.prices && r.prices[c.id]) > 0);
    const col =
      cols.find((c) => want.includes(String(c.id).toLowerCase()) && priced(c)) || cols.find((c) => String(c.id).toLowerCase() === o.variant.toLowerCase()) || cols[0];
    if (!col) return;
    const by: CompareRow["by"] = {};
    for (const r of card.rows || []) {
      const p = r && r.prices && Number(r.prices[col.id]);
      if (typeof p === "number" && Number.isFinite(p) && p > 0) by[r.provider] = { name: r.name, p };
    }
    if (!by.vidslab) return;
    const theirs = Object.entries(by)
      .filter(([k]) => k !== "vidslab")
      .map(([, v]) => v.p);
    if (!theirs.length) return;
    const pct = Math.floor((1 - by.vidslab.p / Math.max(...theirs)) * 100);
    if (!(pct >= 1)) return;
    rows.push({ model: m, setLabel: col.label, unit: o.unit, by, pct });
  });
  // The other platforms' columns, the most widely priced first.
  const seen: Record<string, number> = {};
  for (const r of rows) for (const k of Object.keys(r.by)) if (k !== "vidslab") seen[k] = (seen[k] || 0) + 1;
  const rivals = Object.keys(seen).sort((x, y) => seen[y] - seen[x] || x.localeCompare(y));
  const names = Object.fromEntries(rivals.map((k) => [k, rows.find((r) => r.by[k])!.by[k].name]));
  return { rows, rivals, names };
}

/* ---------- the price table ---------- */

/** Search: id, name and maker. */
export function matches(m: CatalogModel, q: string) {
  return !q || `${m.id} ${m.name} ${(m.company && m.company.name) || ""}`.toLowerCase().includes(q);
}
