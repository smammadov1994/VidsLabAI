import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Cheapest Seedance 2.0 Fast API — from $0.05/s · VidsLab",
    "description": "Seedance 2.0 Fast API from $0.05/s at 480p, $0.11/s at 720p. Compared with 4 other platforms (checked 2 Nov 2026). Pay per second, failed generations free.",
    "path": "/cheap/seedance-2.0-fast",
    "ogTitle": "VidsLab: Cheapest Seedance 2.0 Fast API — from $0.05/s",
    "ogDescription": "Seedance 2.0 Fast API from $0.05/s at 480p, $0.11/s at 720p. Compared with 4 other platforms (checked 2 Nov 2026). Pay per second, failed generations free."
  }),
  alternates: { canonical: "/cheap/seedance-2.0-fast", types: { "text/markdown": "/cheap/seedance-2.0-fast.md" } },
};

export default function CheapSeedance20FastPage() {
  return (
    <PublicShell path="/cheap/seedance-2.0-fast">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/cheap">Cheap APIs</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Seedance 2.0 Fast</span>
            </nav>
            <h1 className="vls-h1">Cheapest Seedance 2.0 Fast API</h1>
            <p className="vls-lead">
              Seedance 2.0 Fast on VidsLab is $0.05/s at 480p, $0.11/s at 720p. That is 54% under the highest listed rate at 720p (Fal, $0.2419, checked 2 Nov 2026).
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
              <p className="vls-quote__k">Seedance 2.0 Fast on VidsLab, from</p>
              <span className="vls-big">
                $0.05
                <small>/s</small>
              </span>
              <p className="vls-quote__at">at 480p, billed per second</p>
              <ul className="vls-rates">
                <li>
                  <span>480p</span>
                  <strong>$0.05/s</strong>
                </li>
                <li>
                  <span>720p</span>
                  <strong>$0.11/s</strong>
                </li>
              </ul>
              <div className="vls-quote__cmp">
                <p className="vls-quote__k">At 720p, per second of video</p>
                <ul className="vls-meters">
                  <li className="is-us">
                    <span className="vls-meters__name">VidsLab</span>
                    <meter min="0" max="0.2419" value="0.11" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.11/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Sume</span>
                    <meter min="0" max="0.2419" value="0.1231" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.1231/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Kie</span>
                    <meter min="0" max="0.2419" value="0.124" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.124/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Higgsfield</span>
                    <meter min="0" max="0.2419" value="0.1715" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.1715/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Fal</span>
                    <meter min="0" max="0.2419" value="0.2419" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.2419/s</span>
                  </li>
                </ul>
                <p className="vls-save">54% under the highest listed price</p>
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
            <div className="vls-panel vls-tablewrap vls-g2 vls-tablewrap--plats">
              <table className="vls-table">
                <thead>
                  <tr>
                    <th scope="col">Platform</th>
                    <th scope="col" className="vls-num">480p</th>
                    <th scope="col" className="vls-num">720p</th>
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
                    <td data-label="480p" className="is-low">$0.05</td>
                    <td data-label="720p" className="is-low">$0.11</td>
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
                    <td data-label="720p">$0.1715</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Fal</span>
                        <span className="vls-plat__src">
                          <a href="https://fal.ai/models/bytedance/seedance-2.0/fast/text-to-video" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                    <td data-label="720p">$0.2419</td>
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
                    <td data-label="480p">$0.0585</td>
                    <td data-label="720p">$0.124</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Sume</span>
                        <span className="vls-plat__src">
                          <a href="https://www.sume.com/sume-api/pricing" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">$0.0572</td>
                    <td data-label="720p">$0.1231</td>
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
          <div className="vls-panel vls-tablewrap vls-g2">
            <table className="vls-table">
              <thead>
                <tr>
                  <th scope="col">Length</th>
                  <th scope="col" className="vls-num">480p</th>
                  <th scope="col" className="vls-num">720p</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">5 seconds</th>
                  <td data-label="480p">$0.25</td>
                  <td data-label="720p">$0.55</td>
                </tr>
                <tr>
                  <th scope="row">10 seconds</th>
                  <td data-label="480p">$0.50</td>
                  <td data-label="720p">$1.10</td>
                </tr>
                <tr>
                  <th scope="row">15 seconds</th>
                  <td data-label="480p">$0.75</td>
                  <td data-label="720p">$1.65</td>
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
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Call it from your code</h2>
            <p className="vls-sub">
              {"Getting a price is free and needs no key. Running it uses your VidsLab key. The model id is "}
              <code>seedance-2.0-fast</code>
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
              seedance-2.0-fast · estimate, then generate
            </div>
            <pre>
              <code>
                {"curl -s https://vidslab.ai/v1/estimate \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"seedance-2.0-fast\",\"input\":{\"prompt\":\"A product on a table\",\"resolution\":\"480p\",\"duration\":4,\"aspect_ratio\":\"9:16\"}}'\n\ncurl -s https://vidslab.ai/v1/generations \\\n  -H \"authorization: Bearer $VIDSLAB_API_KEY\" \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"seedance-2.0-fast\",\"input\":{\"prompt\":\"A product on a table\",\"resolution\":\"480p\",\"duration\":4,\"aspect_ratio\":\"9:16\"}}'"}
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
            <a href="/models/bytedance/seedance-2.0-fast">Seedance 2.0 Fast model page</a>
          </nav>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>How much does the Seedance 2.0 Fast API cost?</h3>
              <p>
                Seedance 2.0 Fast on VidsLab is $0.05/s at 480p, $0.11/s at 720p. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
              </p>
            </div>
            <div className="vls-qa">
              <h3>How does VidsLab's Seedance 2.0 Fast price compare?</h3>
              <p>That is 54% under the highest listed rate at 720p (Fal, $0.2419, checked 2 Nov 2026).</p>
            </div>
            <div className="vls-qa">
              <h3>How do I call the Seedance 2.0 Fast API?</h3>
              <p>
                {"Send POST /v1/estimate with the model id seedance-2.0-fast to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result."}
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
