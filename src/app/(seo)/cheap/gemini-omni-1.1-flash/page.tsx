import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Cheapest Gemini Omni 1.1 Flash API — from $0.043/s · VidsLab",
    "description": "Gemini Omni 1.1 Flash API from $0.043/s at 360p, $0.071/s at 720p, $0.071/s at 1080p. Pay per second, failed generations free.",
    "path": "/cheap/gemini-omni-1.1-flash",
    "ogTitle": "VidsLab: Cheapest Gemini Omni 1.1 Flash API — from $0.043/s",
    "ogDescription": "Gemini Omni 1.1 Flash API from $0.043/s at 360p, $0.071/s at 720p, $0.071/s at 1080p. Pay per second, failed generations free.",
    "robots": "noindex,follow"
  }),
  alternates: { canonical: "/cheap/gemini-omni-1.1-flash", types: { "text/markdown": "/cheap/gemini-omni-1.1-flash.md" } },
};

export default function CheapGeminiOmni11FlashPage() {
  return (
    <PublicShell path="/cheap/gemini-omni-1.1-flash">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/cheap">Cheap APIs</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Gemini Omni 1.1 Flash</span>
            </nav>
            <h1 className="vls-h1">Cheapest Gemini Omni 1.1 Flash API</h1>
            <p className="vls-lead">
              Gemini Omni 1.1 Flash on VidsLab is $0.043/s at 360p, $0.071/s at 720p, $0.071/s at 1080p. That is 51% under the highest listed rate at 720p (Higgsfield, $0.147, checked 1 Nov 2026).
            </p>
            <div className="vls-cta">
              <a className="lp-btn lp-btn--primary vls-btn" href="/sign-in?mode=up&next=%2Fapi-keys">Get an API key</a>
              <a className="lp-btn vls-btn vls-btn--alt" href="https://docs.vidslab.ai/" target="_blank" rel="noopener">View docs</a>
            </div>
            <p className="vls-checked">
              <span className="vls-checked__dot" aria-hidden="true" />
              <span>
                {"Prices checked "}
                <time dateTime="2026-11-01">1 Nov 2026</time>
              </span>
            </p>
          </div>
          <aside className="vls-hero__aside">
            <div className="vls-panel vls-quote">
              <p className="vls-quote__k">Gemini Omni 1.1 Flash on VidsLab, from</p>
              <span className="vls-big">
                $0.043
                <small>/s</small>
              </span>
              <p className="vls-quote__at">at 360p, billed per second</p>
              <ul className="vls-rates">
                <li>
                  <span>360p</span>
                  <strong>$0.043/s</strong>
                </li>
                <li>
                  <span>720p</span>
                  <strong>$0.071/s</strong>
                </li>
                <li>
                  <span>1080p</span>
                  <strong>$0.071/s</strong>
                </li>
              </ul>
              <div className="vls-quote__cmp">
                <p className="vls-quote__k">At 720p, per second of video</p>
                <ul className="vls-meters">
                  <li className="is-us">
                    <span className="vls-meters__name">VidsLab</span>
                    <meter min="0" max="0.147" value="0.071" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.071/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Higgsfield</span>
                    <meter min="0" max="0.147" value="0.147" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.147/s</span>
                  </li>
                </ul>
                <p className="vls-save">51% under the highest listed price</p>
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
                    <th scope="col" className="vls-num">360p</th>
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
                    <td data-label="360p" className="is-low">$0.043</td>
                    <td data-label="720p" className="is-low">$0.071</td>
                    <td data-label="1080p" className="is-low">$0.071</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Higgsfield</span>
                        <span className="vls-plat__src">
                          <a href="https://higgsfield.ai/pricing" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-01">1 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="360p">$0.049</td>
                    <td data-label="720p">$0.147</td>
                    <td data-label="1080p">$0.2205</td>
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
                  <th scope="col" className="vls-num">360p</th>
                  <th scope="col" className="vls-num">720p</th>
                  <th scope="col" className="vls-num">1080p</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">5 seconds</th>
                  <td data-label="360p">$0.215</td>
                  <td data-label="720p">$0.355</td>
                  <td data-label="1080p">$0.355</td>
                </tr>
                <tr>
                  <th scope="row">10 seconds</th>
                  <td data-label="360p">$0.43</td>
                  <td data-label="720p">$0.71</td>
                  <td data-label="1080p">$0.71</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Call it from your code</h2>
            <p className="vls-sub">
              {"Getting a price is free and needs no key. Running it uses your VidsLab key. The model id is "}
              <code>gemini-omni-1.1-flash</code>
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
              gemini-omni-1.1-flash · estimate, then generate
            </div>
            <pre>
              <code>
                {"curl -s https://vidslab.ai/v1/estimate \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"gemini-omni-1.1-flash\",\"input\":{\"prompt\":\"A product on a table\",\"resolution\":\"360p\",\"aspect_ratio\":\"9:16\"}}'\n\ncurl -s https://vidslab.ai/v1/generations \\\n  -H \"authorization: Bearer $VIDSLAB_API_KEY\" \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"gemini-omni-1.1-flash\",\"input\":{\"prompt\":\"A product on a table\",\"resolution\":\"360p\",\"aspect_ratio\":\"9:16\"}}'"}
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
            <a href="/models/google/gemini-omni-1.1-flash">Gemini Omni 1.1 Flash model page</a>
          </nav>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>How much does the Gemini Omni 1.1 Flash API cost?</h3>
              <p>
                Gemini Omni 1.1 Flash on VidsLab is $0.043/s at 360p, $0.071/s at 720p, $0.071/s at 1080p. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
              </p>
            </div>
            <div className="vls-qa">
              <h3>How does VidsLab's Gemini Omni 1.1 Flash price compare?</h3>
              <p>That is 51% under the highest listed rate at 720p (Higgsfield, $0.147, checked 1 Nov 2026).</p>
            </div>
            <div className="vls-qa">
              <h3>How do I call the Gemini Omni 1.1 Flash API?</h3>
              <p>
                {"Send POST /v1/estimate with the model id gemini-omni-1.1-flash to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result."}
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
