import type { ReactNode } from "react";
import { SiteNav } from "./site-nav";
import { SiteFooter } from "./site-footer";
import { RevealOnScroll } from "./reveal";

/**
 * The public app pages (/pricing, /models, /alternatives, /create) on the live site:
 * the landing nav, then #vla-root > main#vla-main > #vla-page holding the page, then the footer.
 * `path` is the page's own URL path: the live site marks #vla-root with data-server-page="/vidslab-api<path>",
 * which some of its CSS keys off (e.g. the compact table cells on phones).
 */
export function PublicShell({ path, children }: { path: string; children: ReactNode }) {
  return (
    <>
      <SiteNav />
      <div id="vla-root" data-public="1" data-server-page={`/vidslab-api${path}`}>
        <main id="vla-main" className="vla-main">
          <div id="vla-page" className="vla-page">
            {children}
          </div>
        </main>
      </div>
      <SiteFooter />
      <RevealOnScroll />
    </>
  );
}
