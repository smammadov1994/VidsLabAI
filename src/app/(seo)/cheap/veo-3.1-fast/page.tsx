import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Cheapest Veo 3.1 Fast API — from $0.08/s · VidsLab",
    "description": "Veo 3.1 Fast API from $0.08/s at 720p, $0.10/s at 1080p, $0.25/s at 4K. Pay per second, failed generations free.",
    "path": "/cheap/veo-3.1-fast",
    "ogTitle": "VidsLab: Cheapest Veo 3.1 Fast API — from $0.08/s",
    "ogDescription": "Veo 3.1 Fast API from $0.08/s at 720p, $0.10/s at 1080p, $0.25/s at 4K. Pay per second, failed generations free.",
    "robots": "noindex,follow"
  }),
  alternates: { canonical: "/cheap/veo-3.1-fast", types: { "text/markdown": "/cheap/veo-3.1-fast.md" } },
};

export default function CheapVeo31FastPage() {
  return (
    <PublicShell path="/cheap/veo-3.1-fast">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/cheap">Cheap APIs</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Veo 3.1 Fast</span>
            </nav>
            <h1 className="vls-h1">Cheapest Veo 3.1 Fast API</h1>
            <p className="vls-lead">
              Veo 3.1 Fast on VidsLab is $0.08/s at 720p, $0.10/s at 1080p, $0.25/s at 4K. We don't have another platform's price for this model yet.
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
              <p className="vls-quote__k">Veo 3.1 Fast on VidsLab, from</p>
              <span className="vls-big">
                $0.08
                <small>/s</small>
              </span>
              <p className="vls-quote__at">at 720p, billed per second</p>
              <ul className="vls-rates">
                <li>
                  <span>720p</span>
                  <strong>$0.08/s</strong>
                </li>
                <li>
                  <span>1080p</span>
                  <strong>$0.10/s</strong>
                </li>
                <li>
                  <span>4K</span>
                  <strong>$0.25/s</strong>
                </li>
              </ul>
            </div>
          </aside>
        </header>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Need it cheaper?</h2>
            <p className="vls-sub">A lighter version of the same model, for drafts and volume.</p>
          </div>
          <div className="vls-cards">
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
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Call it from your code</h2>
            <p className="vls-sub">
              {"Getting a price is free and needs no key. Running it uses your VidsLab key. The model id is "}
              <code>veo-3.1-fast</code>
              .
            </p>
          </div>
          <div className="vls-code">
            <div className="vls-code__bar">
              <span className="vls-code__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              veo-3.1-fast · estimate, then generate
            </div>
            <pre>
              <code>
                {"curl -s https://vidslab.ai/v1/estimate \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"veo-3.1-fast\",\"input\":{\"prompt\":\"A product on a table\",\"resolution\":\"720p\",\"aspect_ratio\":\"9:16\"}}'\n\ncurl -s https://vidslab.ai/v1/generations \\\n  -H \"authorization: Bearer $VIDSLAB_API_KEY\" \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"veo-3.1-fast\",\"input\":{\"prompt\":\"A product on a table\",\"resolution\":\"720p\",\"aspect_ratio\":\"9:16\"}}'"}
              </code>
            </pre>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Related</h2>
          </div>
          <nav className="vls-chips" aria-label="Related">
            <a href="/create/text-to-video">Text to video</a>
            <a href="/create/image-to-video">Image to video</a>
            <a href="/create/video-with-audio">Video with audio</a>
            <a href="/models/google/veo-3.1-fast">Veo 3.1 Fast model page</a>
            <a href="/compare/seedance-2.5-flash-vs-veo-3.1-fast">Seedance 2.5 Flash vs Veo 3.1 Fast</a>
          </nav>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>How much does the Veo 3.1 Fast API cost?</h3>
              <p>
                Veo 3.1 Fast on VidsLab is $0.08/s at 720p, $0.10/s at 1080p, $0.25/s at 4K. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
              </p>
            </div>
            <div className="vls-qa">
              <h3>How does VidsLab's Veo 3.1 Fast price compare?</h3>
              <p>We don't have another platform's price for this model yet.</p>
            </div>
            <div className="vls-qa">
              <h3>How do I call the Veo 3.1 Fast API?</h3>
              <p>
                {"Send POST /v1/estimate with the model id veo-3.1-fast to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result."}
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
