import type { NextConfig } from "next";
import catalog from "./src/data/public-catalog.json";

type CatalogModel = { id: string; slug: string; kind: string };
const models = (catalog as { data: { models: CatalogModel[] } }).data.models;

/** Signed-in app routes. Signed out, the live site sends these to sign-in and comes back after. */
const APP_ROUTES = ["playground", "research", "home", "api-keys", "credits", "support", "logs", "usage", "account", "team", "billing", "welcome"];

/**
 * `npm run build:pages` sets PAGES_EXPORT=1: a static export to out/ for GitHub Pages, served from PAGES_BASE_PATH
 * (e.g. "/VidsLabAI"). scripts/pages-postbuild.mjs then prefixes the site's own root paths and writes the redirects.
 */
const PAGES = process.env.PAGES_EXPORT === "1";
const BASE_PATH = (process.env.PAGES_BASE_PATH ?? "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  ...(PAGES ? { output: "export" as const, trailingSlash: true, basePath: BASE_PATH || undefined } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: PAGES ? BASE_PATH : "" },
  // Static export doesn't support these yet; they only change streaming and prefetching, not what a page renders.
  cacheComponents: !PAGES,
  partialPrefetching: !PAGES,
  // The dev-mode badge sits on top of the page and gets in the way of pixel comparisons.
  devIndicators: false,
  experimental: {
    // Turbopack's on-disk dev cache grows past 600 MB across this many routes; off keeps `next dev` light on disk.
    turbopackFileSystemCacheForDev: false,
    // Model pages depend entirely on their URL (every one is prerendered); check only routes that opt in with `instant`,
    // so the dev overlay doesn't flag them.
    instantInsights: { validationLevel: "manual-warning" },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // A static host can't run these; the Pages build writes them as HTML redirect pages instead.
  ...(PAGES ? {} : { redirects, rewrites }),
};

/** The docs are static pages in public/docs (one index.html per page): serve /docs/setup from /docs/setup/index.html. */
async function rewrites() {
  return [
    { source: "/docs", destination: "/docs/index.html" },
    { source: "/docs/:path+", destination: "/docs/:path+/index.html" },
  ];
}

async function redirects() {
  return [
    // Short model links: /models/veo-3.1 -> /models/google/veo-3.1 (301, as on the live site).
    // Text models have no public page (404 live), so they get no redirect.
    ...models
      .filter((m) => m.kind !== "text")
      .map((m) => ({ source: `/models/${m.id}`, destination: `/models/${m.slug}`, statusCode: 301 as const })),
    ...APP_ROUTES.map((r) => ({
      source: `/${r}`,
      destination: `/sign-in?next=${encodeURIComponent("/" + r)}`,
      permanent: false,
    })),
  ];
}

export default nextConfig;
