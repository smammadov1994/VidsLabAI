import { notFound, permanentRedirect } from "next/navigation";
import { PublicShell } from "@/components/site/public-shell";
import { ModelsCatalog } from "@/components/models/models-catalog";
import { MODELS, catalogView, modelMetadata, pageModel } from "@/lib/catalog-data";

type Params = { vendor: string; model: string };

// The model decides the whole page (404, the redirect to its own maker, the frame's data-server-page), so there is no
// model-independent shell to share between links; every listed model is prerendered anyway.
export const instant = false;

/** Every model with a public page (text models have none: their address 404s, as on the live site). */
export function generateStaticParams(): Params[] {
  return MODELS.filter((m) => m.kind !== "text").map((m) => ({ vendor: m.company?.slug || "", model: m.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const m = pageModel(decodeURIComponent((await params).model));
  return m ? modelMetadata(m) : {};
}

/** A model's public page: the market with that model's preview open over it. */
export default async function ModelPage({ params }: { params: Promise<Params> }) {
  const { vendor, model } = await params;
  const m = pageModel(decodeURIComponent(model));
  if (!m) notFound();
  // Another maker in the address goes to the model's own (a 301 on the live site).
  if (vendor !== m.company?.slug) permanentRedirect(`/models/${m.slug}`);
  return (
    <PublicShell path={`/models/${m.slug}`}>
      <ModelsCatalog view={catalogView()} modelId={m.id} />
    </PublicShell>
  );
}
