import { RootHtml } from "@/components/site/root-html";
import { FONT_PRELOADS } from "@/lib/stylesheets";

export const viewport = { width: "device-width", initialScale: 1 };

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootHtml set="auth" htmlClassName="dark" preload={[FONT_PRELOADS.geist]}>
      {children}
    </RootHtml>
  );
}
