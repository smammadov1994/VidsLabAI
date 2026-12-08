import { RootHtml } from "@/components/site/root-html";
import { FONT_PRELOADS } from "@/lib/stylesheets";
import { darkViewport } from "@/lib/site-metadata";

export const viewport = darkViewport("#050505");

export default function ModelsLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootHtml
      set="publicModels"
      htmlClassName="dark vla-site-public lp-js"
      bodyProps={{ className: "vla vla-public", "data-site": "public" }}
      preload={[FONT_PRELOADS.sans]}
    >
      {children}
    </RootHtml>
  );
}
