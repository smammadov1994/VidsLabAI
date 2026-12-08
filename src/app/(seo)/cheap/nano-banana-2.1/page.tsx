import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Cheapest Nano Banana 2.1 API — from $0.03/image · VidsLab",
    "description": "Nano Banana 2.1 API from $0.03/image at 1K, $0.03/image at 2K, $0.04/image at 4K. Pay per image, failed generations free.",
    "path": "/cheap/nano-banana-2.1",
    "ogTitle": "VidsLab: Cheapest Nano Banana 2.1 API — from $0.03/image",
    "ogDescription": "Nano Banana 2.1 API from $0.03/image at 1K, $0.03/image at 2K, $0.04/image at 4K. Pay per image, failed generations free.",
    "robots": "noindex,follow"
  }),
  alternates: { canonical: "/cheap/nano-banana-2.1", types: { "text/markdown": "/cheap/nano-banana-2.1.md" } },
};

export default function CheapNanoBanana21Page() {
  return (
    <PublicShell path="/cheap/nano-banana-2.1">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/cheap">Cheap APIs</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Nano Banana 2.1</span>
            </nav>
            <h1 className="vls-h1">Cheapest Nano Banana 2.1 API</h1>
            <p className="vls-lead">
              Nano Banana 2.1 on VidsLab is $0.03/image at 1K, $0.03/image at 2K, $0.04/image at 4K. That is 25% under the highest listed rate at 1K (Sunra, $0.04, checked 2 Nov 2026).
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
              <p className="vls-quote__k">Nano Banana 2.1 on VidsLab, from</p>
              <span className="vls-big">
                $0.03
                <small>/image</small>
              </span>
              <p className="vls-quote__at">at 1K, billed per image</p>
              <ul className="vls-rates">
                <li>
                  <span>1K</span>
                  <strong>$0.03/image</strong>
                </li>
                <li>
                  <span>2K</span>
                  <strong>$0.03/image</strong>
                </li>
                <li>
                  <span>4K</span>
                  <strong>$0.04/image</strong>
                </li>
              </ul>
              <div className="vls-quote__cmp">
                <p className="vls-quote__k">At 1K, per image</p>
                <ul className="vls-meters">
                  <li className="is-us">
                    <span className="vls-meters__name">VidsLab</span>
                    <meter min="0" max="0.04" value="0.03" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.03/image</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Sume</span>
                    <meter min="0" max="0.04" value="0.0336" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.0336/image</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Sunra</span>
                    <meter min="0" max="0.04" value="0.04" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.04/image</span>
                  </li>
                </ul>
                <p className="vls-save">25% under the highest listed price</p>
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
            <h3 className="vls-h3">Text to image</h3>
            <p className="vls-note">Prices per image. Lowest in each column is marked.</p>
            <div className="vls-panel vls-tablewrap vls-g3 vls-tablewrap--plats">
              <table className="vls-table">
                <thead>
                  <tr>
                    <th scope="col">Platform</th>
                    <th scope="col" className="vls-num">1K</th>
                    <th scope="col" className="vls-num">2K</th>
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
                    <td data-label="1K" className="is-low">$0.03</td>
                    <td data-label="2K" className="is-low">$0.03</td>
                    <td data-label="4K" className="is-low">$0.04</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Sunra</span>
                        <span className="vls-plat__src">
                          <a href="https://sunra.ai/api/models" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="1K">$0.04</td>
                    <td data-label="2K">$0.05</td>
                    <td data-label="4K">$0.08</td>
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
                    <td data-label="1K">$0.0336</td>
                    <td data-label="2K">$0.0504</td>
                    <td data-label="4K">$0.1134</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Call it from your code</h2>
            <p className="vls-sub">
              {"Getting a price is free and needs no key. Running it uses your VidsLab key. The model id is "}
              <code>nano-banana-2.1</code>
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
              nano-banana-2.1 · estimate, then generate
            </div>
            <pre>
              <code>
                {"curl -s https://vidslab.ai/v1/estimate \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"nano-banana-2.1\",\"input\":{\"prompt\":\"A product on a table\",\"resolution\":\"1k\",\"aspect_ratio\":\"9:16\"}}'\n\ncurl -s https://vidslab.ai/v1/generations \\\n  -H \"authorization: Bearer $VIDSLAB_API_KEY\" \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"nano-banana-2.1\",\"input\":{\"prompt\":\"A product on a table\",\"resolution\":\"1k\",\"aspect_ratio\":\"9:16\"}}'"}
              </code>
            </pre>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Related</h2>
          </div>
          <nav className="vls-chips" aria-label="Related">
            <a href="/create/text-to-image">Text to image</a>
            <a href="/create/image-editing">Image editing</a>
            <a href="/models/google/nano-banana-2.1">Nano Banana 2.1 model page</a>
          </nav>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>How much does the Nano Banana 2.1 API cost?</h3>
              <p>
                Nano Banana 2.1 on VidsLab is $0.03/image at 1K, $0.03/image at 2K, $0.04/image at 4K. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
              </p>
            </div>
            <div className="vls-qa">
              <h3>How does VidsLab's Nano Banana 2.1 price compare?</h3>
              <p>That is 25% under the highest listed rate at 1K (Sunra, $0.04, checked 2 Nov 2026).</p>
            </div>
            <div className="vls-qa">
              <h3>How do I call the Nano Banana 2.1 API?</h3>
              <p>
                {"Send POST /v1/estimate with the model id nano-banana-2.1 to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result."}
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
