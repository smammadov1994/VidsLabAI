import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Gemini Omni 1.2 Flash vs Vidra 3.0: API price and features",
    "description": "At 720p, Gemini Omni 1.2 Flash is $0.044 per second and Vidra 3.0 is $0.23 per second. Failed generations cost nothing.",
    "path": "/compare/gemini-omni-1.2-flash-vs-vidra-3.0",
    "ogTitle": "VidsLab: Gemini Omni 1.2 Flash vs Vidra 3.0: API price and features",
    "ogDescription": "At 720p, Gemini Omni 1.2 Flash is $0.044 per second and Vidra 3.0 is $0.23 per second. Failed generations cost nothing.",
    "robots": "noindex,follow"
  }),
  alternates: { canonical: "/compare/gemini-omni-1.2-flash-vs-vidra-3.0", types: { "text/markdown": "/compare/gemini-omni-1.2-flash-vs-vidra-3.0.md" } },
};

export default function CompareGeminiOmni12FlashVsVidra30Page() {
  return (
    <PublicShell path="/compare/gemini-omni-1.2-flash-vs-vidra-3.0">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/compare">Compare</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Gemini Omni 1.2 Flash vs Vidra 3.0</span>
            </nav>
            <h1 className="vls-h1">Gemini Omni 1.2 Flash vs Vidra 3.0</h1>
            <p className="vls-lead">
              At 720p, Gemini Omni 1.2 Flash is $0.044 per second and Vidra 3.0 is $0.23 per second. Failed generations cost nothing on either.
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
                  <span className="vls-vs__name">Vidra 3.0</span>
                  <span className="vls-big">
                    $0.10
                    <small>/s</small>
                  </span>
                  <span className="vls-vs__at">from, at 480p</span>
                </div>
              </div>
              <div className="vls-quote__cmp">
                <p className="vls-quote__k">At 720p, per second</p>
                <ul className="vls-meters">
                  <li className="">
                    <span className="vls-meters__name">Gemini Omni 1.2 Flash</span>
                    <meter min="0" max="0.23" value="0.044" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.044/s</span>
                  </li>
                  <li className="">
                    <span className="vls-meters__name">Vidra 3.0</span>
                    <meter min="0" max="0.23" value="0.23" aria-hidden="true" />
                    <span className="vls-meters__usd">$0.23/s</span>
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
                  <th scope="col" className="vls-num">Vidra 3.0</th>
                  <th scope="col" className="vls-num">10 seconds, Gemini Omni 1.2 Flash</th>
                  <th scope="col" className="vls-num">10 seconds, Vidra 3.0</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">720p</th>
                  <td data-label="Gemini Omni 1.2 Flash" className="is-low">$0.044 per second</td>
                  <td data-label="Vidra 3.0">$0.23 per second</td>
                  <td data-label="10 seconds, Gemini Omni 1.2 Flash" className="is-low">$0.44</td>
                  <td data-label="10 seconds, Vidra 3.0">$2.30</td>
                </tr>
                <tr>
                  <th scope="row">1080p</th>
                  <td data-label="Gemini Omni 1.2 Flash" className="is-low">$0.049 per second</td>
                  <td data-label="Vidra 3.0">$0.57 per second</td>
                  <td data-label="10 seconds, Gemini Omni 1.2 Flash" className="is-low">$0.49</td>
                  <td data-label="10 seconds, Vidra 3.0">$5.70</td>
                </tr>
                <tr>
                  <th scope="row">4K</th>
                  <td data-label="Gemini Omni 1.2 Flash" className="is-low">$0.10 per second</td>
                  <td data-label="Vidra 3.0">$1.54 per second</td>
                  <td data-label="10 seconds, Gemini Omni 1.2 Flash" className="is-low">$1.00</td>
                  <td data-label="10 seconds, Vidra 3.0">$15.40</td>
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
                  <th scope="col" className="vls-num">Vidra 3.0</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Length</th>
                  <td data-label="Gemini Omni 1.2 Flash">3 to 15 seconds</td>
                  <td data-label="Vidra 3.0">4 to 30 seconds</td>
                </tr>
                <tr>
                  <th scope="row">Resolutions</th>
                  <td data-label="Gemini Omni 1.2 Flash">360p, 720p, 1080p, 4k</td>
                  <td data-label="Vidra 3.0">480p, 720p, 1080p, 2k, 4k</td>
                </tr>
                <tr>
                  <th scope="row">Aspect ratios</th>
                  <td data-label="Gemini Omni 1.2 Flash">16:9, 9:16</td>
                  <td data-label="Vidra 3.0">16:9, 9:16, 1:1, 4:3, 3:4, 21:9, adaptive</td>
                </tr>
                <tr>
                  <th scope="row">Sound with the video</th>
                  <td data-label="Gemini Omni 1.2 Flash">No</td>
                  <td data-label="Vidra 3.0">Yes</td>
                </tr>
                <tr>
                  <th scope="row">Reference video</th>
                  <td data-label="Gemini Omni 1.2 Flash">No</td>
                  <td data-label="Vidra 3.0">Yes</td>
                </tr>
                <tr>
                  <th scope="row">Reference images</th>
                  <td data-label="Gemini Omni 1.2 Flash">Up to 10</td>
                  <td data-label="Vidra 3.0">Up to 30</td>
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
              <p className="vls-note">Its price and inputs fit your job. It has no listed limit that the other model lacks.</p>
            </div>
            <div className="vls-panel vls-list">
              <h3 className="vls-h3">Pick Vidra 3.0 if</h3>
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
            <a href="/models/vidslab/vidra-3.0">Vidra 3.0</a>
            <a href="/compare">All comparisons</a>
          </nav>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>Which is cheaper, Gemini Omni 1.2 Flash or Vidra 3.0?</h3>
              <p>At 720p, Gemini Omni 1.2 Flash is $0.044 per second and Vidra 3.0 is $0.23 per second.</p>
            </div>
            <div className="vls-qa">
              <h3>When should I pick Gemini Omni 1.2 Flash?</h3>
              <p>
                Gemini Omni 1.2 Flash has no limit on these fields that Vidra 3.0 lacks. Use it when its price and its inputs fit the job.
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
