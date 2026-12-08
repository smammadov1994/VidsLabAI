import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Seedance 2.5 Flash vs Veo 3.1 Fast: API price and features",
    "description": "At 720p, Seedance 2.5 Flash is $0.185 per second and Veo 3.1 Fast is $0.08 per second. Failed generations cost nothing.",
    "path": "/compare/seedance-2.5-flash-vs-veo-3.1-fast",
    "ogTitle": "VidsLab: Seedance 2.5 Flash vs Veo 3.1 Fast: API price and features",
    "ogDescription": "At 720p, Seedance 2.5 Flash is $0.185 per second and Veo 3.1 Fast is $0.08 per second. Failed generations cost nothing.",
    "robots": "noindex,follow"
  }),
  alternates: { canonical: "/compare/seedance-2.5-flash-vs-veo-3.1-fast", types: { "text/markdown": "/compare/seedance-2.5-flash-vs-veo-3.1-fast.md" } },
};

export default function CompareSeedance25FlashVsVeo31FastPage() {
  return (
    <PublicShell path="/compare/seedance-2.5-flash-vs-veo-3.1-fast">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/compare">Compare</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Seedance 2.5 Flash vs Veo 3.1 Fast</span>
            </nav>
            <h1 className="vls-h1">Seedance 2.5 Flash vs Veo 3.1 Fast</h1>
            <p className="vls-lead">
              At 720p, Seedance 2.5 Flash is $0.185 per second and Veo 3.1 Fast is $0.08 per second. Failed generations cost nothing on either.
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
                  <span className="vls-vs__maker">ByteDance</span>
                  <span className="vls-vs__name">Seedance 2.5 Flash</span>
                  <span className="vls-big">
                    $0.085
                    <small>/s</small>
                  </span>
                  <span className="vls-vs__at">from, at 480p</span>
                </div>
                <span className="vls-vs__mid" aria-hidden="true">vs</span>
                <div className="vls-vs__side">
                  <span className="vls-vs__maker">Google</span>
                  <span className="vls-vs__name">Veo 3.1 Fast</span>
                  <span className="vls-big">
                    $0.08
                    <small>/s</small>
                  </span>
                  <span className="vls-vs__at">from, at 720p</span>
                </div>
              </div>
              <div className="vls-quote__cmp">
                <p className="vls-quote__k">At 720p, per second</p>
                <ul className="vls-meters">
                  <li className="">
                    <span className="vls-meters__name">Veo 3.1 Fast</span>
                    <meter min="0" max="0.185" value="0.08" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.08/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Seedance 2.5 Flash</span>
                    <meter min="0" max="0.185" value="0.185" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.185/s</span>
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
          <div className="vls-panel vls-tablewrap vls-g2">
            <table className="vls-table">
              <thead>
                <tr>
                  <th scope="col">Setting</th>
                  <th scope="col" className="vls-num">Seedance 2.5 Flash</th>
                  <th scope="col" className="vls-num">Veo 3.1 Fast</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">720p</th>
                  <td data-label="Seedance 2.5 Flash">$0.185 per second</td>
                  <td data-label="Veo 3.1 Fast" className="is-low">$0.08 per second</td>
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
                  <th scope="col" className="vls-num">Seedance 2.5 Flash</th>
                  <th scope="col" className="vls-num">Veo 3.1 Fast</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Length</th>
                  <td data-label="Seedance 2.5 Flash">4 to 30 seconds</td>
                  <td data-label="Veo 3.1 Fast">8 to 8 seconds</td>
                </tr>
                <tr>
                  <th scope="row">Resolutions</th>
                  <td data-label="Seedance 2.5 Flash">480p, 720p</td>
                  <td data-label="Veo 3.1 Fast">720p, 1080p, 4k</td>
                </tr>
                <tr>
                  <th scope="row">Aspect ratios</th>
                  <td data-label="Seedance 2.5 Flash">16:9, 9:16, 1:1, 4:3, 3:4, 21:9, adaptive</td>
                  <td data-label="Veo 3.1 Fast">16:9, 9:16</td>
                </tr>
                <tr>
                  <th scope="row">Sound with the video</th>
                  <td data-label="Seedance 2.5 Flash">Yes</td>
                  <td data-label="Veo 3.1 Fast">Yes</td>
                </tr>
                <tr>
                  <th scope="row">Reference video</th>
                  <td data-label="Seedance 2.5 Flash">Yes</td>
                  <td data-label="Veo 3.1 Fast">No</td>
                </tr>
                <tr>
                  <th scope="row">Reference images</th>
                  <td data-label="Seedance 2.5 Flash">Up to 10</td>
                  <td data-label="Veo 3.1 Fast">Up to 1</td>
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
              <h3 className="vls-h3">Pick Seedance 2.5 Flash if</h3>
              <ul>
                <li>You need a longer clip (up to 30 seconds)</li>
                <li>You are sending a reference video</li>
                <li>You are sending more than 1 reference images</li>
                <li>You need more aspect ratios</li>
              </ul>
            </div>
            <div className="vls-panel vls-list">
              <h3 className="vls-h3">Pick Veo 3.1 Fast if</h3>
              <ul>
                <li>You need 4k</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Related</h2>
          </div>
          <nav className="vls-chips" aria-label="Related">
            <a href="/models/bytedance/seedance-2.5-flash">Seedance 2.5 Flash</a>
            <a href="/models/google/veo-3.1-fast">Veo 3.1 Fast</a>
            <a href="/cheap/seedance-2.5-flash">Cheapest Seedance 2.5 Flash</a>
            <a href="/cheap/veo-3.1-fast">Cheapest Veo 3.1 Fast</a>
            <a href="/compare">All comparisons</a>
          </nav>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>Which is cheaper, Seedance 2.5 Flash or Veo 3.1 Fast?</h3>
              <p>At 720p, Seedance 2.5 Flash is $0.185 per second and Veo 3.1 Fast is $0.08 per second.</p>
            </div>
            <div className="vls-qa">
              <h3>When should I pick Seedance 2.5 Flash?</h3>
              <p>
                Pick Seedance 2.5 Flash if you need a longer clip (up to 30 seconds); or if you are sending a reference video; or if you are sending more than 1 reference images; or if you need more aspect ratios.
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
