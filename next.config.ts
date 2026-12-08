import type { NextConfig } from "next";
import catalog from "./src/data/public-catalog.json";

type CatalogModel = { id: string; slug: string; kind: string };
const models = (catalog as { data: { models: CatalogModel[] } }).data.models;

/** Signed-in app routes. Signed out, the live site sends these to sign-in and comes back after. */
const APP_ROUTES = ["home", "api-keys", "credits", "support", "logs", "usage", "account", "team", "billing", "welcome"];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The dev-mode badge sits on top of the page and gets in the way of pixel comparisons.
  devIndicators: false,
  experimental: {
    // Turbopack's on-disk dev cache grows past 600 MB across this many routes; off keeps `next dev` light on disk.
    turbopackFileSystemCacheForDev: false,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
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
  },
};

export default nextConfig;
