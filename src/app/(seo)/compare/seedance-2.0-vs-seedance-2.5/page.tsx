import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Seedance 2.0 vs Seedance 2.5: API price and features",
    "description": "At 480p, Seedance 2.0 is $0.08 per second and Seedance 2.5 is $0.09 per second. Failed generations cost nothing.",
    "path": "/compare/seedance-2.0-vs-seedance-2.5",
    "ogTitle": "VidsLab: Seedance 2.0 vs Seedance 2.5: API price and features",
    "ogDescription": "At 480p, Seedance 2.0 is $0.08 per second and Seedance 2.5 is $0.09 per second. Failed generations cost nothing.",
    "robots": "noindex,follow"
  }),
  alternates: { canonical: "/compare/seedance-2.0-vs-seedance-2.5", types: { "text/markdown": "/compare/seedance-2.0-vs-seedance-2.5.md" } },
};

export default function CompareSeedance20VsSeedance25Page() {
  return (
    <PublicShell path="/compare/seedance-2.0-vs-seedance-2.5">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/compare">Compare</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Seedance 2.0 vs Seedance 2.5</span>
            </nav>
            <h1 className="vls-h1">Seedance 2.0 vs Seedance 2.5</h1>
            <p className="vls-lead">
              At 480p, Seedance 2.0 is $0.08 per second and Seedance 2.5 is $0.09 per second. Failed generations cost nothing on either.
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
                  <span className="vls-vs__name">Seedance 2.0</span>
                  <span className="vls-big">
                    $0.08
                    <small>/s</small>
                  </span>
                  <span className="vls-vs__at">from, at 480p</span>
                </div>
                <span className="vls-vs__mid" aria-hidden="true">vs</span>
                <div className="vls-vs__side">
                  <span className="vls-vs__maker">ByteDance</span>
                  <span className="vls-vs__name">Seedance 2.5</span>
                  <span className="vls-big">
                    $0.09
                    <small>/s</small>
                  </span>
                  <span className="vls-vs__at">from, at 480p</span>
                </div>
              </div>
              <div className="vls-quote__cmp">
                <p className="vls-quote__k">At 720p, per second</p>
                <ul className="vls-meters">
                  <li className="">
                    <span className="vls-meters__name">Seedance 2.0</span>
                    <meter min="0" max="0.21" value="0.15" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.15/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Seedance 2.5</span>
                    <meter min="0" max="0.21" value="0.21" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.21/s</span>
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
                  <th scope="col" className="vls-num">Seedance 2.0</th>
                  <th scope="col" className="vls-num">Seedance 2.5</th>
                  <th scope="col" className="vls-num">10 seconds, Seedance 2.0</th>
                  <th scope="col" className="vls-num">10 seconds, Seedance 2.5</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">480p</th>
                  <td data-label="Seedance 2.0" className="is-low">$0.08 per second</td>
                  <td data-label="Seedance 2.5">$0.09 per second</td>
                  <td data-label="10 seconds, Seedance 2.0" className="is-low">$0.80</td>
                  <td data-label="10 seconds, Seedance 2.5">$0.90</td>
                </tr>
                <tr>
                  <th scope="row">720p</th>
                  <td data-label="Seedance 2.0" className="is-low">$0.15 per second</td>
                  <td data-label="Seedance 2.5">$0.21 per second</td>
                  <td data-label="10 seconds, Seedance 2.0" className="is-low">$1.50</td>
                  <td data-label="10 seconds, Seedance 2.5">$2.10</td>
                </tr>
                <tr>
                  <th scope="row">1080p</th>
                  <td data-label="Seedance 2.0" className="is-low">$0.40 per second</td>
                  <td data-label="Seedance 2.5">$0.52 per second</td>
                  <td data-label="10 seconds, Seedance 2.0" className="is-low">$4.00</td>
                  <td data-label="10 seconds, Seedance 2.5">$5.20</td>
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
                  <th scope="col" className="vls-num">Seedance 2.0</th>
                  <th scope="col" className="vls-num">Seedance 2.5</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Length</th>
                  <td data-label="Seedance 2.0">4 to 15 seconds</td>
                  <td data-label="Seedance 2.5">4 to 30 seconds</td>
                </tr>
                <tr>
                  <th scope="row">Resolutions</th>
                  <td data-label="Seedance 2.0">480p, 720p, 1080p, 4k</td>
                  <td data-label="Seedance 2.5">480p, 720p, 1080p</td>
                </tr>
                <tr>
                  <th scope="row">Aspect ratios</th>
                  <td data-label="Seedance 2.0">16:9, 9:16, 1:1</td>
                  <td data-label="Seedance 2.5">16:9, 9:16, 1:1, 4:3, 3:4, 21:9, adaptive</td>
                </tr>
                <tr>
                  <th scope="row">Sound with the video</th>
                  <td data-label="Seedance 2.0">No</td>
                  <td data-label="Seedance 2.5">Yes</td>
                </tr>
                <tr>
                  <th scope="row">Reference video</th>
                  <td data-label="Seedance 2.0">No</td>
                  <td data-label="Seedance 2.5">Yes</td>
                </tr>
                <tr>
                  <th scope="row">Reference images</th>
                  <td data-label="Seedance 2.0">Up to 9</td>
                  <td data-label="Seedance 2.5">Up to 30</td>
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
              <h3 className="vls-h3">Pick Seedance 2.0 if</h3>
              <ul>
                <li>You need 4k</li>
              </ul>
            </div>
            <div className="vls-panel vls-list">
              <h3 className="vls-h3">Pick Seedance 2.5 if</h3>
              <ul>
                <li>You need a longer clip (up to 30 seconds)</li>
                <li>You want sound made with the video</li>
                <li>You are sending a reference video</li>
                <li>You are sending more than 9 reference images</li>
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
            <a href="/models/bytedance/seedance-2.0">Seedance 2.0</a>
            <a href="/models/bytedance/seedance-2.5">Seedance 2.5</a>
            <a href="/cheap/seedance-2.0">Cheapest Seedance 2.0</a>
            <a href="/cheap/seedance-2.5">Cheapest Seedance 2.5</a>
            <a href="/compare">All comparisons</a>
          </nav>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>Which is cheaper, Seedance 2.0 or Seedance 2.5?</h3>
              <p>At 480p, Seedance 2.0 is $0.08 per second and Seedance 2.5 is $0.09 per second.</p>
            </div>
            <div className="vls-qa">
              <h3>When should I pick Seedance 2.0?</h3>
              <p>Pick Seedance 2.0 if you need 4k.</p>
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
