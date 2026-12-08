import { RootHtml } from "@/components/site/root-html";
import { FONT_PRELOADS } from "@/lib/stylesheets";
import { darkViewport } from "@/lib/site-metadata";

export const viewport = darkViewport("#000000");

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootHtml
      set="home"
      htmlClassName="vla-site-public lp-js"
      bodyProps={{ "data-page": "landing", "data-site": "public" }}
      preload={[FONT_PRELOADS.sans, FONT_PRELOADS.serif]}
    >
      {children}
    </RootHtml>
  );
}
