import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Cheapest Seedance 2.5 API — from $0.09/s · VidsLab",
    "description": "Seedance 2.5 API from $0.09/s at 480p, $0.21/s at 720p, $0.52/s at 1080p. Pay per second, failed generations free.",
    "path": "/cheap/seedance-2.5",
    "ogTitle": "VidsLab: Cheapest Seedance 2.5 API — from $0.09/s",
    "ogDescription": "Seedance 2.5 API from $0.09/s at 480p, $0.21/s at 720p, $0.52/s at 1080p. Pay per second, failed generations free."
  }),
  alternates: { canonical: "/cheap/seedance-2.5", types: { "text/markdown": "/cheap/seedance-2.5.md" } },
};

export default function CheapSeedance25Page() {
  return (
    <PublicShell path="/cheap/seedance-2.5">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/cheap">Cheap APIs</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Seedance 2.5</span>
            </nav>
            <h1 className="vls-h1">Cheapest Seedance 2.5 API</h1>
            <p className="vls-lead">
              Seedance 2.5 on VidsLab is $0.09/s at 480p, $0.21/s at 720p, $0.52/s at 1080p. That is 55% under the highest listed rate at 720p (Fal, $0.473, checked 2 Nov 2026).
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
              <p className="vls-quote__k">Seedance 2.5 on VidsLab, from</p>
              <span className="vls-big">
                $0.09
                <small>/s</small>
              </span>
              <p className="vls-quote__at">at 480p, billed per second</p>
              <ul className="vls-rates">
                <li>
                  <span>480p</span>
                  <strong>$0.09/s</strong>
                </li>
                <li>
                  <span>720p</span>
                  <strong>$0.21/s</strong>
                </li>
                <li>
                  <span>1080p</span>
                  <strong>$0.52/s</strong>
                </li>
              </ul>
              <div className="vls-quote__cmp">
                <p className="vls-quote__k">At 720p, per second of video</p>
                <ul className="vls-meters">
                  <li className="is-us">
                    <span className="vls-meters__name">VidsLab</span>
                    <meter min="0" max="0.473" value="0.21" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.21/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Sunra</span>
                    <meter min="0" max="0.473" value="0.231" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.231/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Sume</span>
                    <meter min="0" max="0.473" value="0.2312" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.2312/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Kie</span>
                    <meter min="0" max="0.473" value="0.315" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.315/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Higgsfield</span>
                    <meter min="0" max="0.473" value="0.343" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.343/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Fal</span>
                    <meter min="0" max="0.473" value="0.473" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.473/s</span>
                  </li>
                </ul>
                <p className="vls-save">55% under the highest listed price</p>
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
            <div className="vls-panel vls-tablewrap vls-g3 vls-tablewrap--plats">
              <table className="vls-table">
                <thead>
                  <tr>
                    <th scope="col">Platform</th>
                    <th scope="col" className="vls-num">480p</th>
                    <th scope="col" className="vls-num">720p</th>
                    <th scope="col" className="vls-num">1080p</th>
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
                    <td data-label="480p" className="is-low">$0.09</td>
                    <td data-label="720p" className="is-low">$0.21</td>
                    <td data-label="1080p" className="is-low">$0.52</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Higgsfield</span>
                        <span className="vls-plat__src">
                          <a href="https://higgsfield.ai/blog/seedance-2-5-pricing-2026" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-01">1 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">$0.147</td>
                    <td data-label="720p">$0.343</td>
                    <td data-label="1080p">$0.784</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Fal</span>
                        <span className="vls-plat__src">
                          <a href="https://fal.ai/models/bytedance/seedance-2.5/image-to-video" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">$0.2205</td>
                    <td data-label="720p">$0.473</td>
                    <td data-label="1080p">$1.164</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Kie</span>
                        <span className="vls-plat__src">
                          <a href="https://kie.ai/blog/seedance-2-5-pricing" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">$0.14</td>
                    <td data-label="720p">$0.315</td>
                    <td data-label="1080p">$0.79</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Sunra</span>
                        <span className="vls-plat__src">
                          <a href="https://sunra.ai/api" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">$0.1028</td>
                    <td data-label="720p">$0.231</td>
                    <td data-label="1080p">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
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
                    <td data-label="480p">$0.1028</td>
                    <td data-label="720p">$0.2312</td>
                    <td data-label="1080p">$0.5686</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="vls-block">
            <h3 className="vls-h3">Reference video</h3>
            <p className="vls-note">Prices per second of video. Lowest in each column is marked.</p>
            <div className="vls-panel vls-tablewrap vls-g3 vls-tablewrap--plats">
              <table className="vls-table">
                <thead>
                  <tr>
                    <th scope="col">Platform</th>
                    <th scope="col" className="vls-num">480p</th>
                    <th scope="col" className="vls-num">720p</th>
                    <th scope="col" className="vls-num">1080p</th>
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
                    <td data-label="480p" className="is-low">$0.059</td>
                    <td data-label="720p" className="is-low">$0.15</td>
                    <td data-label="1080p" className="is-low">$0.34</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Higgsfield</span>
                        <span className="vls-plat__src">
                          <a href="https://higgsfield.ai/blog/seedance-2-5-pricing-2026" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-01">1 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">$0.147</td>
                    <td data-label="720p">$0.343</td>
                    <td data-label="1080p">$0.784</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Kie</span>
                        <span className="vls-plat__src">
                          <a href="https://kie.ai/blog/seedance-2-5-pricing" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">$0.085</td>
                    <td data-label="720p">$0.19</td>
                    <td data-label="1080p">$0.475</td>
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
          <div className="vls-panel vls-tablewrap vls-g3">
            <table className="vls-table">
              <thead>
                <tr>
                  <th scope="col">Length</th>
                  <th scope="col" className="vls-num">480p</th>
                  <th scope="col" className="vls-num">720p</th>
                  <th scope="col" className="vls-num">1080p</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">5 seconds</th>
                  <td data-label="480p">$0.45</td>
                  <td data-label="720p">$1.05</td>
                  <td data-label="1080p">$2.60</td>
                </tr>
                <tr>
                  <th scope="row">10 seconds</th>
                  <td data-label="480p">$0.90</td>
                  <td data-label="720p">$2.10</td>
                  <td data-label="1080p">$5.20</td>
                </tr>
                <tr>
                  <th scope="row">15 seconds</th>
                  <td data-label="480p">$1.35</td>
                  <td data-label="720p">$3.15</td>
                  <td data-label="1080p">$7.80</td>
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
              <span className="vls-tiles__k">480p, reference video</span>
              <span className="vls-big">
                $0.059
                <small>/s</small>
              </span>
              <span className="vls-tiles__n">per second</span>
            </li>
            <li className="vls-panel">
              <span className="vls-tiles__k">720p, reference video</span>
              <span className="vls-big">
                $0.15
                <small>/s</small>
              </span>
              <span className="vls-tiles__n">per second</span>
            </li>
            <li className="vls-panel">
              <span className="vls-tiles__k">1080p, reference video</span>
              <span className="vls-big">
                $0.34
                <small>/s</small>
              </span>
              <span className="vls-tiles__n">per second</span>
            </li>
          </ul>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Need it cheaper?</h2>
            <p className="vls-sub">A lighter version of the same model, for drafts and volume.</p>
          </div>
          <div className="vls-cards">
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
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Call it from your code</h2>
            <p className="vls-sub">
              {"Getting a price is free and needs no key. Running it uses your VidsLab key. The model id is "}
              <code>seedance-2.5</code>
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
              seedance-2.5 · estimate, then generate
            </div>
            <pre>
              <code>
                {"curl -s https://vidslab.ai/v1/estimate \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"seedance-2.5\",\"input\":{\"prompt\":\"A product on a table\",\"resolution\":\"480p\",\"duration\":4,\"aspect_ratio\":\"9:16\"}}'\n\ncurl -s https://vidslab.ai/v1/generations \\\n  -H \"authorization: Bearer $VIDSLAB_API_KEY\" \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"seedance-2.5\",\"input\":{\"prompt\":\"A product on a table\",\"resolution\":\"480p\",\"duration\":4,\"aspect_ratio\":\"9:16\"}}'"}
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
            <a href="/create/video-with-audio">Video with audio</a>
            <a href="/models/bytedance/seedance-2.5">Seedance 2.5 model page</a>
            <a href="/compare/kling-4.0-vs-seedance-2.5">Kling 4.0 vs Seedance 2.5</a>
            <a href="/compare/seedance-2.5-vs-veo-3.1">Seedance 2.5 vs Veo 3.1</a>
            <a href="/compare/seedance-2.5-vs-wan-3.0">Seedance 2.5 vs Wan 3.0</a>
            <a href="/compare/seedance-2.5-vs-seedance-2.5-flash">Seedance 2.5 vs Seedance 2.5 Flash</a>
            <a href="/compare/seedance-2.0-vs-seedance-2.5">Seedance 2.0 vs Seedance 2.5</a>
            <a href="/compare/gemini-omni-1.2-flash-vs-seedance-2.5">Gemini Omni 1.2 Flash vs Seedance 2.5</a>
          </nav>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>How much does the Seedance 2.5 API cost?</h3>
              <p>
                Seedance 2.5 on VidsLab is $0.09/s at 480p, $0.21/s at 720p, $0.52/s at 1080p. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
              </p>
            </div>
            <div className="vls-qa">
              <h3>How does VidsLab's Seedance 2.5 price compare?</h3>
              <p>That is 55% under the highest listed rate at 720p (Fal, $0.473, checked 2 Nov 2026).</p>
            </div>
            <div className="vls-qa">
              <h3>How do I call the Seedance 2.5 API?</h3>
              <p>
                {"Send POST /v1/estimate with the model id seedance-2.5 to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result."}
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
