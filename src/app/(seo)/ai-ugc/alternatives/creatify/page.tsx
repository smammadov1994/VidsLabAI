import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Creatify alternative for AI UGC — VidsLab",
    "description": "Comparing Creatify for AI UGC? VidsLab is one API key for UGC images and talking video. Failed generations are free.",
    "path": "/ai-ugc/alternatives/creatify",
    "ogTitle": "VidsLab: Creatify alternative for AI UGC — VidsLab",
    "ogDescription": "Comparing Creatify for AI UGC? VidsLab is one API key for UGC images and talking video. Failed generations are free.",
    "robots": "noindex,follow"
  }),
  alternates: { canonical: "/ai-ugc/alternatives/creatify", types: { "text/markdown": "/ai-ugc/alternatives/creatify.md" } },
};

export default function AiUgcAlternativesCreatifyPage() {
  return (
    <PublicShell path="/ai-ugc/alternatives/creatify">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/ai-ugc">AI UGC</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Creatify alternative</span>
            </nav>
            <h1 className="vls-h1">Creatify alternative for AI UGC</h1>
            <p className="vls-lead">
              Comparing Creatify for UGC? Here is what VidsLab offers and what to check. We don't list Creatify's prices or features, because they change without notice.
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
              <p className="vls-quote__k">What it costs on VidsLab</p>
              <ul className="vls-rates vls-rates--big">
                <li>
                  <span>VidsLab-Image 1.5</span>
                  <strong>$0.09/image</strong>
                </li>
                <li>
                  <span>VidsLab 1.5</span>
                  <strong>$0.04/s</strong>
                </li>
              </ul>
              <p className="vls-quote__at">Pay only for calls that work. Failed generations are free.</p>
            </div>
          </aside>
        </header>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">What VidsLab offers</h2>
          </div>
          <div className="vls-cards">
            <a className="vls-card" href="/models/vidslab/ugc-image-1">
              <span className="vls-card__k">image</span>
              <span className="vls-card__name">VidsLab-Image 1.5</span>
              <span className="vls-card__note">Our own model for realistic phone-shot UGC people.</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.09</strong>
                {" per image"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/models/vidslab/vidslab-video-flash">
              <span className="vls-card__k">video</span>
              <span className="vls-card__name">VidsLab 1.5</span>
              <span className="vls-card__note">
                Fast video generation from a prompt or start frame. Choose Talking Video for a spoken script and optional voice reference from any playable audio or video. One 10-second video in 16:9 or 9:16.
              </span>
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
            <h2 className="vls-h2">Before you switch</h2>
          </div>
          <div className="vls-duo">
            <div className="vls-panel vls-list">
              <h3 className="vls-h3">What to check</h3>
              <ul>
                <li>Every setting has its own price, on the model page and on /pricing.</li>
                <li>A failed generation costs nothing: its hold is released.</li>
                <li>Get a free quote with POST /v1/estimate before you run a batch.</li>
              </ul>
            </div>
            <div className="vls-panel vls-list">
              <h3 className="vls-h3">When Creatify may fit better</h3>
              <ul>
                <li>You need a workflow VidsLab's systems don't run. The steps VidsLab does run are on the UGC pages.</li>
                <li>You already have spend committed with them that you would rather use first.</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Keep reading</h2>
          </div>
          <nav className="vls-chips" aria-label="Related">
            <a href="/ai-ugc">AI UGC</a>
            <a href="/ai-ugc/for-apps">For apps</a>
            <a href="/ai-ugc/for-saas">For SaaS</a>
            <a href="/ai-ugc/api">API</a>
            <a href="/ai-ugc/alternatives/arcads">Arcads alternative</a>
            <a href="/ai-ugc/alternatives/creatify">Creatify alternative</a>
          </nav>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>How much does UGC cost on VidsLab, if I am comparing Creatify?</h3>
              <p>
                VidsLab-Image 1.5 from $0.09 per image; VidsLab 1.5 from $0.04 per second. Each model call has its own price, and a full ad has no fixed price. Get a free quote first with POST /v1/estimate.
              </p>
            </div>
            <div className="vls-qa">
              <h3>What would I have to change in a call?</h3>
              <p>
                {"One request shape covers every model: POST /v1/generations with a VidsLab model id and the inputs, then GET /v1/generations/{id}. The model page shows the id and the options."}
              </p>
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
