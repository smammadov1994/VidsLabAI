import catalog from "@/data/public-catalog.json";
import cmpSeedance from "@/data/compare/seedance-2.5.json";
import cmpGeminiOmni from "@/data/compare/gemini-omni-1.1-flash.json";
import cmpNanoBananaPro from "@/data/compare/nano-banana-pro.json";
import cmpGptImage from "@/data/compare/gpt-image-2.5-sunburst.json";
import cmpGrokVideo from "@/data/compare/grok-imagine-video-1.5.json";
import cmpWan3 from "@/data/compare/wan-3.0.json";
import cmpSeedreamPro from "@/data/compare/seedream-5.0-pro.json";
import { CALC, HEADLINE, calcModels, compareRows, groupOf, offerOf, type CatalogModel, type CompareFile } from "@/lib/pricing";

/*
 * The live page asks GET /api/vidslab-api/compare/<id> for the calculator's and the headline models; these are the saved
 * answers (src/data/compare). A model without a file reads as the live 404 does: no comparison.
 */
const COMPARE: Record<string, CompareFile> = {
  "seedance-2.5": cmpSeedance,
  "gemini-omni-1.1-flash": cmpGeminiOmni,
  "nano-banana-pro": cmpNanoBananaPro,
  "gpt-image-2.5-sunburst": cmpGptImage,
  "grok-imagine-video-1.5": cmpGrokVideo,
  "wan-3.0": cmpWan3,
  "seedream-5.0-pro": cmpSeedreamPro,
};

/** Only what the page draws, so the price table's client copy stays small. */
function slim(m: CatalogModel): CatalogModel {
  const p = (m.params || {}) as Record<string, unknown>;
  return {
    id: m.id,
    name: m.name,
    company: m.company,
    kind: m.kind,
    unit: m.unit,
    prices: m.prices,
    params: m.kind === "upscale" ? { video: p.video ?? null } : null,
    headline: m.headline,
    offer: m.offer,
    list_prices: m.list_prices ?? null,
    enterprise_list_prices: m.enterprise_list_prices ?? null,
  };
}

/** Everything /pricing renders, worked out once on the server from the saved catalogue and compare files. */
export function pricingData() {
  const all = ((catalog as unknown as { data: { models: CatalogModel[] } }).data.models || []).filter((m) => m && m.id && groupOf(m));
  const byId = (id: string) => all.find((m) => m.id === id);
  const heads = HEADLINE.map(byId).filter((m): m is CatalogModel => !!offerOf(m));
  const calcMs = CALC.map(byId).filter((m): m is CatalogModel => !!m && !m.enterprise_list_prices);
  const file = (id: string) => COMPARE[id] ?? null;
  return {
    count: all.length,
    seedance: byId("seedance-2.5") ?? null,
    calc: calcModels(calcMs, calcMs.map((m) => file(m.id))),
    compare: compareRows(heads, heads.map((m) => file(m.id))),
    models: all.map(slim),
  };
}
