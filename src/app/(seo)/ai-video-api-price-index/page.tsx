import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "AI Video API Price Index — November 2026 · VidsLab",
    "description": "Published AI video API rates for November 2026, VidsLab's served prices and the other platforms on file, each with its source and checked date.",
    "path": "/ai-video-api-price-index",
    "ogTitle": "VidsLab: AI Video API Price Index — November 2026",
    "ogDescription": "Published AI video API rates for November 2026, VidsLab's served prices and the other platforms on file, each with its source and checked date."
  }),
  alternates: { canonical: "/ai-video-api-price-index", types: { "text/markdown": "/ai-video-api-price-index.md" } },
};

export default function AiVideoApiPriceIndexPage() {
  return (
    <PublicShell path="/ai-video-api-price-index">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Price index</span>
            </nav>
            <h1 className="vls-h1">AI video API price index</h1>
            <p className="vls-lead">
              What the top AI video models cost through an API in November 2026: VidsLab's prices next to other platforms' published prices, each with its source and the date we checked it.
            </p>
            <div className="vls-cta">
              <a className="lp-btn lp-btn--primary vls-btn" href="/sign-in?mode=up&next=%2Fapi-keys">Get an API key</a>
              <a className="lp-btn vls-btn vls-btn--alt" href="/ai-video-api-price-index.csv">Download the CSV</a>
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
              <p className="vls-quote__k">November 2026</p>
              <ul className="vls-facts">
                <li>
                  <strong>16</strong>
                  <span>models</span>
                </li>
                <li>
                  <strong>6</strong>
                  <span>platforms</span>
                </li>
                <li>
                  <strong>162</strong>
                  <span>prices</span>
                </li>
              </ul>
              <p className="vls-quote__at">
                {"Download the same rows as "}
                <a href="/ai-video-api-price-index.csv">CSV</a>
                {" or "}
                <a href="/ai-video-api-price-index.md">Markdown</a>
                .
              </p>
            </div>
          </aside>
        </header>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Cheapest at 720p</h2>
            <p className="vls-sub">The lowest published price at 720p, for each model and type of job.</p>
          </div>
          <div className="vls-panel vls-tablewrap vls-tablewrap--index">
            <table className="vls-table">
              <thead>
                <tr>
                  <th scope="col">Model</th>
                  <th scope="col" className="vls-num">Type</th>
                  <th scope="col" className="vls-num">Cheapest</th>
                  <th scope="col" className="vls-num">Source and date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    <a href="/cheap/seedance-2.5">Seedance 2.5</a>
                  </th>
                  <td data-label="Type">Text to video</td>
                  <td data-label="Cheapest">
                    {"VidsLab "}
                    <strong>$0.21/s</strong>
                  </td>
                  <td data-label="Source and date">
                    <span className="vls-muted">
                      <a href="/pricing" rel="noopener noreferrer">Source</a>
                      {", "}
                      <time dateTime="2026-11-02">2 Nov 2026</time>
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <a href="/cheap/seedance-2.5">Seedance 2.5</a>
                  </th>
                  <td data-label="Type">Reference video</td>
                  <td data-label="Cheapest">
                    {"VidsLab "}
                    <strong>$0.15/s</strong>
                  </td>
                  <td data-label="Source and date">
                    <span className="vls-muted">
                      <a href="/pricing" rel="noopener noreferrer">Source</a>
                      {", "}
                      <time dateTime="2026-11-02">2 Nov 2026</time>
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <a href="/cheap/grok-imagine-video-1.5">Grok Imagine Video 1.5</a>
                  </th>
                  <td data-label="Type">Text to video</td>
                  <td data-label="Cheapest">
                    {"VidsLab "}
                    <strong>$0.07/s</strong>
                  </td>
                  <td data-label="Source and date">
                    <span className="vls-muted">
                      <a href="/pricing" rel="noopener noreferrer">Source</a>
                      {", "}
                      <time dateTime="2026-11-02">2 Nov 2026</time>
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <a href="/cheap/wan-3.0">Wan 3.0</a>
                  </th>
                  <td data-label="Type">Text to video</td>
                  <td data-label="Cheapest">
                    {"VidsLab "}
                    <strong>$0.07/s</strong>
                  </td>
                  <td data-label="Source and date">
                    <span className="vls-muted">
                      <a href="/pricing" rel="noopener noreferrer">Source</a>
                      {", "}
                      <time dateTime="2026-11-02">2 Nov 2026</time>
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <a href="/cheap/seedance-2.0">Seedance 2.0</a>
                  </th>
                  <td data-label="Type">Text to video</td>
                  <td data-label="Cheapest">
                    {"VidsLab "}
                    <strong>$0.15/s</strong>
                  </td>
                  <td data-label="Source and date">
                    <span className="vls-muted">
                      <a href="/pricing" rel="noopener noreferrer">Source</a>
                      {", "}
                      <time dateTime="2026-11-02">2 Nov 2026</time>
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <a href="/cheap/seedance-2.0-fast">Seedance 2.0 Fast</a>
                  </th>
                  <td data-label="Type">Text to video</td>
                  <td data-label="Cheapest">
                    {"VidsLab "}
                    <strong>$0.11/s</strong>
                  </td>
                  <td data-label="Source and date">
                    <span className="vls-muted">
                      <a href="/pricing" rel="noopener noreferrer">Source</a>
                      {", "}
                      <time dateTime="2026-11-02">2 Nov 2026</time>
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <a href="/cheap/seedance-2.0-mini">Seedance 2.0 Mini</a>
                  </th>
                  <td data-label="Type">Text to video</td>
                  <td data-label="Cheapest">
                    {"VidsLab "}
                    <strong>$0.05/s</strong>
                  </td>
                  <td data-label="Source and date">
                    <span className="vls-muted">
                      <a href="/pricing" rel="noopener noreferrer">Source</a>
                      {", "}
                      <time dateTime="2026-11-02">2 Nov 2026</time>
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <a href="/cheap/gemini-omni-1.1-flash">Gemini Omni 1.1 Flash</a>
                  </th>
                  <td data-label="Type">Text to video</td>
                  <td data-label="Cheapest">
                    {"VidsLab "}
                    <strong>$0.071/s</strong>
                  </td>
                  <td data-label="Source and date">
                    <span className="vls-muted">
                      <a href="/pricing" rel="noopener noreferrer">Source</a>
                      {", "}
                      <time dateTime="2026-11-02">2 Nov 2026</time>
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Every price, by model</h2>
            <p className="vls-sub">VidsLab first, then every other platform we can name. Lowest in each column is marked.</p>
          </div>
          <div className="vls-block">
            <h3 className="vls-h3">
              <a href="/cheap/seedance-2.5">Seedance 2.5</a>
            </h3>
            <p className="vls-note">Text to video, per second of video.</p>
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
            <p className="vls-note">Reference video, per second of video.</p>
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
          <div className="vls-block">
            <h3 className="vls-h3">
              <a href="/cheap/grok-imagine-video-1.5">Grok Imagine Video 1.5</a>
            </h3>
            <p className="vls-note">Text to video, per second of video.</p>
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
                    <td data-label="480p" className="is-low">$0.04</td>
                    <td data-label="720p" className="is-low">$0.07</td>
                    <td data-label="1080p" className="is-low">$0.13</td>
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
                    <td data-label="480p">$0.1225</td>
                    <td data-label="720p">$0.2205</td>
                    <td data-label="1080p">$0.392</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Fal</span>
                        <span className="vls-plat__src">
                          <a href="https://fal.ai/models/xai/grok-imagine-video/v1.5/text-to-video" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">$0.08</td>
                    <td data-label="720p">$0.14</td>
                    <td data-label="1080p">$0.25</td>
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
                    <td data-label="480p">$0.08</td>
                    <td data-label="720p">$0.14</td>
                    <td data-label="1080p">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="vls-block">
            <h3 className="vls-h3">
              <a href="/cheap/wan-3.0">Wan 3.0</a>
            </h3>
            <p className="vls-note">Text to video, per second of video.</p>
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
                    <td data-label="480p" className="is-low">$0.04</td>
                    <td data-label="720p" className="is-low">$0.07</td>
                    <td data-label="1080p" className="is-low">$0.14</td>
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
                    <td data-label="480p">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                    <td data-label="720p">$0.0858</td>
                    <td data-label="1080p">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Fal</span>
                        <span className="vls-plat__src">
                          <a href="https://fal.ai/models/alibaba/wan-3.0/text-to-video" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">$0.05</td>
                    <td data-label="720p">$0.10</td>
                    <td data-label="1080p">$0.20</td>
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
                    <td data-label="480p">$0.10</td>
                    <td data-label="720p">$0.10</td>
                    <td data-label="1080p">$0.20</td>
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
                    <td data-label="480p">$0.05</td>
                    <td data-label="720p">$0.10</td>
                    <td data-label="1080p">$0.20</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="vls-block">
            <h3 className="vls-h3">
              <a href="/cheap/nano-banana-pro">Nano Banana Pro</a>
            </h3>
            <p className="vls-note">Text to image, per image.</p>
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
                    <td data-label="1K" className="is-low">$0.04</td>
                    <td data-label="2K" className="is-low">$0.04</td>
                    <td data-label="4K" className="is-low">$0.08</td>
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
                    <td data-label="1K">$0.098</td>
                    <td data-label="2K">$0.098</td>
                    <td data-label="4K">$0.196</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Fal</span>
                        <span className="vls-plat__src">
                          <a href="https://fal.ai/models/fal-ai/nano-banana-pro" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="1K">$0.15</td>
                    <td data-label="2K">$0.15</td>
                    <td data-label="4K">$0.30</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Kie</span>
                        <span className="vls-plat__src">
                          <a href="https://kie.ai/nano-banana-pro" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="1K">$0.09</td>
                    <td data-label="2K">$0.09</td>
                    <td data-label="4K">$0.12</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Sunra</span>
                        <span className="vls-plat__src">
                          <a href="https://sunra.ai/blog/introducing-sunra-mcp" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="1K">$0.1344</td>
                    <td data-label="2K">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                    <td data-label="4K">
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
                    <td data-label="1K">$0.135</td>
                    <td data-label="2K">$0.135</td>
                    <td data-label="4K">$0.24</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="vls-block">
            <h3 className="vls-h3">
              <a href="/cheap/nano-banana-2">Nano Banana 2</a>
            </h3>
            <p className="vls-note">Text to image, per image.</p>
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
                        <span className="vls-plat__name">Higgsfield</span>
                        <span className="vls-plat__src">
                          <a href="https://higgsfield.ai/pricing" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-01">1 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="1K">$0.0735</td>
                    <td data-label="2K">$0.098</td>
                    <td data-label="4K">$0.147</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Fal</span>
                        <span className="vls-plat__src">
                          <a href="https://fal.ai/models/fal-ai/nano-banana-2" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="1K">$0.08</td>
                    <td data-label="2K">$0.12</td>
                    <td data-label="4K">$0.16</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Kie</span>
                        <span className="vls-plat__src">
                          <a href="https://kie.ai/nano-banana-2" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="1K">$0.04</td>
                    <td data-label="2K">$0.06</td>
                    <td data-label="4K">$0.09</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Sunra</span>
                        <span className="vls-plat__src">
                          <a href="https://sunra.ai/blog/introducing-sunra-mcp" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="1K">$0.0672</td>
                    <td data-label="2K">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                    <td data-label="4K">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="vls-block">
            <h3 className="vls-h3">
              <a href="/cheap/grok-imagine-image-2.0">Grok Imagine Image 2.0</a>
            </h3>
            <p className="vls-note">Text to image, per image.</p>
            <div className="vls-panel vls-tablewrap vls-g2 vls-tablewrap--plats">
              <table className="vls-table">
                <thead>
                  <tr>
                    <th scope="col">Platform</th>
                    <th scope="col" className="vls-num">1K</th>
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
                    <td data-label="1K" className="is-low">$0.02</td>
                    <td data-label="2K" className="is-low">$0.02</td>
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
                    <td data-label="1K">$0.0613</td>
                    <td data-label="2K">$0.098</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Fal</span>
                        <span className="vls-plat__src">
                          <a href="https://fal.ai/models/xai/grok-imagine-image/v2.0/text-to-image" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="1K">$0.06</td>
                    <td data-label="2K">$0.08</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Sunra</span>
                        <span className="vls-plat__src">
                          <a href="https://sunra.ai/blog/introducing-sunra-mcp" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="1K">$0.06</td>
                    <td data-label="2K">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="vls-block">
            <h3 className="vls-h3">
              <a href="/cheap/seedance-2.0">Seedance 2.0</a>
            </h3>
            <p className="vls-note">Text to video, per second of video.</p>
            <div className="vls-panel vls-tablewrap vls-tablewrap--plats">
              <table className="vls-table">
                <thead>
                  <tr>
                    <th scope="col">Platform</th>
                    <th scope="col" className="vls-num">480p</th>
                    <th scope="col" className="vls-num">720p</th>
                    <th scope="col" className="vls-num">1080p</th>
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
                    <td data-label="480p" className="is-low">$0.08</td>
                    <td data-label="720p" className="is-low">$0.15</td>
                    <td data-label="1080p" className="is-low">$0.40</td>
                    <td data-label="4K" className="is-low">$0.83</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Higgsfield</span>
                        <span className="vls-plat__src">
                          <a href="https://higgsfield.ai/blog/seedance-2-0-pricing-2026" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                    <td data-label="720p">$0.294</td>
                    <td data-label="1080p">$0.588</td>
                    <td data-label="4K">$1.274</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Fal</span>
                        <span className="vls-plat__src">
                          <a href="https://fal.ai/models/bytedance/seedance-2.0/text-to-video" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                    <td data-label="720p">$0.3034</td>
                    <td data-label="1080p">$0.682</td>
                    <td data-label="4K">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Kie</span>
                        <span className="vls-plat__src">
                          <a href="https://kie.ai/pricing" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">$0.095</td>
                    <td data-label="720p">$0.205</td>
                    <td data-label="1080p">$0.51</td>
                    <td data-label="4K">$1.04</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="vls-block">
            <h3 className="vls-h3">
              <a href="/cheap/seedance-2.0-fast">Seedance 2.0 Fast</a>
            </h3>
            <p className="vls-note">Text to video, per second of video.</p>
            <div className="vls-panel vls-tablewrap vls-g2 vls-tablewrap--plats">
              <table className="vls-table">
                <thead>
                  <tr>
                    <th scope="col">Platform</th>
                    <th scope="col" className="vls-num">480p</th>
                    <th scope="col" className="vls-num">720p</th>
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
                    <td data-label="480p" className="is-low">$0.05</td>
                    <td data-label="720p" className="is-low">$0.11</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Higgsfield</span>
                        <span className="vls-plat__src">
                          <a href="https://higgsfield.ai/blog/seedance-2-0-pricing-2026" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                    <td data-label="720p">$0.1715</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Fal</span>
                        <span className="vls-plat__src">
                          <a href="https://fal.ai/models/bytedance/seedance-2.0/fast/text-to-video" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                    <td data-label="720p">$0.2419</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Kie</span>
                        <span className="vls-plat__src">
                          <a href="https://kie.ai/pricing" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">$0.0585</td>
                    <td data-label="720p">$0.124</td>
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
                    <td data-label="480p">$0.0572</td>
                    <td data-label="720p">$0.1231</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="vls-block">
            <h3 className="vls-h3">
              <a href="/cheap/seedance-2.0-mini">Seedance 2.0 Mini</a>
            </h3>
            <p className="vls-note">Text to video, per second of video.</p>
            <div className="vls-panel vls-tablewrap vls-g2 vls-tablewrap--plats">
              <table className="vls-table">
                <thead>
                  <tr>
                    <th scope="col">Platform</th>
                    <th scope="col" className="vls-num">480p</th>
                    <th scope="col" className="vls-num">720p</th>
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
                    <td data-label="480p" className="is-low">$0.03</td>
                    <td data-label="720p" className="is-low">$0.05</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Higgsfield</span>
                        <span className="vls-plat__src">
                          <a href="https://higgsfield.ai/blog/seedance-2-0-pricing-2026" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">$0.049</td>
                    <td data-label="720p">$0.1225</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Fal</span>
                        <span className="vls-plat__src">
                          <a href="https://fal.ai/models/bytedance/seedance-2.0/mini/text-to-video" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="480p">$0.0721</td>
                    <td data-label="720p">$0.1547</td>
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
                    <td data-label="480p">$0.04</td>
                    <td data-label="720p">$0.08</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="vls-block">
            <h3 className="vls-h3">
              <a href="/cheap/minimax-h3">MiniMax H3</a>
            </h3>
            <p className="vls-note">Reference video, per second of video.</p>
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
          <div className="vls-block">
            <h3 className="vls-h3">
              <a href="/cheap/nano-banana">Nano Banana</a>
            </h3>
            <p className="vls-note">Text to image, per image.</p>
            <div className="vls-panel vls-tablewrap vls-g1 vls-tablewrap--plats">
              <table className="vls-table">
                <thead>
                  <tr>
                    <th scope="col">Platform</th>
                    <th scope="col" className="vls-num">Any size</th>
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
                    <td data-label="Any size" className="is-low">$0.03</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Fal</span>
                        <span className="vls-plat__src">
                          <a href="https://fal.ai/models/fal-ai/nano-banana" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="Any size">$0.0398</td>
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
                    <td data-label="Any size">$0.04</td>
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
                    <td data-label="Any size">$0.039</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="vls-block">
            <h3 className="vls-h3">
              <a href="/cheap/nano-banana-2.1">Nano Banana 2.1</a>
            </h3>
            <p className="vls-note">Text to image, per image.</p>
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
          <div className="vls-block">
            <h3 className="vls-h3">
              <a href="/cheap/seedream-5.0-pro">Seedream 5.0 Pro</a>
            </h3>
            <p className="vls-note">Text to image, per image.</p>
            <div className="vls-panel vls-tablewrap vls-g3 vls-tablewrap--plats">
              <table className="vls-table">
                <thead>
                  <tr>
                    <th scope="col">Platform</th>
                    <th scope="col" className="vls-num">1K</th>
                    <th scope="col" className="vls-num">1.5K</th>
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
                    <td data-label="1K" className="is-low">$0.04</td>
                    <td data-label="1.5K" className="is-low">$0.04</td>
                    <td data-label="2K" className="is-low">$0.04</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Higgsfield</span>
                        <span className="vls-plat__src">
                          <a href="https://higgsfield.ai/blog/photo-to-ai-video" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="1K">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                    <td data-label="1.5K">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                    <td data-label="2K">$0.147</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <span className="vls-plat">
                        <span className="vls-plat__name">Fal</span>
                        <span className="vls-plat__src">
                          <a href="https://fal.ai/models/bytedance/seedream/v5/pro/text-to-image" rel="noopener noreferrer">Source</a>
                          {" · checked "}
                          <time dateTime="2026-11-02">2 Nov 2026</time>
                        </span>
                      </span>
                    </th>
                    <td data-label="1K">$0.0675</td>
                    <td data-label="1.5K">$0.0675</td>
                    <td data-label="2K">$0.135</td>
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
                    <td data-label="1K">$0.045</td>
                    <td data-label="1.5K">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                    <td data-label="2K">$0.09</td>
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
                    <td data-label="1K">$0.045</td>
                    <td data-label="1.5K">
                      <span className="vls-na" title="Not listed">—</span>
                    </td>
                    <td data-label="2K">$0.09</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="vls-block">
            <h3 className="vls-h3">
              <a href="/cheap/gpt-image-2.5-sunburst">GPT Image 2.5 Sunburst</a>
            </h3>
            <p className="vls-note">Text to image, per image.</p>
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
          <div className="vls-block">
            <h3 className="vls-h3">
              <a href="/cheap/gpt-image-2.5-flare">GPT Image 2.5 Flare</a>
            </h3>
            <p className="vls-note">Text to image, per image.</p>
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
                          <a href="https://fal.ai/models/openai/gpt-image-2.5/flare/text-to-image" rel="noopener noreferrer">Source</a>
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
          <div className="vls-block">
            <h3 className="vls-h3">
              <a href="/cheap/gemini-omni-1.1-flash">Gemini Omni 1.1 Flash</a>
            </h3>
            <p className="vls-note">Text to video, per second of video.</p>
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
            <h2 className="vls-h2">How we check</h2>
          </div>
          <p className="vls-sub">
            {"VidsLab's prices come from "}
            <a href="/pricing">our pricing page</a>
            {", checked "}
            <time dateTime="2026-11-02">2 Nov 2026</time>
            . Every other price keeps the link to its source and the date we checked it. All prices are in US dollars. Quality is not ranked.
          </p>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Changes since last month</h2>
            <p className="vls-sub">This is the first month on record, so there is nothing to compare yet.</p>
          </div>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>Where does each number come from?</h3>
              <p>
                VidsLab's prices are our live prices, from the pricing page. Every other price is that platform's published price, with a link to its source and the date we checked it. A platform we cannot name is left out.
              </p>
            </div>
            <div className="vls-qa">
              <h3>How often does this change?</h3>
              <p>We save a snapshot each month. When a new month is saved, this page shows which prices moved since the last one.</p>
            </div>
            <div className="vls-qa">
              <h3>Is the cheapest row what I will be billed?</h3>
              <p>
                Only VidsLab's prices are what VidsLab charges. Another platform's price is what they published on the date shown, for the setting named. Get a free quote for your request with POST /v1/estimate before you run it.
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
