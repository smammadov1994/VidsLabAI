import statusJson from "@/data/status.json";
import catalogJson from "@/data/public-catalog.json";

/**
 * The rows of /status, built on the server from the saved public status (live: GET /v1/status) and the public
 * catalogue, exactly as api-platform/pages/status.js builds them in the browser: one row per model, named from the
 * catalogue, sorted Down, Degraded, Unknown, Operational, then by name.
 */

export type StatusKey = "operational" | "degraded" | "down" | "unknown";

export const STATES: Record<Exclude<StatusKey, "unknown">, { label: string; chip: string; rank: number }> = {
  operational: { label: "Operational", chip: "vla-chip--ok", rank: 3 },
  degraded: { label: "Degraded", chip: "vla-chip--warn", rank: 1 },
  down: { label: "Down", chip: "vla-chip--bad", rank: 0 },
};

const KIND: Record<string, string> = { video: "Video", image: "Image", audio: "Audio" };

// shell.js MAKER_MARK: the makers whose real mark is in /open/companies (value: file type). Others get the cube glyph.
const MAKER_MARK: Record<string, "svg" | "png"> = {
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

type Company = { slug?: string; name?: string } | null;
type CatalogModel = { id: string; name: string; company?: Company; kind?: string; params?: Record<string, unknown> };

export type StatusRow = {
  id: string;
  status: StatusKey;
  name: string;
  href: string;
  /** The maker's mark: an image path, "generic" for the cube glyph, or null for no mark at all (a model not in the catalogue). */
  logo: string | null;
  kind: string;
};

const slugOf = (s: unknown) =>
  String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

function makerSrc(company: Company): string {
  const slug = (company && company.slug) || slugOf(company && company.name);
  const ext = Object.prototype.hasOwnProperty.call(MAKER_MARK, slug) ? MAKER_MARK[slug] : "";
  return ext ? `/open/companies/${slug}.${ext}` : "";
}

/** shell.js kindOf: the menu group a model sits in. */
function kindOf(m: CatalogModel): string {
  const k = m.kind;
  if (k === "video" || k === "lipsync") return "video";
  if (k === "image") return "image";
  if (k === "audio") return "audio";
  if (k === "text") return "text";
  if (k === "upscale") return m.params && Object.prototype.hasOwnProperty.call(m.params, "video") ? "video" : "image";
  return k || "video";
}

export function statusRows(): StatusRow[] {
  const models = (catalogJson.data.models as CatalogModel[]) || [];
  const byId = new Map(models.map((m) => [m.id, m]));
  const list = ((statusJson.data as { model?: string; id?: string; status?: string }[]) || [])
    .map((s): StatusRow => {
      const id = String(s.model || s.id || "");
      const m = byId.get(id);
      const status = (s.status && s.status in STATES ? s.status : "unknown") as StatusKey;
      const company = m ? (m.company ?? null) : null;
      return {
        id,
        status,
        name: m ? m.name : id,
        // status.js passes the bare id to modelHref(), so the address has no maker part.
        href: `/models/${encodeURIComponent(id)}`,
        logo: company ? makerSrc(company) || "generic" : null,
        kind: m ? KIND[kindOf(m)] || "" : "",
      };
    })
    .filter((x) => x.id);
  const rank = (k: StatusKey) => (k === "unknown" ? 2 : STATES[k].rank);
  return list.sort((a, b) => rank(a.status) - rank(b.status) || a.name.localeCompare(b.name));
}
