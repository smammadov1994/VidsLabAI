import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Gemini Omni 1.2 Flash vs Seedance 2.5 Boost API price",
    "description": "At 1080p, Gemini Omni 1.2 Flash is $0.049 per second and Seedance 2.5 Boost is $0.27 per second. Failed generations cost nothing.",
    "path": "/compare/gemini-omni-1.2-flash-vs-seedance-2.5-boost",
    "ogTitle": "VidsLab: Gemini Omni 1.2 Flash vs Seedance 2.5 Boost API price",
    "ogDescription": "At 1080p, Gemini Omni 1.2 Flash is $0.049 per second and Seedance 2.5 Boost is $0.27 per second. Failed generations cost nothing.",
    "robots": "noindex,follow"
  }),
  alternates: { canonical: "/compare/gemini-omni-1.2-flash-vs-seedance-2.5-boost", types: { "text/markdown": "/compare/gemini-omni-1.2-flash-vs-seedance-2.5-boost.md" } },
};

export default function CompareGeminiOmni12FlashVsSeedance25BoostPage() {
  return (
    <PublicShell path="/compare/gemini-omni-1.2-flash-vs-seedance-2.5-boost">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/compare">Compare</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Gemini Omni 1.2 Flash vs Seedance 2.5 Boost</span>
            </nav>
            <h1 className="vls-h1">Gemini Omni 1.2 Flash vs Seedance 2.5 Boost</h1>
            <p className="vls-lead">
              At 1080p, Gemini Omni 1.2 Flash is $0.049 per second and Seedance 2.5 Boost is $0.27 per second. Failed generations cost nothing on either.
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
            <div className="vls-panel vls-vs">
              <div className="vls-vs__pair">
                <div className="vls-vs__side">
                  <span className="vls-vs__maker">Google</span>
                  <span className="vls-vs__name">Gemini Omni 1.2 Flash</span>
                  <span className="vls-big">
                    $0.019
                    <small>/s</small>
                  </span>
                  <span className="vls-vs__at">from, at 360p</span>
                </div>
                <span className="vls-vs__mid" aria-hidden="true">vs</span>
                <div className="vls-vs__side">
                  <span className="vls-vs__maker">VidsLab</span>
                  <span className="vls-vs__name">Seedance 2.5 Boost</span>
                  <span className="vls-big">
                    $0.27
                    <small>/s</small>
                  </span>
                  <span className="vls-vs__at">from, at 1080p</span>
                </div>
              </div>
              <div className="vls-quote__cmp">
                <p className="vls-quote__k">At 1080p, per second</p>
                <ul className="vls-meters">
                  <li className="">
                    <span className="vls-meters__name">Gemini Omni 1.2 Flash</span>
                    <meter min="0" max="0.27" value="0.049" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.049/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Seedance 2.5 Boost</span>
                    <meter min="0" max="0.27" value="0.27" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.27/s</span>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </header>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Price per setting</h2>
            <p className="vls-sub">The cheaper of the two is marked in each row.</p>
          </div>
          <div className="vls-panel vls-tablewrap">
            <table className="vls-table">
              <thead>
                <tr>
                  <th scope="col">Setting</th>
                  <th scope="col" className="vls-num">Gemini Omni 1.2 Flash</th>
                  <th scope="col" className="vls-num">Seedance 2.5 Boost</th>
                  <th scope="col" className="vls-num">10 seconds, Gemini Omni 1.2 Flash</th>
                  <th scope="col" className="vls-num">10 seconds, Seedance 2.5 Boost</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">1080p</th>
                  <td data-label="Gemini Omni 1.2 Flash" className="is-low">$0.049 per second</td>
                  <td data-label="Seedance 2.5 Boost">$0.27 per second</td>
                  <td data-label="10 seconds, Gemini Omni 1.2 Flash" className="is-low">$0.49</td>
                  <td data-label="10 seconds, Seedance 2.5 Boost">$2.70</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">What each model can do</h2>
          </div>
          <div className="vls-panel vls-tablewrap vls-g2 vls-tablewrap--specs">
            <table className="vls-table">
              <thead>
                <tr>
                  <th scope="col">Field</th>
                  <th scope="col" className="vls-num">Gemini Omni 1.2 Flash</th>
                  <th scope="col" className="vls-num">Seedance 2.5 Boost</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Length</th>
                  <td data-label="Gemini Omni 1.2 Flash">3 to 15 seconds</td>
                  <td data-label="Seedance 2.5 Boost">4 to 30 seconds</td>
                </tr>
                <tr>
                  <th scope="row">Resolutions</th>
                  <td data-label="Gemini Omni 1.2 Flash">360p, 720p, 1080p, 4k</td>
                  <td data-label="Seedance 2.5 Boost">1080p</td>
                </tr>
                <tr>
                  <th scope="row">Aspect ratios</th>
                  <td data-label="Gemini Omni 1.2 Flash">16:9, 9:16</td>
                  <td data-label="Seedance 2.5 Boost">16:9, 9:16, 1:1, 4:3, 3:4, adaptive</td>
                </tr>
                <tr>
                  <th scope="row">Sound with the video</th>
                  <td data-label="Gemini Omni 1.2 Flash">No</td>
                  <td data-label="Seedance 2.5 Boost">Yes</td>
                </tr>
                <tr>
                  <th scope="row">Reference video</th>
                  <td data-label="Gemini Omni 1.2 Flash">No</td>
                  <td data-label="Seedance 2.5 Boost">Yes</td>
                </tr>
                <tr>
                  <th scope="row">Reference images</th>
                  <td data-label="Gemini Omni 1.2 Flash">Up to 10</td>
                  <td data-label="Seedance 2.5 Boost">Up to 30</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Which one to pick</h2>
          </div>
          <div className="vls-duo">
            <div className="vls-panel vls-list">
              <h3 className="vls-h3">Pick Gemini Omni 1.2 Flash if</h3>
              <ul>
                <li>You need 4k</li>
              </ul>
            </div>
            <div className="vls-panel vls-list">
              <h3 className="vls-h3">Pick Seedance 2.5 Boost if</h3>
              <ul>
                <li>You need a longer clip (up to 30 seconds)</li>
                <li>You want sound made with the video</li>
                <li>You are sending a reference video</li>
                <li>You are sending more than 10 reference images</li>
                <li>You need more aspect ratios</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Related</h2>
          </div>
          <nav className="vls-chips" aria-label="Related">
            <a href="/models/google/gemini-omni-1.2-flash">Gemini Omni 1.2 Flash</a>
            <a href="/models/vidslab/seedance-2.5-boost">Seedance 2.5 Boost</a>
            <a href="/compare">All comparisons</a>
          </nav>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>Which is cheaper, Gemini Omni 1.2 Flash or Seedance 2.5 Boost?</h3>
              <p>At 1080p, Gemini Omni 1.2 Flash is $0.049 per second and Seedance 2.5 Boost is $0.27 per second.</p>
            </div>
            <div className="vls-qa">
              <h3>When should I pick Gemini Omni 1.2 Flash?</h3>
              <p>Pick Gemini Omni 1.2 Flash if you need 4k.</p>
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
