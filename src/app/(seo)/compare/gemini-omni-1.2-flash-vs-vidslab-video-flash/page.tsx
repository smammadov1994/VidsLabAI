import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Gemini Omni 1.2 Flash vs VidsLab 1.5: API price and features",
    "description": "Gemini Omni 1.2 Flash vs VidsLab 1.5 API: from $0.019 per second and from $0.04 per second. Failed generations cost nothing.",
    "path": "/compare/gemini-omni-1.2-flash-vs-vidslab-video-flash",
    "ogTitle": "VidsLab: Gemini Omni 1.2 Flash vs VidsLab 1.5: API price and features",
    "ogDescription": "Gemini Omni 1.2 Flash vs VidsLab 1.5 API: from $0.019 per second and from $0.04 per second. Failed generations cost nothing.",
    "robots": "noindex,follow"
  }),
  alternates: { canonical: "/compare/gemini-omni-1.2-flash-vs-vidslab-video-flash", types: { "text/markdown": "/compare/gemini-omni-1.2-flash-vs-vidslab-video-flash.md" } },
};

export default function CompareGeminiOmni12FlashVsVidslabVideoFlashPage() {
  return (
    <PublicShell path="/compare/gemini-omni-1.2-flash-vs-vidslab-video-flash">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/compare">Compare</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Gemini Omni 1.2 Flash vs VidsLab 1.5</span>
            </nav>
            <h1 className="vls-h1">Gemini Omni 1.2 Flash vs VidsLab 1.5</h1>
            <p className="vls-lead">
              Gemini Omni 1.2 Flash is priced per second and VidsLab 1.5 is priced per second. They do not share a served rate option, so the from-prices are $0.019 and $0.04. Failed generations cost nothing on either.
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
                  <span className="vls-vs__name">VidsLab 1.5</span>
                  <span className="vls-big">
                    $0.04
                    <small>/s</small>
                  </span>
                  <span className="vls-vs__at">from, at Any setting</span>
                </div>
              </div>
            </div>
          </aside>
        </header>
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
                  <th scope="col" className="vls-num">VidsLab 1.5</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Length</th>
                  <td data-label="Gemini Omni 1.2 Flash">3 to 15 seconds</td>
                  <td data-label="VidsLab 1.5">
                    <span className="vls-na" title="Not listed">—</span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Resolutions</th>
                  <td data-label="Gemini Omni 1.2 Flash">360p, 720p, 1080p, 4k</td>
                  <td data-label="VidsLab 1.5">
                    <span className="vls-na" title="Not listed">—</span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Aspect ratios</th>
                  <td data-label="Gemini Omni 1.2 Flash">16:9, 9:16</td>
                  <td data-label="VidsLab 1.5">9:16, 16:9</td>
                </tr>
                <tr>
                  <th scope="row">Sound with the video</th>
                  <td data-label="Gemini Omni 1.2 Flash">No</td>
                  <td data-label="VidsLab 1.5">No</td>
                </tr>
                <tr>
                  <th scope="row">Reference video</th>
                  <td data-label="Gemini Omni 1.2 Flash">No</td>
                  <td data-label="VidsLab 1.5">No</td>
                </tr>
                <tr>
                  <th scope="row">Reference images</th>
                  <td data-label="Gemini Omni 1.2 Flash">Up to 10</td>
                  <td data-label="VidsLab 1.5">Up to 1</td>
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
                <li>You are sending more than 1 reference images</li>
              </ul>
            </div>
            <div className="vls-panel vls-list">
              <h3 className="vls-h3">Pick VidsLab 1.5 if</h3>
              <p className="vls-note">Its price and inputs fit your job. It has no listed limit that the other model lacks.</p>
            </div>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Related</h2>
          </div>
          <nav className="vls-chips" aria-label="Related">
            <a href="/models/google/gemini-omni-1.2-flash">Gemini Omni 1.2 Flash</a>
            <a href="/models/vidslab/vidslab-video-flash">VidsLab 1.5</a>
            <a href="/compare">All comparisons</a>
          </nav>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>Which is cheaper, Gemini Omni 1.2 Flash or VidsLab 1.5?</h3>
              <p>
                Gemini Omni 1.2 Flash is priced per second and VidsLab 1.5 is priced per second. They do not share a served rate option, so the from-prices are $0.019 and $0.04.
              </p>
            </div>
            <div className="vls-qa">
              <h3>When should I pick Gemini Omni 1.2 Flash?</h3>
              <p>Pick Gemini Omni 1.2 Flash if you are sending more than 1 reference images.</p>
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
