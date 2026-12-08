import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site-metadata";
import { pricingData } from "@/lib/pricing-data";
import { PublicShell } from "@/components/site/public-shell";
import { PricingHero } from "@/components/pricing/hero";
import { PricingCompare, PricingFaq, PricingPay, PricingWhy } from "@/components/pricing/sections";
import { AllPrices } from "@/components/pricing/all-prices";

const TITLE = "AI API Pricing — every model's per-second rate · VidsLab";
const DESCRIPTION = "Compare VidsLab API prices for video, image and audio models by resolution, option and billing unit. Pay for successful generations.";

const base = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/pricing",
  ogTitle: "VidsLab: AI API Pricing — every model's per-second rate",
});
export const metadata: Metadata = {
  ...base,
  alternates: { canonical: "/pricing", types: { "text/markdown": "/pricing.md" } },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "AI API Pricing",
  description: DESCRIPTION,
  url: "https://vidslab.ai/pricing",
};

/**
 * /pricing: the offer and the savings calculator, how you pay, why it costs less, the compare table, the FAQ and every
 * model's price. The live page draws all of it in the browser from the catalogue and the compare files; here the same
 * first state is rendered on the server from the saved copies, and only the calculator, the copy pill, the jump link
 * and the price table's search and tabs run in the browser.
 */
export default function PricingPage() {
  const data = pricingData();
  return (
    <PublicShell path="/pricing">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <link rel="stylesheet" href="/api-platform/pages/pricing.css" />
      <div className="vlpr">
        <PricingHero calc={data.calc} />
        <PricingPay count={data.count} />
        <PricingWhy seedance={data.seedance} />
        <PricingCompare data={data.compare} />
        <PricingFaq />
        <AllPrices models={data.models} />
      </div>
    </PublicShell>
  );
}
