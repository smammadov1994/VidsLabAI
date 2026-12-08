import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Cheapest Seedance 2.0 API — from $0.08/s · VidsLab",
    "description": "Seedance 2.0 API from $0.08/s at 480p, $0.15/s at 720p, $0.40/s at 1080p. Pay per second, failed generations free.",
    "path": "/cheap/seedance-2.0",
    "ogTitle": "VidsLab: Cheapest Seedance 2.0 API — from $0.08/s",
    "ogDescription": "Seedance 2.0 API from $0.08/s at 480p, $0.15/s at 720p, $0.40/s at 1080p. Pay per second, failed generations free."
  }),
  alternates: { canonical: "/cheap/seedance-2.0", types: { "text/markdown": "/cheap/seedance-2.0.md" } },
};

export default function CheapSeedance20Page() {
  return (
    <PublicShell path="/cheap/seedance-2.0">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/cheap">Cheap APIs</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Seedance 2.0</span>
            </nav>
            <h1 className="vls-h1">Cheapest Seedance 2.0 API</h1>
            <p className="vls-lead">
              Seedance 2.0 on VidsLab is $0.08/s at 480p, $0.15/s at 720p, $0.40/s at 1080p, $0.83/s at 4K. That is 50% under the highest listed rate at 720p (Fal, $0.3034, checked 2 Nov 2026).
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
              <p className="vls-quote__k">Seedance 2.0 on VidsLab, from</p>
              <span className="vls-big">
                $0.08
                <small>/s</small>
              </span>
              <p className="vls-quote__at">at 480p, billed per second</p>
              <ul className="vls-rates">
                <li>
                  <span>480p</span>
                  <strong>$0.08/s</strong>
                </li>
                <li>
                  <span>720p</span>
                  <strong>$0.15/s</strong>
                </li>
                <li>
                  <span>1080p</span>
                  <strong>$0.40/s</strong>
                </li>
                <li>
                  <span>4K</span>
                  <strong>$0.83/s</strong>
                </li>
              </ul>
              <div className="vls-quote__cmp">
                <p className="vls-quote__k">At 720p, per second of video</p>
                <ul className="vls-meters">
                  <li className="is-us">
                    <span className="vls-meters__name">VidsLab</span>
                    <meter min="0" max="0.3034" value="0.15" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.15/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Kie</span>
                    <meter min="0" max="0.3034" value="0.205" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.205/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Higgsfield</span>
                    <meter min="0" max="0.3034" value="0.294" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.294/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Fal</span>
                    <meter min="0" max="0.3034" value="0.3034" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.3034/s</span>
                  </li>
                </ul>
                <p className="vls-save">50% under the highest listed price</p>
              </div>
            </div>
          </aside>
        </header>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">How the published rates compare</h2>
            <p className="vls-sub">
              Other platforms' published prices for the same model. Each one links to its source, with the date we checked it.
            </p>
          </div>
          <div className="vls-block">
            <h3 className="vls-h3">Text to video</h3>
            <p className="vls-note">Prices per second of video. Lowest in each column is marked.</p>
            <div className="vls-panel vls-tablewrap vls-tablewrap--plats">
              <table className="vls-table">
                <thead>
                  <tr>
                    <th scope="col">Platform</th>
                    <th scope="col" className="vls-num">480p</th>
                    <th scope="col" className="vls-num">720p</th>
                    <th scope="col" className="vls-num">1080p</th>
                    <th scope="col" className="vls-num">4K</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="is-us">
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">VidsLab</span>
                        <span className="vls-plat__src">Our price today</span>
                      </span>
                    </th>
                    <td data-label="480p" className="is-low">$0.08</td>
                    <td data-label="720p" className="is-low">$0.15</td>
                    <td data-label="1080p" className="is-low">$0.40</td>
                    <td data-label="4K" className="is-low">$0.83</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Higgsfield</span>
                        <span className="vls-plat__src">
                          <a href="https://higgsfield.ai/blog/seedance-2-0-pricing-2026" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                    <td data-label="720p">$0.294</td>
                    <td data-label="1080p">$0.588</td>
                    <td data-label="4K">$1.274</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Fal</span>
                        <span className="vls-plat__src">
                          <a href="https://fal.ai/models/bytedance/seedance-2.0/text-to-video" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                    <td data-label="720p">$0.3034</td>
                    <td data-label="1080p">$0.682</td>
                    <td data-label="4K">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Kie</span>
                        <span className="vls-plat__src">
                          <a href="https://kie.ai/pricing" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">$0.095</td>
                    <td data-label="720p">$0.205</td>
                    <td data-label="1080p">$0.51</td>
                    <td data-label="4K">$1.04</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">What a clip costs</h2>
            <p className="vls-sub">The full price of a clip at each length. You pay per second, nothing else.</p>
          </div>
          <div className="vls-panel vls-tablewrap">
            <table className="vls-table">
              <thead>
                <tr>
                  <th scope="col">Length</th>
                  <th scope="col" className="vls-num">480p</th>
                  <th scope="col" className="vls-num">720p</th>
                  <th scope="col" className="vls-num">1080p</th>
                  <th scope="col" className="vls-num">4K</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">5 seconds</th>
                  <td data-label="480p">$0.40</td>
                  <td data-label="720p">$0.75</td>
                  <td data-label="1080p">$2.00</td>
                  <td data-label="4K">$4.15</td>
                </tr>
                <tr>
                  <th scope="row">10 seconds</th>
                  <td data-label="480p">$0.80</td>
                  <td data-label="720p">$1.50</td>
                  <td data-label="1080p">$4.00</td>
                  <td data-label="4K">$8.30</td>
                </tr>
                <tr>
                  <th scope="row">15 seconds</th>
                  <td data-label="480p">$1.20</td>
                  <td data-label="720p">$2.25</td>
                  <td data-label="1080p">$6.00</td>
                  <td data-label="4K">$12.45</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Need it cheaper?</h2>
            <p className="vls-sub">A lighter version of the same model, for drafts and volume.</p>
          </div>
          <div className="vls-cards">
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
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Call it from your code</h2>
            <p className="vls-sub">
              {"Getting a price is free and needs no key. Running it uses your VidsLab key. The model id is "}
              <code>seedance-2.0</code>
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
              seedance-2.0 · estimate, then generate
            </div>
            <pre>
              <code>
                {"curl -s https://vidslab.ai/v1/estimate \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"seedance-2.0\",\"input\":{\"prompt\":\"A product on a table\",\"resolution\":\"480p\",\"duration\":4,\"aspect_ratio\":\"9:16\"}}'\n\ncurl -s https://vidslab.ai/v1/generations \\\n  -H \"authorization: Bearer $VIDSLAB_API_KEY\" \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"seedance-2.0\",\"input\":{\"prompt\":\"A product on a table\",\"resolution\":\"480p\",\"duration\":4,\"aspect_ratio\":\"9:16\"}}'"}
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
            <a href="/create/first-and-last-frame">First and last frame</a>
            <a href="/models/bytedance/seedance-2.0">Seedance 2.0 model page</a>
            <a href="/compare/seedance-2.0-vs-seedance-2.5">Seedance 2.0 vs Seedance 2.5</a>
          </nav>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>How much does the Seedance 2.0 API cost?</h3>
              <p>
                Seedance 2.0 on VidsLab is $0.08/s at 480p, $0.15/s at 720p, $0.40/s at 1080p, $0.83/s at 4K. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
              </p>
            </div>
            <div className="vls-qa">
              <h3>How does VidsLab's Seedance 2.0 price compare?</h3>
              <p>That is 50% under the highest listed rate at 720p (Fal, $0.3034, checked 2 Nov 2026).</p>
            </div>
            <div className="vls-qa">
              <h3>How do I call the Seedance 2.0 API?</h3>
              <p>
                {"Send POST /v1/estimate with the model id seedance-2.0 to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result."}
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
