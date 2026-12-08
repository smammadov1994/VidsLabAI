import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Cheapest AI model APIs — 26 models · VidsLab",
    "description": "The lowest VidsLab rate for 26 models, each linked to its own price page. Failed generations cost nothing.",
    "path": "/cheap",
    "ogTitle": "VidsLab: Cheapest AI model APIs — 26 models",
    "ogDescription": "The lowest VidsLab rate for 26 models, each linked to its own price page. Failed generations cost nothing."
  }),
  alternates: { canonical: "/cheap", types: { "text/markdown": "/cheap.md" } },
};

export default function CheapPage() {
  return (
    <PublicShell path="/cheap">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Cheap APIs</span>
            </nav>
            <h1 className="vls-h1">Cheapest AI model APIs</h1>
            <p className="vls-lead">
              The lowest VidsLab rate for 26 models, each linked to its own price page. Failed generations cost nothing. Open a model to see every setting and how it compares with other platforms.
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
          <aside className="vls-hero__aside">
            <div className="vls-panel vls-quote">
              <p className="vls-quote__k">Lowest video prices, per second</p>
              <ul className="vls-meters">
                <li className="">
                  <span className="vls-meters__name">Seedance 2.0 Mini</span>
                  <meter min="0" max="0.04" value="0.03" aria-hidden="true" />
                  <span className="vls-meters__usd">$0.03/s</span>
                </li>
                <li className="">
                  <span className="vls-meters__name">Wan 2.6 Flash</span>
                  <meter min="0" max="0.04" value="0.03" aria-hidden="true" />
                  <span className="vls-meters__usd">$0.03/s</span>
                </li>
                <li className="">
                  <span className="vls-meters__name">Wan 2.6 I2V Flash</span>
                  <meter min="0" max="0.04" value="0.03" aria-hidden="true" />
                  <span className="vls-meters__usd">$0.03/s</span>
                </li>
                <li className="">
                  <span className="vls-meters__name">Grok Imagine Video 1.5</span>
                  <meter min="0" max="0.04" value="0.04" aria-hidden="true" />
                  <span className="vls-meters__usd">$0.04/s</span>
                </li>
                <li className="">
                  <span className="vls-meters__name">Hailuo 2.3 Fast</span>
                  <meter min="0" max="0.04" value="0.04" aria-hidden="true" />
                  <span className="vls-meters__usd">$0.04/s</span>
                </li>
              </ul>
            </div>
          </aside>
        </header>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Video models</h2>
          </div>
          <div className="vls-cards">
            <a className="vls-card" href="/cheap/gemini-omni-1.1-flash">
              <span className="vls-card__k">Google</span>
              <span className="vls-card__name">Gemini Omni 1.1 Flash</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.043</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/grok-imagine-video-1.5">
              <span className="vls-card__k">xAI</span>
              <span className="vls-card__name">Grok Imagine Video 1.5</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.04</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/hailuo-2.3">
              <span className="vls-card__k">MiniMax</span>
              <span className="vls-card__name">Hailuo 2.3</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.06</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/hailuo-2.3-fast">
              <span className="vls-card__k">MiniMax</span>
              <span className="vls-card__name">Hailuo 2.3 Fast</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.04</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/minimax-h3">
              <span className="vls-card__k">MiniMax</span>
              <span className="vls-card__name">MiniMax H3</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.045</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/seedance-2.0">
              <span className="vls-card__k">ByteDance</span>
              <span className="vls-card__name">Seedance 2.0</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.08</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/seedance-2.0-fast">
              <span className="vls-card__k">ByteDance</span>
              <span className="vls-card__name">Seedance 2.0 Fast</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.05</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/seedance-2.0-fast-face">
              <span className="vls-card__k">ByteDance</span>
              <span className="vls-card__name">Seedance 2.0 Fast Face</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.10</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/seedance-2.0-mini">
              <span className="vls-card__k">ByteDance</span>
              <span className="vls-card__name">Seedance 2.0 Mini</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.03</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/seedance-2.5">
              <span className="vls-card__k">ByteDance</span>
              <span className="vls-card__name">Seedance 2.5</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.09</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/seedance-2.5-flash">
              <span className="vls-card__k">ByteDance</span>
              <span className="vls-card__name">Seedance 2.5 Flash</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.085</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/veo-3.1">
              <span className="vls-card__k">Google</span>
              <span className="vls-card__name">Veo 3.1</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.72</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/veo-3.1-fast">
              <span className="vls-card__k">Google</span>
              <span className="vls-card__name">Veo 3.1 Fast</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.08</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/wan-2.6">
              <span className="vls-card__k">Alibaba</span>
              <span className="vls-card__name">Wan 2.6</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.07</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/wan-2.6-flash">
              <span className="vls-card__k">Alibaba</span>
              <span className="vls-card__name">Wan 2.6 Flash</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.03</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/wan-2.6-i2v">
              <span className="vls-card__k">Alibaba</span>
              <span className="vls-card__name">Wan 2.6 I2V</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.09</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/wan-2.6-i2v-flash">
              <span className="vls-card__k">Alibaba</span>
              <span className="vls-card__name">Wan 2.6 I2V Flash</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.03</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/wan-3.0">
              <span className="vls-card__k">Alibaba</span>
              <span className="vls-card__name">Wan 3.0</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.04</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Image models</h2>
          </div>
          <div className="vls-cards">
            <a className="vls-card" href="/cheap/gpt-image-2.5-flare">
              <span className="vls-card__k">OpenAI</span>
              <span className="vls-card__name">GPT Image 2.5 Flare</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.02</strong>
                {" per image"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/gpt-image-2.5-sunburst">
              <span className="vls-card__k">OpenAI</span>
              <span className="vls-card__name">GPT Image 2.5 Sunburst</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.02</strong>
                {" per image"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/grok-imagine-image-2.0">
              <span className="vls-card__k">xAI</span>
              <span className="vls-card__name">Grok Imagine Image 2.0</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.02</strong>
                {" per image"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/nano-banana">
              <span className="vls-card__k">Google</span>
              <span className="vls-card__name">Nano Banana</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.03</strong>
                {" per image"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/nano-banana-2">
              <span className="vls-card__k">Google</span>
              <span className="vls-card__name">Nano Banana 2</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.03</strong>
                {" per image"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/nano-banana-2.1">
              <span className="vls-card__k">Google</span>
              <span className="vls-card__name">Nano Banana 2.1</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.03</strong>
                {" per image"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/nano-banana-pro">
              <span className="vls-card__k">Google</span>
              <span className="vls-card__name">Nano Banana Pro</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.04</strong>
                {" per image"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/cheap/seedream-5.0-pro">
              <span className="vls-card__k">ByteDance</span>
              <span className="vls-card__name">Seedream 5.0 Pro</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.04</strong>
                {" per image"}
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
              <h3>Where do these prices come from?</h3>
              <p>
                Each price is VidsLab's lowest price today for that model. Where we have other platforms' published prices, the model's page shows them, with a link to the source and the date we checked.
              </p>
            </div>
            <div className="vls-qa">
              <h3>Does the lowest rate include every setting?</h3>
              <p>No. It is the cheapest setting, usually the lowest resolution. The model's page lists every setting and its price.</p>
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
