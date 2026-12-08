import { RootHtml } from "@/components/site/root-html";
import { FONT_PRELOADS } from "@/lib/stylesheets";
import { darkViewport } from "@/lib/site-metadata";

export const viewport = darkViewport("#050505");

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootHtml set="app" htmlClassName="dark" bodyProps={{ className: "vla" }} preload={[FONT_PRELOADS.sans]}>
      {children}
    </RootHtml>
  );
}
