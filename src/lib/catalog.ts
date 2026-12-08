/**
 * The model catalogue's rules, ported from the live site's api-platform/pages/models.js (window.VLAMK) and the
 * public parts of shell.js (makerSrc, modelHref). Pure functions, safe on the server and in the browser.
 * The catalogue data itself is read in catalog-data.ts (server only).
 */

export type Company = { slug?: string; name?: string } | null;

export type CatalogModel = {
  id: string;
  slug: string;
  name: string;
  company: Company;
  maker?: string;
  kind: string;
  modes?: string[];
  description?: string;
  featured?: boolean;
  media?: { still?: string | null; video?: string | null } | null;
  unit?: string;
  prices?: Record<string, number>;
  list_prices?: Record<string, number> | null;
  params?: Record<string, { values?: unknown[]; required?: boolean } | undefined>;
  offer?: { variant: string; price_usd: number; market_usd: number; pct: number } | null;
  headline?: { key: string; usd: number; from: boolean } | null;
  released_at?: string;
  added_at?: string;
  created_at?: string;
};

export type Group = "image" | "video" | "audio" | "text";

export const TYPE_LABEL: Record<Group, string> = { video: "Video", image: "Image", audio: "Audio", text: "Text" };

/** The market tab a model belongs to (null for anything else). */
export function groupOf(m: CatalogModel): Group | null {
  const p = m.params || {};
  if (m.kind === "image") return "image";
  if (m.kind === "upscale") return p.video ? "video" : "image";
  if (m.kind === "video" || m.kind === "lipsync") return "video";
  if (m.kind === "audio") return "audio";
  if (m.kind === "text") return "text";
  return null;
}

/** What a model can do, read from its kind, params and words (models.js capsOf: the fallback for a model without modes). */
function capsOf(m: CatalogModel): Set<string> {
  const p = m.params || {};
  const words = `${m.id} ${m.name} ${m.description || ""}`.toLowerCase();
  const out = new Set<string>();
  const g = groupOf(m);
  const upscale = m.kind === "upscale" || /upscal/.test(words);
  const removeBg = /remove[- ]?bg|background (removal|extraction)|remove background|cutout/.test(words);
  const edit = /\bedit/.test(words);
  const editOnly = /edit/.test(`${m.id} ${m.name}`.toLowerCase());
  if (g === "image") {
    if (upscale) out.add("upscale");
    if (removeBg) out.add("remove-background");
    if (m.kind === "image" && !removeBg && !upscale) {
      if (edit) out.add("image-edit");
      if (p.prompt && !p.images?.required && !editOnly) out.add("text-to-image");
      if (p.images && p.prompt) out.add("image-to-image");
    }
  } else if (g === "video") {
    if (m.kind === "upscale") out.add("upscale");
    if (m.kind === "lipsync") out.add("lip-sync");
    if (m.kind === "video") {
      const videoOnly = p.video && !p.images;
      if (p.prompt && !p.images?.required && !videoOnly) out.add("text-to-video");
      if (p.images) out.add("image-to-video");
      if (p.video) out.add("video-to-video");
      if (upscale) out.add("upscale");
    }
  } else if (g === "audio") {
    if (p.video?.required) out.add("video-to-audio");
    else if (p.audio?.required && !p.text) out.add("audio-separation");
    else if (/music|song|instrumental/.test(words) && !/speech/.test(words)) out.add("music");
    else if (p.text || p.voice || /speech|voice|tts|dialogue/.test(words)) out.add("speech");
  } else if (g === "text") out.add("chat");
  return out;
}

/** The Capability box's buttons per tab (at most four; a button shows only when the tab has models for it). */
export const CAPS: Record<Group, [string, string][]> = {
  video: [["text-to-video", "Text to video"], ["image-to-video", "Image to video"], ["video-to-video", "Video to video"], ["lip-sync", "Lip sync"]],
  image: [["text-to-image", "Text to image"], ["image-to-image", "Image to image"]],
  audio: [["speech", "Text to speech"], ["music", "Music"], ["video-to-audio", "Video to audio"], ["audio-separation", "Split audio"]],
  text: [["chat", "Chat"]],
};

/** What a model does, in the market's few capabilities (read from the catalogue's modes). */
export function marketCaps(m: CatalogModel): string[] {
  const g = groupOf(m);
  const modes = Array.isArray(m.modes) ? m.modes : [];
  const has = (k: string) => modes.includes(k);
  const out = new Set<string>();
  if (g === "video") {
    if (m.kind === "lipsync") out.add("lip-sync");
    if (has("text-to-video")) out.add("text-to-video");
    if (has("image-to-video")) out.add("image-to-video");
    if (has("video-to-video") || has("video-upscale") || m.kind === "upscale") out.add("video-to-video");
  } else if (g === "image") {
    if (has("text-to-image")) out.add("text-to-image");
    if (has("image-to-image") || has("upscale") || m.kind === "upscale") out.add("image-to-image");
  } else if (g === "audio") {
    const p = m.params || {};
    const words = `${m.id} ${m.name} ${m.description || ""}`;
    if (p.video?.required) out.add("video-to-audio");
    else if (p.audio?.required && !p.text) out.add("audio-separation");
    else out.add(/music|song|instrumental|\bbgm\b|sonic logo/i.test(words) && !/speech/i.test(words) ? "music" : "speech");
  }
  if (g === "text") out.add("chat");
  if (!out.size && g) {
    for (const c of capsOf(m)) {
      const k = c === "upscale" || c === "image-edit" || c === "remove-background" ? (g === "video" ? "video-to-video" : "image-to-image") : c;
      if (CAPS[g].some(([x]) => x === k)) out.add(k);
    }
  }
  return [...out];
}

/* ---------- prices (always the catalogue's) ---------- */

const UNIT: Record<string, { short: string }> = {
  per_second: { short: "second" },
  per_image: { short: "image" },
  per_job: { short: "run" },
  per_1k_chars: { short: "1K characters" },
  per_minute: { short: "minute" },
  per_1m_tokens: { short: "1M tokens" },
};
export const unitShort = (m: CatalogModel) => (m.unit && UNIT[m.unit]?.short) || "request";

/** Dollars with the digits that matter: $0.21, $0.06, $0.034, $0.0025 (up to four decimals). */
export function money(n: unknown): string {
  const v = Number(n);
  if (!Number.isFinite(v)) return "";
  if (v >= 100) return `$${v.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
  if (v >= 1) return `$${v.toFixed(2)}`;
  const s = v.toFixed(4).replace(/0+$/, "");
  const dec = s.split(".")[1] ?? "";
  return `$${dec.length < 2 ? v.toFixed(2) : s}`;
}

const RATE_LABEL: Record<string, string> = { input: "Input", output: "Output", cache_read: "Cache read", cache_write: "Cache write" };
function fmtValue(v: string) {
  if (/^\d+(?:\.\d+)?k$/i.test(v) || /^\d+mp$/i.test(v)) return v.toUpperCase();
  if (/^(?:hd|fhd|uhd)$/i.test(v)) return v.toUpperCase();
  if (/^\d+sq$/i.test(v)) return `${v.slice(0, -2)} square`;
  return v.replace(/_/g, " ");
}
/** A variant key, short: "720p+video_input" -> "720p + video input", "*" -> "Any input". */
function variantShort(key: string) {
  if (key === "*") return "Any input";
  if (Object.hasOwn(RATE_LABEL, key)) return RATE_LABEL[key];
  return key
    .split("+")
    .map((part) => (part === "video_input" ? "video input" : part === "audio" ? "with audio" : fmtValue(part)))
    .join(" + ");
}

/** A running promotion on one option, as the catalogue's `list_prices` says it: { was, pct } or null. */
function promoFor(m: CatalogModel, key: string) {
  const was = Number(m.list_prices?.[key]);
  const now = Number(m.prices?.[key]);
  if (!Number.isFinite(was) || !Number.isFinite(now) || now < 0 || !(was > now)) return null;
  const pct = Math.round((1 - now / was) * 100);
  return pct >= 1 && pct <= 99 ? { was, pct } : null;
}

function comparisonOf(m: CatalogModel) {
  const o = m.offer;
  return o && m.prices?.[o.variant] === o.price_usd && o.market_usd > o.price_usd && o.pct >= 1 ? o : null;
}

/** A model's price line (models.js priceHtml) as data: the card and the pop-up draw it the same way. */
export type PriceView =
  | { t: "request" }
  | { t: "text"; input: string; output: string }
  | {
      t: "std";
      from: boolean;
      usd: string;
      unit: string;
      was: string | null;
      off: number | null;
      save: { text: string; label: string | null } | null;
    };

export function priceView(m: CatalogModel): PriceView {
  const pr = m.headline ?? null;
  if (!pr) return { t: "request" };
  if (groupOf(m) === "text") return { t: "text", input: money(m.prices?.input), output: money(m.prices?.output) };
  const promo = promoFor(m, pr.key);
  let save: { text: string; label: string | null } | null = null;
  const o = comparisonOf(m);
  if (!promo && o) {
    // Beside a headline of another setting, the badge names its setting, so "Save N%" is never read as off that price.
    const other = o.variant !== pr.key;
    const label = `Save ${o.pct}% on ${variantShort(o.variant)}: ${money(o.price_usd)}, usual ${money(o.market_usd)}`;
    save = { text: other ? `Save ${o.pct}% on ${variantShort(o.variant)}` : `Save ${o.pct}%`, label: other ? label : null };
  }
  return { t: "std", from: !!pr.from, usd: money(pr.usd), unit: unitShort(m), was: promo ? money(promo.was) : null, off: promo ? promo.pct : null, save };
}

/* ---------- makers and links (shell.js) ---------- */

// Every maker the live site holds a mark for (site/open/companies); any other maker gets the neutral model glyph.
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

/** "/open/companies/google.svg", or "" when the site holds no mark for the maker. */
export function makerSrc(company: Company | string | undefined): string {
  const slug = typeof company === "string" ? slugOf(company) : company?.slug || slugOf(company?.name);
  const ext = Object.hasOwn(MAKER_MARK, slug) ? MAKER_MARK[slug] : "";
  return ext ? `/open/companies/${slug}.${ext}` : "";
}

export const DOCS_SITE = "https://docs.vidslab.ai";
const PUBLIC_ORIGIN = "https://vidslab.ai";

/** A model's public page; a text model has none, so its link is the docs' text-models guide. */
export function modelHref(m: CatalogModel): string {
  if (m.kind === "text") return `${DOCS_SITE}/text-models`;
  const maker = slugOf(m.company?.slug || m.company?.name || m.maker);
  return `/models/${maker ? `${maker}/` : ""}${encodeURIComponent(m.id)}`;
}

/** The request that runs one model (POST /v1/generations, or chat completions for a text model). */
export function apiCallOf(id: string, isText: boolean): string {
  if (isText) {
    const chat = JSON.stringify({ model: id, messages: [{ role: "user", content: "<your message>" }] });
    return [`curl ${PUBLIC_ORIGIN}/v1/chat/completions \\`, `  -H "Authorization: Bearer $VIDSLAB_API_KEY" \\`, `  -H "Content-Type: application/json" \\`, `  -d '${chat}'`].join("\n");
  }
  const body = JSON.stringify({ model: id, input: { prompt: "<your prompt>" } });
  return [`curl -X POST ${PUBLIC_ORIGIN}/v1/generations \\`, `  -H "Authorization: Bearer $VIDSLAB_API_KEY" \\`, `  -H "Content-Type: application/json" \\`, `  -d '${body}'`].join("\n");
}

/* ---------- the market page's view of one model ---------- */

export type CatalogEntry = {
  id: string;
  /** The model's place in the catalogue (the Featured and Newest sorts fall back to it). */
  i: number;
  name: string;
  maker: string;
  company: Company;
  /** The maker's mark, or "" for the neutral glyph. */
  logo: string;
  g: Group;
  caps: string[];
  /** The maker's slug (the Provider filter's key). */
  slug: string;
  /** The headline price in USD, null when the catalogue has none (sorted as Infinity). */
  price: number | null;
  featured: boolean;
  /** Release time in ms, null when the catalogue has no date (it has none yet). */
  when: number | null;
  hay: string;
  href: string;
  still: { src: string; w: number; h: number } | null;
  video: string | null;
  description: string;
  priceView: PriceView;
  isText: boolean;
};

export type MakerEntry = { slug: string; name: string; company: Company; total: number };

export type CatalogView = {
  entries: CatalogEntry[];
  /** Tabs that hold models, in the bar's order. */
  tabs: [Group, string][];
  /** Each tab's makers, most models first. */
  makers: Record<Group, MakerEntry[]>;
};

export const TABS: [Group, string][] = [["image", "Image"], ["video", "Video"], ["audio", "Audio"], ["text", "Text"]];
export const SORTS: [string, string][] = [["featured", "Featured"], ["newest", "Newest"], ["price-asc", "Price low to high"], ["price-desc", "Price high to low"], ["name", "Name"]];
export const CHUNK = 24;

/** The sign-up link that ends in the Playground on this model (what a signed-out visitor gets). */
export function tryHrefOf(e: Pick<CatalogEntry, "id" | "g">) {
  const play = `/playground/${e.g || "image"}?model=${encodeURIComponent(e.id)}`;
  return `/sign-in?mode=up&next=${encodeURIComponent(play)}`;
}

/** A transparent stand-in with the photo's natural size (photos are filled in later). */
export const mediaPlaceholder = (w: number, h: number) => `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${w || 1}' height='${h || 1}'/%3E`;
