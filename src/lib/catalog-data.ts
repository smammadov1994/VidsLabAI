/** Server side of the catalogue: reads the saved catalogue JSON (never imported by client components). */
import catalog from "@/data/public-catalog.json";
import { pageMetadata } from "@/lib/site-metadata";
import { STILL_SIZES } from "@/lib/catalog-media";
import {
  TABS,
  groupOf,
  makerSrc,
  marketCaps,
  modelHref,
  priceView,
  type CatalogEntry,
  type CatalogModel,
  type CatalogView,
  type Group,
  type MakerEntry,
} from "@/lib/catalog";

/** The public catalogue (the live /api/vidslab-api/public-catalog), as the page loads it: models it can place in a tab. */
export const MODELS: CatalogModel[] = (catalog as unknown as { data: { models: CatalogModel[] } }).data.models.filter((m) => m && m.id && groupOf(m));

const safePath = (u: unknown) => (typeof u === "string" && /^\/(?!\/)/.test(u) ? u : "");

function entryOf(m: CatalogModel, i: number): CatalogEntry {
  const maker = m.company?.name || (typeof m.maker === "string" ? m.maker : "");
  const still = safePath(m.media?.still);
  const size = STILL_SIZES[still] ?? [1, 1];
  const pr = m.headline ?? null;
  const when = Date.parse(m.released_at || m.added_at || m.created_at || "");
  return {
    id: m.id,
    i,
    name: m.name,
    maker,
    company: m.company ?? null,
    logo: makerSrc(m.company ?? (typeof m.maker === "string" ? m.maker : undefined)),
    g: groupOf(m)!,
    caps: marketCaps(m),
    slug: m.company?.slug || "",
    price: pr ? pr.usd : null,
    featured: !!m.featured,
    when: Number.isFinite(when) ? when : null,
    hay: `${m.id} ${m.name} ${m.company?.name || ""}`.toLowerCase(),
    href: modelHref(m),
    still: still ? { src: still, w: size[0], h: size[1] } : null,
    video: safePath(m.media?.video) || null,
    description: String(m.description || ""),
    priceView: priceView(m),
    isText: m.kind === "text",
  };
}

/** Everything the market page draws, worked out once on the server. */
export function catalogView(): CatalogView {
  const entries = MODELS.map(entryOf);
  const makers = {} as Record<Group, MakerEntry[]>;
  for (const [k] of TABS) {
    const map = new Map<string, MakerEntry>();
    for (const e of entries) {
      if (e.g !== k) continue;
      if (!map.has(e.slug)) map.set(e.slug, { slug: e.slug, name: e.company?.name || e.slug, company: e.company, total: 0 });
      map.get(e.slug)!.total++;
    }
    makers[k] = [...map.values()].sort((a, b) => b.total - a.total || (a.company?.name || "").localeCompare(b.company?.name || ""));
  }
  return { entries, tabs: TABS.filter(([k]) => entries.some((e) => e.g === k)), makers };
}

/** A model with a public page of its own (every one but the text models), by id. */
export function pageModel(id: string): CatalogModel | undefined {
  return MODELS.find((m) => m.id === id && m.kind !== "text");
}

/* ---------- head tags, as the live server writes them ---------- */

const SITE = "https://vidslab.ai";
/** Models with a public page: what "N models" counts on the live site. */
const PAGE_MODELS = MODELS.filter((m) => m.kind !== "text");

/** Share titles: "VidsLab: <title without the suffix>", cut at a word to 70 characters ("…" included). */
function shareTitle(title: string) {
  const core = title.replace(/ · VidsLab$/, "");
  if (/VidsLab/.test(core)) return title;
  const full = `VidsLab: ${core}`;
  if (full.length <= 70) return full;
  const cut = full.slice(0, 69);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

export function catalogMetadata() {
  const n = PAGE_MODELS.length;
  const title = `AI Video, Image and Audio Model APIs — ${n} models, lowest price · VidsLab`;
  return pageMetadata({
    title,
    description: `Browse ${n} video, image and audio models on the VidsLab API. Compare makers, inputs and starting prices in one catalogue.`,
    path: "/models",
    ogTitle: shareTitle(title),
  });
}

/** The price in a title: the catalogue's number, at least two decimals ($0.10, $0.01334). */
function titlePrice(v: number) {
  const s = String(v);
  return `$${(s.split(".")[1] ?? "").length < 2 ? v.toFixed(2) : s}`;
}
const TITLE_UNIT: Record<string, [string, string]> = {
  per_second: ["s", "second"],
  per_image: ["image", "image"],
  per_1k_chars: ["1k chars", "1,000 characters"],
  per_job: ["job", "job"],
  per_minute: ["min", "minute"],
};
const TITLE_KIND: Record<string, string> = { video: "video generation", image: "image generation", audio: "audio generation", upscale: "upscaling", lipsync: "lip sync" };

export function modelMetadata(m: CatalogModel) {
  const usd = m.headline?.usd ?? 0;
  const [unitShort, unitWord] = TITLE_UNIT[m.unit || ""] ?? ["request", "request"];
  const kind = TITLE_KIND[m.kind] ?? `${m.kind} generation`;
  const maker = m.company?.name || "";
  // The top resolution leads when the catalogue lists one; otherwise the maker (never "by VidsLab" on our own models).
  const res = m.params?.resolution?.values;
  const top = Array.isArray(res) && res.length ? String(res[res.length - 1]) : "";
  const detail = top ? `${top} ${kind}` : `${kind}${maker && maker !== "VidsLab" ? ` by ${maker}` : ""}`;
  const title = `${m.name} API — from ${titlePrice(usd)}/${unitShort}, ${detail} · VidsLab`;
  return pageMetadata({
    title,
    description: `${m.name} API pricing starts at ${titlePrice(usd)} per ${unitWord} for ${kind}. See its rates, inputs and how to submit a generation on VidsLab.`,
    path: `/models/${m.slug}`,
    ogTitle: shareTitle(title),
  });
}

/** The /models page's structured data: every page model (video, then image, then audio) and the breadcrumb. */
export function catalogJsonLd() {
  const order: Group[] = ["video", "image", "audio"];
  const list = order.flatMap((g) => PAGE_MODELS.filter((m) => groupOf(m) === g));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        itemListElement: list.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.name, url: `${SITE}/models/${m.slug}` })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Models", item: `${SITE}/models` },
        ],
      },
    ],
  };
}
