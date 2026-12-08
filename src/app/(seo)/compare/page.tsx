import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Compare AI video APIs — 15 pairs · VidsLab",
    "description": "Side-by-side API prices, clip lengths and inputs for 15 pairs of AI video models. Quality is not ranked.",
    "path": "/compare",
    "ogTitle": "VidsLab: Compare AI video APIs — 15 pairs",
    "ogDescription": "Side-by-side API prices, clip lengths and inputs for 15 pairs of AI video models. Quality is not ranked."
  }),
  alternates: { canonical: "/compare", types: { "text/markdown": "/compare.md" } },
};

export default function ComparePage() {
  return (
    <PublicShell path="/compare">
    <article>
      <div className="vls">
        <header className="vls-hero vls-hero--solo">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Compare</span>
            </nav>
            <h1 className="vls-h1">Compare AI video APIs</h1>
            <p className="vls-lead">
              Side-by-side API prices, clip lengths and inputs for 15 pairs of AI video models. Quality is not ranked.
            </p>
            <div className="vls-cta">
              <a className="lp-btn lp-btn--primary vls-btn" href="/sign-in?mode=up&next=%2Fapi-keys">Get an API key</a>
              <a className="lp-btn vls-btn vls-btn--alt" href="https://docs.vidslab.ai/" target="_blank" rel="noopener">View docs</a>
            </div>
            <p className="vls-checked">
              <span className="vls-checked__dot" aria-hidden="true" />
              <span>
                {"Prices checked "}
                <time dateTime="2026-11-02">2 Nov 2026</time>
              </span>
            </p>
          </div>
        </header>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Pick a pair</h2>
          </div>
          <div className="vls-cards">
            <a className="vls-card" href="/compare/kling-4.0-vs-seedance-2.5">
              <span className="vls-card__name">Kling 4.0 vs Seedance 2.5</span>
              <span className="vls-card__note">From-prices, lowest setting</span>
              <span className="vls-card__price">
                <strong>$0.135/s</strong>
                {" vs "}
                <strong>$0.09/s</strong>
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/compare/seedance-2.5-vs-veo-3.1">
              <span className="vls-card__name">Seedance 2.5 vs Veo 3.1</span>
              <span className="vls-card__note">From-prices, lowest setting</span>
              <span className="vls-card__price">
                <strong>$0.09/s</strong>
                {" vs "}
                <strong>$0.72/s</strong>
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/compare/seedance-2.5-vs-wan-3.0">
              <span className="vls-card__name">Seedance 2.5 vs Wan 3.0</span>
              <span className="vls-card__note">From-prices, lowest setting</span>
              <span className="vls-card__price">
                <strong>$0.09/s</strong>
                {" vs "}
                <strong>$0.04/s</strong>
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/compare/seedance-2.5-vs-seedance-2.5-flash">
              <span className="vls-card__name">Seedance 2.5 vs Seedance 2.5 Flash</span>
              <span className="vls-card__note">From-prices, lowest setting</span>
              <span className="vls-card__price">
                <strong>$0.09/s</strong>
                {" vs "}
                <strong>$0.085/s</strong>
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/compare/seedance-2.0-vs-seedance-2.5">
              <span className="vls-card__name">Seedance 2.0 vs Seedance 2.5</span>
              <span className="vls-card__note">From-prices, lowest setting</span>
              <span className="vls-card__price">
                <strong>$0.08/s</strong>
                {" vs "}
                <strong>$0.09/s</strong>
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/compare/kling-4.0-vs-veo-3.1">
              <span className="vls-card__name">Kling 4.0 vs Veo 3.1</span>
              <span className="vls-card__note">From-prices, lowest setting</span>
              <span className="vls-card__price">
                <strong>$0.135/s</strong>
                {" vs "}
                <strong>$0.72/s</strong>
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/compare/seedance-2.5-flash-vs-veo-3.1-fast">
              <span className="vls-card__name">Seedance 2.5 Flash vs Veo 3.1 Fast</span>
              <span className="vls-card__note">From-prices, lowest setting</span>
              <span className="vls-card__price">
                <strong>$0.085/s</strong>
                {" vs "}
                <strong>$0.08/s</strong>
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/compare/gemini-omni-1.2-flash-vs-kling-4.0">
              <span className="vls-card__name">Gemini Omni 1.2 Flash vs Kling 4.0</span>
              <span className="vls-card__note">From-prices, lowest setting</span>
              <span className="vls-card__price">
                <strong>$0.019/s</strong>
                {" vs "}
                <strong>$0.135/s</strong>
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/compare/gemini-omni-1.2-flash-vs-magi-2">
              <span className="vls-card__name">Gemini Omni 1.2 Flash vs MAGI-2</span>
              <span className="vls-card__note">From-prices, lowest setting</span>
              <span className="vls-card__price">
                <strong>$0.019/s</strong>
                {" vs "}
                <strong>$0.075/s</strong>
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/compare/gemini-omni-1.2-flash-vs-seedance-2.5">
              <span className="vls-card__name">Gemini Omni 1.2 Flash vs Seedance 2.5</span>
              <span className="vls-card__note">From-prices, lowest setting</span>
              <span className="vls-card__price">
                <strong>$0.019/s</strong>
                {" vs "}
                <strong>$0.09/s</strong>
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/compare/gemini-omni-1.2-flash-vs-seedance-2.5-boost">
              <span className="vls-card__name">Gemini Omni 1.2 Flash vs Seedance 2.5 Boost</span>
              <span className="vls-card__note">From-prices, lowest setting</span>
              <span className="vls-card__price">
                <strong>$0.019/s</strong>
                {" vs "}
                <strong>$0.27/s</strong>
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/compare/gemini-omni-1.2-flash-vs-vidslab-video-flash">
              <span className="vls-card__name">Gemini Omni 1.2 Flash vs VidsLab 1.5</span>
              <span className="vls-card__note">From-prices, lowest setting</span>
              <span className="vls-card__price">
                <strong>$0.019/s</strong>
                {" vs "}
                <strong>$0.04/s</strong>
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/compare/gemini-omni-1.2-flash-vs-vidra-3.0">
              <span className="vls-card__name">Gemini Omni 1.2 Flash vs Vidra 3.0</span>
              <span className="vls-card__note">From-prices, lowest setting</span>
              <span className="vls-card__price">
                <strong>$0.019/s</strong>
                {" vs "}
                <strong>$0.10/s</strong>
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/compare/gemini-omni-1.2-flash-vs-wan-4-preview">
              <span className="vls-card__name">Gemini Omni 1.2 Flash vs Wan 4 Preview</span>
              <span className="vls-card__note">From-prices, lowest setting</span>
              <span className="vls-card__price">
                <strong>$0.019/s</strong>
                {" vs "}
                <strong>$0.025/s</strong>
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/compare/gemini-omni-1.2-flash-vs-wan-4-prime">
              <span className="vls-card__name">Gemini Omni 1.2 Flash vs Wan 4 Prime</span>
              <span className="vls-card__note">From-prices, lowest setting</span>
              <span className="vls-card__price">
                <strong>$0.019/s</strong>
                {" vs "}
                <strong>$0.058/s</strong>
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
          </div>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>Do these pages rank quality?</h3>
              <p>
                No. Each page compares price, length, resolution, aspect ratio, sound and reference inputs, and says which model fits which job.
              </p>
            </div>
            <div className="vls-qa">
              <h3>Why so few pairs?</h3>
              <p>These are the video models people compare most. We keep the list short so each page stays useful.</p>
            </div>
            <div className="vls-qa">
              <h3>Are failed generations billed?</h3>
              <p>
                A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
              </p>
            </div>
          </div>
        </section>
        <section className="vls-end">
          <div className="vls-end__card">
            <div className="vls-end__text">
              <h2 className="vls-end__h">One key. Every model. Failed calls are free.</h2>
              <p className="vls-end__p">Add credit, make a key and call any model. You only pay when a generation works.</p>
            </div>
            <div className="vls-cta">
              <a className="lp-btn lp-btn--primary vls-btn" href="/sign-in?mode=up&next=%2Fapi-keys">Get an API key</a>
              <a className="lp-btn vls-btn vls-btn--alt" href="/models">See all models</a>
            </div>
          </div>
        </section>
        <nav className="vls-chips" aria-label="More from VidsLab">
          <a href="/models">Models</a>
          <a href="/pricing">Pricing</a>
          <a href="/create">Jobs</a>
          <a href="/api-keys">Get an API key</a>
        </nav>
      </div>
    </article>
    </PublicShell>
  );
}
