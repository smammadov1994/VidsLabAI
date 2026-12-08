#!/usr/bin/env node
/**
 * Finishes the static export in out/ for GitHub Pages (or any static host).
 *
 *  1. If the site is served from a sub-path (PAGES_BASE_PATH, e.g. "/VidsLabAI"), prefixes every root-relative URL
 *     the source writes as "/…": attributes in the HTML, the React Server Component payloads (inline and .txt),
 *     url()/@import in the CSS, and the web manifest. Next already prefixes its own /_next assets and next/link;
 *     anything already under the base path is left alone. With no base path this step does nothing.
 *  2. Writes a small HTML page for each redirect in next.config.ts, which a static host cannot run.
 *  3. Adds .nojekyll so GitHub Pages serves the _next/ folder.
 *
 * Usage: PAGES_BASE_PATH=/VidsLabAI node scripts/pages-postbuild.mjs
 */
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
const BASE = (process.env.PAGES_BASE_PATH ?? "").replace(/\/+$/, "");

if (!fs.existsSync(OUT)) {
  console.error("out/ not found: run the export build first (npm run build:pages).");
  process.exit(1);
}

/** "/pricing" -> "/VidsLabAI/pricing"; protocol-relative, already-prefixed and non-root values are kept. */
function withBase(url) {
  if (!BASE || !url.startsWith("/") || url.startsWith("//")) return url;
  if (url === BASE || url.startsWith(BASE + "/") || url.startsWith(BASE + "?") || url.startsWith(BASE + "#")) return url;
  return BASE + url;
}

const ATTRS = "href|src|action|poster|xlink:href|formaction|data-copy-page";
const rewrite = {
  html(s) {
    return (
      s
        // attributes: href="/x"
        .replace(new RegExp(`(\\s(?:${ATTRS})=")(/[^"]*)"`, "g"), (_, a, u) => `${a}${withBase(u)}"`)
        // srcset="/a.png 1x, /b.png 2x"
        .replace(/(\s(?:srcset|imagesrcset)=")([^"]*)"/gi, (_, a, v) => `${a}${srcset(v)}"`)
        // CSS in style attributes and <style> blocks
        .replace(/url\((&quot;|&#x27;|['"]?)(\/(?!\/)[^)'"&]*)/g, (_, q, u) => `url(${q}${withBase(u)}`)
        // inline RSC payload: \"href\":\"/x\"
        .replace(new RegExp(`(\\\\"(?:${ATTRS}|srcSet)\\\\":\\\\")(/[^\\\\"]*)`, "g"), (_, a, u) => a + withBase(u))
        // inline RSC preload hints, which React turns into requests: :HL[\"/landing/x.css\",\"style\"]
        .replace(/(:HL\[\\")(\/[^\\"]*)/g, (_, a, u) => a + withBase(u))
        // srcset lists in the inline payload: \"srcSet\":\"/a.png 1x, /b.png 2x\" (and imageSrcSet in hints)
        .replace(/(\\"(?:srcSet|imageSrcSet)\\":\\")([^\\"]*)/g, (_, a, v) => a + srcset(v))
    );
  },
  txt(s) {
    // RSC payload files used by client navigation: "href":"/x", and preload hints :HL["/x.css","style"]
    return s
      .replace(new RegExp(`("(?:${ATTRS}|srcSet)":")(/[^"]*)`, "g"), (_, a, u) => a + withBase(u))
      .replace(/(:HL\[")(\/[^"]*)/g, (_, a, u) => a + withBase(u))
      .replace(/("(?:srcSet|imageSrcSet)":")([^"]*)/g, (_, a, v) => a + srcset(v));
  },
  css(s) {
    return s
      .replace(/url\((['"]?)(\/(?!\/)[^)'"]*)/g, (_, q, u) => `url(${q}${withBase(u)}`)
      .replace(/@import\s+(['"])(\/(?!\/)[^'"]*)/g, (_, q, u) => `@import ${q}${withBase(u)}`);
  },
  json(s) {
    return s.replace(/("(?:src|start_url|scope|id)"\s*:\s*")(\/[^"]*)/g, (_, a, u) => a + withBase(u));
  },
};

function srcset(v) {
  return v
    .split(",")
    .map((part) => part.replace(/^(\s*)(\S+)/, (_, ws, u) => ws + withBase(u)))
    .join(",");
}

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// 1. base path
let changed = 0;
if (BASE) {
  // Text files that ship from public/ (robots.txt, llms.txt …) are kept as written; every other .txt is a page payload.
  const publicFiles = new Set(walk(path.resolve("public")).map((f) => path.relative("public", f)));
  for (const file of walk(OUT)) {
    const ext = path.extname(file).toLowerCase();
    const rel = path.relative(OUT, file);
    const k =
      ext === ".html" ? "html"
      : ext === ".css" ? "css"
      : ext === ".webmanifest" ? "json"
      : (ext === ".txt" || ext === ".rsc") && !publicFiles.has(rel) ? "txt"
      : null;
    if (!k) continue;
    const before = fs.readFileSync(file, "utf8");
    const after = rewrite[k](before);
    if (after !== before) {
      fs.writeFileSync(file, after);
      changed++;
    }
  }
}

// 2. redirects (keep in step with redirects() in next.config.ts)
const APP_ROUTES = ["playground", "research", "home", "api-keys", "credits", "support", "logs", "usage", "account", "team", "billing", "welcome"];
const catalog = JSON.parse(fs.readFileSync("src/data/public-catalog.json", "utf8"));
const redirects = [
  ...catalog.data.models
    .filter((m) => m.kind !== "text")
    .map((m) => [`/models/${m.id}`, `/models/${m.slug}/`]),
  ...APP_ROUTES.map((r) => [`/${r}`, `/sign-in/?next=${encodeURIComponent("/" + r)}`]),
];
let stubs = 0;
for (const [from, to] of redirects) {
  const file = path.join(OUT, from, "index.html");
  if (fs.existsSync(file)) continue; // a real page lives here
  const dest = withBase(to);
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Redirecting…</title>
<meta name="robots" content="noindex"><link rel="canonical" href="${dest}">
<meta http-equiv="refresh" content="0; url=${dest}">
<script>location.replace(${JSON.stringify(dest)} + location.hash)</script></head>
<body><a href="${dest}">Continue</a></body></html>\n`;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  stubs++;
}

// 3. GitHub Pages: serve folders that start with "_"
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");

console.log(`pages-postbuild: base "${BASE || "/"}", ${changed} files rewritten, ${stubs} redirect pages`);
