import { RootHtml } from "@/components/site/root-html";
import { FONT_PRELOADS } from "@/lib/stylesheets";
import { darkViewport } from "@/lib/site-metadata";

export const viewport = darkViewport("#0a0a0a");

/** Static pages (legal, about, FAQ, contact). The live site's body class is literally "lg ". */
export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootHtml set="legal" bodyProps={{ className: "lg " }} preload={[FONT_PRELOADS.sans]}>
      {children}
    </RootHtml>
  );
}
