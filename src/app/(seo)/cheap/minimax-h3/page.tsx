import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Cheapest MiniMax H3 API — from $0.045/s · VidsLab",
    "description": "MiniMax H3 API from $0.045/s at 768p, $0.08/s at 2K. Compared with Fal, Higgsfield (checked 2 Nov 2026). Pay per second, failed generations free.",
    "path": "/cheap/minimax-h3",
    "ogTitle": "VidsLab: Cheapest MiniMax H3 API — from $0.045/s",
    "ogDescription": "MiniMax H3 API from $0.045/s at 768p, $0.08/s at 2K. Compared with Fal, Higgsfield (checked 2 Nov 2026). Pay per second, failed generations free.",
    "robots": "noindex,follow"
  }),
  alternates: { canonical: "/cheap/minimax-h3", types: { "text/markdown": "/cheap/minimax-h3.md" } },
};

export default function CheapMinimaxH3Page() {
  return (
    <PublicShell path="/cheap/minimax-h3">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/cheap">Cheap APIs</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">MiniMax H3</span>
            </nav>
            <h1 className="vls-h1">Cheapest MiniMax H3 API</h1>
            <p className="vls-lead">
              MiniMax H3 on VidsLab is $0.045/s at 768p, $0.08/s at 2K. That is 16% under the highest listed rate at 768p (Fal, $0.06, checked 2 Nov 2026).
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
              <p className="vls-quote__k">MiniMax H3 on VidsLab, from</p>
              <span className="vls-big">
                $0.045
                <small>/s</small>
              </span>
              <p className="vls-quote__at">at 768p, billed per second</p>
              <ul className="vls-rates">
                <li>
                  <span>768p</span>
                  <strong>$0.045/s</strong>
                </li>
                <li>
                  <span>2K</span>
                  <strong>$0.08/s</strong>
                </li>
              </ul>
              <div className="vls-quote__cmp">
                <p className="vls-quote__k">At 768p, per second of video</p>
                <ul className="vls-meters">
                  <li className="is-us">
                    <span className="vls-meters__name">VidsLab</span>
                    <meter min="0" max="0.06" value="0.05" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.05/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Fal</span>
                    <meter min="0" max="0.06" value="0.06" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.06/s</span>
                  </li>
                </ul>
                <p className="vls-save">16% under the highest listed price</p>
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
            <h3 className="vls-h3">Reference video</h3>
            <p className="vls-note">Prices per second of video. Lowest in each column is marked.</p>
            <div className="vls-panel vls-tablewrap vls-g2 vls-tablewrap--plats">
              <table className="vls-table">
                <thead>
                  <tr>
                    <th scope="col">Platform</th>
                    <th scope="col" className="vls-num">768p</th>
                    <th scope="col" className="vls-num">2K</th>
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
                    <td data-label="768p" className="is-low">$0.05</td>
                    <td data-label="2K" className="is-low">$0.08</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Higgsfield</span>
                        <span className="vls-plat__src">
                          <a href="https://higgsfield.ai/blog/minimax-h3-higgsfield" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="768p">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                    <td data-label="2K">$0.196</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Fal</span>
                        <span className="vls-plat__src">
                          <a href="https://fal.ai/models/minimax/h3/reference-to-video" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="768p">$0.06</td>
                    <td data-label="2K">$0.13</td>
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
                  <th scope="col" className="vls-num">768p</th>
                  <th scope="col" className="vls-num">2K</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">5 seconds</th>
                  <td data-label="768p">$0.225</td>
                  <td data-label="2K">$0.40</td>
                </tr>
                <tr>
                  <th scope="row">10 seconds</th>
                  <td data-label="768p">$0.45</td>
                  <td data-label="2K">$0.80</td>
                </tr>
                <tr>
                  <th scope="row">15 seconds</th>
                  <td data-label="768p">$0.675</td>
                  <td data-label="2K">$1.20</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">With a reference video</h2>
            <p className="vls-sub">
              When your request sends a reference video, these prices apply instead. Billed on output plus reference video seconds. Pass extra.video_seconds on POST /v1/estimate for an exact quote; omit video (images only) to pay for output seconds only.
            </p>
          </div>
          <ul className="vls-tiles">
            <li className="vls-panel">
              <span className="vls-tiles__k">768p, reference video</span>
              <span className="vls-big">
                $0.05
                <small>/s</small>
              </span>
              <span className="vls-tiles__n">per second</span>
            </li>
            <li className="vls-panel">
              <span className="vls-tiles__k">2K, reference video</span>
              <span className="vls-big">
                $0.08
                <small>/s</small>
              </span>
              <span className="vls-tiles__n">per second</span>
            </li>
          </ul>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Call it from your code</h2>
            <p className="vls-sub">
              {"Getting a price is free and needs no key. Running it uses your VidsLab key. The model id is "}
              <code>minimax-h3</code>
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
              minimax-h3 · estimate, then generate
            </div>
            <pre>
              <code>
                {"curl -s https://vidslab.ai/v1/estimate \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"minimax-h3\",\"input\":{\"prompt\":\"A product on a table\",\"resolution\":\"768p\",\"duration\":4,\"aspect_ratio\":\"9:16\"}}'\n\ncurl -s https://vidslab.ai/v1/generations \\\n  -H \"authorization: Bearer $VIDSLAB_API_KEY\" \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"minimax-h3\",\"input\":{\"prompt\":\"A product on a table\",\"resolution\":\"768p\",\"duration\":4,\"aspect_ratio\":\"9:16\"}}'"}
              </code>
            </pre>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Related</h2>
          </div>
          <nav className="vls-chips" aria-label="Related">
            <a href="/create/image-to-video">Image to video</a>
            <a href="/create/video-to-video">Video to video</a>
            <a href="/create/first-and-last-frame">First and last frame</a>
            <a href="/models/minimax/minimax-h3">MiniMax H3 model page</a>
          </nav>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>How much does the MiniMax H3 API cost?</h3>
              <p>
                MiniMax H3 on VidsLab is $0.045/s at 768p, $0.08/s at 2K. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
              </p>
            </div>
            <div className="vls-qa">
              <h3>How does VidsLab's MiniMax H3 price compare?</h3>
              <p>That is 16% under the highest listed rate at 768p (Fal, $0.06, checked 2 Nov 2026).</p>
            </div>
            <div className="vls-qa">
              <h3>How do I call the MiniMax H3 API?</h3>
              <p>
                {"Send POST /v1/estimate with the model id minimax-h3 to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result."}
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
