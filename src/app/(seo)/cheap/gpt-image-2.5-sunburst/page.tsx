import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Cheapest GPT Image 2.5 Sunburst API — from $0.02/image",
    "description": "GPT Image 2.5 Sunburst API from $0.02/image at 1K, $0.02/image at 2K, $0.03/image at 4K. Pay per image, failed generations free.",
    "path": "/cheap/gpt-image-2.5-sunburst",
    "ogTitle": "VidsLab: Cheapest GPT Image 2.5 Sunburst API — from $0.02/image",
    "ogDescription": "GPT Image 2.5 Sunburst API from $0.02/image at 1K, $0.02/image at 2K, $0.03/image at 4K. Pay per image, failed generations free.",
    "robots": "noindex,follow"
  }),
  alternates: { canonical: "/cheap/gpt-image-2.5-sunburst", types: { "text/markdown": "/cheap/gpt-image-2.5-sunburst.md" } },
};

export default function CheapGptImage25SunburstPage() {
  return (
    <PublicShell path="/cheap/gpt-image-2.5-sunburst">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/cheap">Cheap APIs</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">GPT Image 2.5 Sunburst</span>
            </nav>
            <h1 className="vls-h1">Cheapest GPT Image 2.5 Sunburst API</h1>
            <p className="vls-lead">
              GPT Image 2.5 Sunburst on VidsLab is $0.02/image at 1K, $0.02/image at 2K, $0.03/image at 4K. That is 90% under the highest listed rate at 1K (Fal, $0.2107, checked 2 Nov 2026).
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
              <p className="vls-quote__k">GPT Image 2.5 Sunburst on VidsLab, from</p>
              <span className="vls-big">
                $0.02
                <small>/image</small>
              </span>
              <p className="vls-quote__at">at 1K, billed per image</p>
              <ul className="vls-rates">
                <li>
                  <span>1K</span>
                  <strong>$0.02/image</strong>
                </li>
                <li>
                  <span>2K</span>
                  <strong>$0.02/image</strong>
                </li>
                <li>
                  <span>4K</span>
                  <strong>$0.03/image</strong>
                </li>
              </ul>
              <div className="vls-quote__cmp">
                <p className="vls-quote__k">At 1K, per image</p>
                <ul className="vls-meters">
                  <li className="is-us">
                    <span className="vls-meters__name">VidsLab</span>
                    <meter min="0" max="0.21072" value="0.02" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.02/image</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Fal</span>
                    <meter min="0" max="0.21072" value="0.21072" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.2107/image</span>
                  </li>
                </ul>
                <p className="vls-save">90% under the highest listed price</p>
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
                    <td data-label="1K" className="is-low">$0.02</td>
                    <td data-label="2K" className="is-low">$0.02</td>
                    <td data-label="4K" className="is-low">$0.03</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Fal</span>
                        <span className="vls-plat__src">
                          <a href="https://fal.ai/models/openai/gpt-image-2.5/sunburst/text-to-image" rel="noopener noreferrer">
                            Source
                          </a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="1K">$0.2107</td>
                    <td data-label="2K">$0.2211</td>
                    <td data-label="4K">$0.4003</td>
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
              <code>gpt-image-2.5-sunburst</code>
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
              gpt-image-2.5-sunburst · estimate, then generate
            </div>
            <pre>
              <code>
                {"curl -s https://vidslab.ai/v1/estimate \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"gpt-image-2.5-sunburst\",\"input\":{\"prompt\":\"A product on a table\",\"resolution\":\"1k\",\"aspect_ratio\":\"9:16\"}}'\n\ncurl -s https://vidslab.ai/v1/generations \\\n  -H \"authorization: Bearer $VIDSLAB_API_KEY\" \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"gpt-image-2.5-sunburst\",\"input\":{\"prompt\":\"A product on a table\",\"resolution\":\"1k\",\"aspect_ratio\":\"9:16\"}}'"}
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
            <a href="/models/openai/gpt-image-2.5-sunburst">GPT Image 2.5 Sunburst model page</a>
          </nav>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>How much does the GPT Image 2.5 Sunburst API cost?</h3>
              <p>
                GPT Image 2.5 Sunburst on VidsLab is $0.02/image at 1K, $0.02/image at 2K, $0.03/image at 4K. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
              </p>
            </div>
            <div className="vls-qa">
              <h3>How does VidsLab's GPT Image 2.5 Sunburst price compare?</h3>
              <p>That is 90% under the highest listed rate at 1K (Fal, $0.2107, checked 2 Nov 2026).</p>
            </div>
            <div className="vls-qa">
              <h3>How do I call the GPT Image 2.5 Sunburst API?</h3>
              <p>
                {"Send POST /v1/estimate with the model id gpt-image-2.5-sunburst to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result."}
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
