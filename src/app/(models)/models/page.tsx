import { PublicShell } from "@/components/site/public-shell";
import { ModelsCatalog } from "@/components/models/models-catalog";
import { catalogJsonLd, catalogMetadata, catalogView } from "@/lib/catalog-data";

export const metadata = catalogMetadata();

export default function ModelsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogJsonLd()) }} />
      <PublicShell path="/models">
        <ModelsCatalog view={catalogView()} />
      </PublicShell>
    </>
  );
}
