import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site-metadata";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { RevealOnScroll } from "@/components/site/reveal";
import { Announce, Hero } from "@/components/home/hero";
import { HeroProbe } from "@/components/home/hero-claim";
import { Strip } from "@/components/home/strip";
import { Sota } from "@/components/home/sota";
import { Models } from "@/components/home/models";
import { BuildWith } from "@/components/home/build-with";
import { Build } from "@/components/home/build";
import { Faq } from "@/components/home/faq";
import { HashLinks } from "@/components/home/hash-links";
import { HOME_JSON_LD } from "@/data/home";

const base = pageMetadata({
  title: "VidsLab · Same models, for less · Video, Image & Audio Model API",
  description:
    "VidsLab is one API for every top video, image and audio model, each at the lowest price, and failed calls cost nothing.",
  path: "/",
  ogTitle: "VidsLab: one API key for every image, video and audio model",
  ogDescription: "One API for every top video, image and audio model, each at the lowest price. Failed calls cost nothing.",
});

export const metadata: Metadata = { ...base, other: { "vidslab-docs": "https://vidslab.ai/docs" } };

export default function HomePage() {
  return (
    <>
      {HOME_JSON_LD.map((ld) => (
        <script
          key={ld["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }}
        />
      ))}
      <Announce />
      <SiteNav onHome />
      <main id="main">
        <Hero />
        <Strip />
        <Sota />
        <Models />
        <BuildWith />
        <Build />
        <Faq />
      </main>
      <SiteFooter onHome />
      <HeroProbe />
      <RevealOnScroll />
      <HashLinks />
    </>
  );
}
