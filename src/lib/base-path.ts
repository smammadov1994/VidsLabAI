/**
 * The sub-path the site is served from: "" normally, "/VidsLabAI" in the GitHub Pages build (set by next.config.ts).
 * Server-rendered pages get the prefix from scripts/pages-postbuild.mjs; this covers what runs in the browser.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** "/pricing" -> "/VidsLabAI/pricing". Leaves absolute, protocol-relative and already-prefixed URLs alone. */
export function withBase(url: string): string {
  if (!BASE_PATH || !url.startsWith("/") || url.startsWith("//")) return url;
  if (url === BASE_PATH || /^[/?#]/.test(url.slice(BASE_PATH.length)) && url.startsWith(BASE_PATH)) return url;
  return BASE_PATH + url;
}

/** A path as the site's own routes see it: the base path and any trailing slash removed. */
export function routePath(pathname: string): string {
  const p = BASE_PATH && pathname.startsWith(BASE_PATH) ? pathname.slice(BASE_PATH.length) || "/" : pathname;
  return p.length > 1 ? p.replace(/\/+$/, "") : p;
}

/**
 * Inline script for the Pages build. Root paths that client components set after the page has loaded (cards that
 * mount on scroll, a logo that changes with the calculator) get the base path as soon as they reach the DOM, and so
 * do history entries. Runs before hydration; the server HTML is already prefixed, so it only ever touches new values.
 */
export function basePathScript(base: string): string {
  return `(()=>{const B=${JSON.stringify(base)};
const fix=u=>typeof u==="string"&&u[0]==="/"&&u[1]!=="/"&&!(u===B||u.startsWith(B)&&/^[/?#]/.test(u.slice(B.length)))?B+u:u;
const set=(fn=>function(s,t,u){return fn.call(this,s,t,u==null?u:fix(String(u)))});
history.pushState=set(history.pushState);history.replaceState=set(history.replaceState);
const A=["href","src","action","poster"];
const one=el=>{for(const a of A){const v=el.getAttribute(a);if(v){const f=fix(v);if(f!==v)el.setAttribute(a,f)}}
const ss=el.getAttribute("srcset");if(ss&&/(^|,\\s*)\\/(?!\\/)/.test(ss)){const f=ss.split(",").map(p=>p.replace(/^(\\s*)(\\S+)/,(m,w,u)=>w+fix(u))).join(",");if(f!==ss)el.setAttribute("srcset",f)}};
const all=n=>{if(n.nodeType!==1)return;one(n);for(const el of n.querySelectorAll("[href],[src],[srcset],[action],[poster]"))one(el)};
new MutationObserver(rs=>{for(const r of rs){if(r.type==="attributes")one(r.target);else for(const n of r.addedNodes)all(n)}})
.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:A.concat("srcset")});})();`;
}
