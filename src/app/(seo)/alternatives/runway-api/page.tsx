import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Runway alternative — 100 models, one key, lowest price",
    "description": "Comparing Runway? VidLab is one prepaid API key for 100 video, image, audio and 3D models at the lowest listed price, and failed generations cost nothing.",
    "path": "/alternatives/runway-api",
    "ogTitle": "VidLab: Runway alternative — 100 models, one key, lowest price",
    "ogDescription": "Comparing Runway? VidLab is one prepaid API key for 100 video, image, audio and 3D models at the lowest listed price, and failed generations cost nothing.",
    "robots": "noindex,follow"
  }),
};

export default function AlternativesRunwayApiPage() {
  return (
    <PublicShell path="/alternatives/runway-api">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/alternatives">Alternatives</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Runway alternative</span>
            </nav>
            <h1 className="vls-h1">Runway alternative: one key for 100 models</h1>
            <p className="vls-lead">
              If you are comparing Runway, this is what VidLab carries and what to check before you move a call. VidLab is one prepaid API key for 100 models (37 image, 57 video, 5 audio, 1 upscale), from $0.0018 per second, and a failed generation costs nothing.
            </p>
            <div className="vls-cta">
              <a className="lp-btn lp-btn--primary vls-btn" href="/sign-in?mode=up&next=%2Fapi-keys">Get an API key</a>
              <a className="lp-btn vls-btn vls-btn--alt" href="/models">See all models</a>
            </div>
          </div>
          <aside className="vls-hero__aside">
            <div className="vls-panel vls-quote">
              <p className="vls-quote__k">VidLab, from</p>
              <span className="vls-big">
                $0.0018
                <small>/s</small>
              </span>
              <p className="vls-quote__at">per second, on the cheapest model</p>
              <ul className="vls-facts">
                <li>
                  <strong>100</strong>
                  <span>models</span>
                </li>
                <li>
                  <strong>17</strong>
                  <span>makers</span>
                </li>
                <li>
                  <strong>1</strong>
                  <span>key</span>
                </li>
              </ul>
            </div>
          </aside>
        </header>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">What VidLab covers, by maker</h2>
            <p className="vls-sub">
              {"Each maker's models are listed with their own rates on "}
              <a href="/models">the model catalogue</a>
              . A model's page names its inputs, its options and the exact charge for each option.
            </p>
          </div>
          <div className="vls-panel vls-tablewrap vls-g2">
            <table className="vls-table">
              <thead>
                <tr>
                  <th scope="col">Maker</th>
                  <th scope="col" className="vls-num">Models on VidLab</th>
                  <th scope="col" className="vls-num">From (USD)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Alibaba</th>
                  <td data-label="Models on VidLab">21</td>
                  <td data-label="From (USD)">$0.02 per image</td>
                </tr>
                <tr>
                  <th scope="row">ByteDance</th>
                  <td data-label="Models on VidLab">19</td>
                  <td data-label="From (USD)">$0.0018 per second</td>
                </tr>
                <tr>
                  <th scope="row">Google</th>
                  <td data-label="Models on VidLab">11</td>
                  <td data-label="From (USD)">$0.019 per second</td>
                </tr>
                <tr>
                  <th scope="row">Black Forest Labs</th>
                  <td data-label="Models on VidLab">8</td>
                  <td data-label="From (USD)">$0.01 per image</td>
                </tr>
                <tr>
                  <th scope="row">Kuaishou</th>
                  <td data-label="Models on VidLab">7</td>
                  <td data-label="From (USD)">$0.05 per second</td>
                </tr>
                <tr>
                  <th scope="row">VidLab</th>
                  <td data-label="Models on VidLab">5</td>
                  <td data-label="From (USD)">$0.04 per second</td>
                </tr>
                <tr>
                  <th scope="row">MiniMax</th>
                  <td data-label="Models on VidLab">5</td>
                  <td data-label="From (USD)">$0.04 per second</td>
                </tr>
                <tr>
                  <th scope="row">Shengshu</th>
                  <td data-label="Models on VidLab">5</td>
                  <td data-label="From (USD)">$0.04 per second</td>
                </tr>
                <tr>
                  <th scope="row">xAI</th>
                  <td data-label="Models on VidLab">5</td>
                  <td data-label="From (USD)">$0.02 per image</td>
                </tr>
                <tr>
                  <th scope="row">OpenAI</th>
                  <td data-label="Models on VidLab">4</td>
                  <td data-label="From (USD)">$0.02 per image</td>
                </tr>
                <tr>
                  <th scope="row">PixVerse</th>
                  <td data-label="Models on VidLab">2</td>
                  <td data-label="From (USD)">$0.02 per second</td>
                </tr>
                <tr>
                  <th scope="row">Skywork</th>
                  <td data-label="Models on VidLab">2</td>
                  <td data-label="From (USD)">$0.08 per second</td>
                </tr>
                <tr>
                  <th scope="row">Microsoft</th>
                  <td data-label="Models on VidLab">2</td>
                  <td data-label="From (USD)">$0.02 per image</td>
                </tr>
                <tr>
                  <th scope="row">Sand AI</th>
                  <td data-label="Models on VidLab">1</td>
                  <td data-label="From (USD)">$0.075 per second</td>
                </tr>
                <tr>
                  <th scope="row">Midjourney</th>
                  <td data-label="Models on VidLab">1</td>
                  <td data-label="From (USD)">$0.06 per image</td>
                </tr>
                <tr>
                  <th scope="row">Tencent</th>
                  <td data-label="Models on VidLab">1</td>
                  <td data-label="From (USD)">$0.03 per image</td>
                </tr>
                <tr>
                  <th scope="row">Suno</th>
                  <td data-label="Models on VidLab">1</td>
                  <td data-label="From (USD)">$0.08 per job</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">What to check before you switch</h2>
          </div>
          <div className="vls-checks">
            <div className="vls-panel">
              <h3 className="vls-h3">Rate per option, not per model</h3>
              <p className="vls-note">
                Every option a model offers has its own row on its model page and on /pricing, in US dollars, with the billing unit named.
              </p>
            </div>
            <div className="vls-panel">
              <h3 className="vls-h3">The billing unit</h3>
              <p className="vls-note">
                Seconds, images, jobs and 1,000-character blocks are all labelled, so a per-second model and a per-image model can be compared on one request.
              </p>
            </div>
            <div className="vls-panel">
              <h3 className="vls-h3">Failed calls</h3>
              <p className="vls-note">
                A failed generation releases its hold. Nothing is charged after the fact and nothing is billed on a retry.
              </p>
            </div>
            <div className="vls-panel">
              <h3 className="vls-h3">One key, every model</h3>
              <p className="vls-note">
                A single prepaid balance and one key cover all the models in the catalogue, subject to the key's own model and spending limits.
              </p>
            </div>
            <div className="vls-panel">
              <h3 className="vls-h3">A ceiling on the charge</h3>
              <p className="vls-note">
                Quote the request first, then send the approved amount as max_cost_usd so a call cannot cost more than you agreed.
              </p>
            </div>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Moving a call over</h2>
          </div>
          <p className="vls-sub">
            {"Send "}
            <code>POST /v1/generations</code>
            {" with a VidLab model id in the "}
            <code>model</code>
            {" field and your settings in "}
            <code>input</code>
            {". The response returns a job id at once; read "}
            <code>{"GET /v1/generations/{id}"}</code>
            {", or add "}
            <code>?wait=60</code>
            {" to hold the call until the job finishes. Only the base URL, the key and the model id change. The "}
            <a href="https://docs.vidlab.ai/quickstart">quickstart</a>
            {" shows the whole flow, and "}
            <code>GET /v1/models</code>
            {" returns the current catalogue without a key."}
          </p>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">When Runway may fit better</h2>
          </div>
          <div className="vls-panel vls-list">
            <ul>
              <li>
                {"You need a specific model that VidLab does not carry yet. The catalogue on "}
                <a href="/models">/models</a>
                {" is the complete list."}
              </li>
              <li>You need a deployment shape VidLab does not offer, such as running a model on your own infrastructure.</li>
              <li>You already have committed spend or a contract with Runway that you would rather use up first.</li>
            </ul>
          </div>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>How does VidLab compare with Runway on price?</h3>
              <p>
                VidLab lists a rate for every model option on /pricing, and POST /v1/estimate prices one request with your exact settings without a key. Runway sets its own prices and changes them on its own schedule, so check their current page before you compare two figures.
              </p>
            </div>
            <div className="vls-qa">
              <h3>How much work is it to move a call over?</h3>
              <p>
                {"One request shape covers every model: POST /v1/generations with a VidLab model id and the inputs, then GET /v1/generations/{id} for the result. Each model's own page shows its id, its options and a code sample, so the change is the base URL, the key and the model id."}
              </p>
            </div>
            <div className="vls-qa">
              <h3>Are failed generations billed?</h3>
              <p>
                A failed generation costs nothing. VidLab holds the price while a call runs and releases the hold if the call fails; you are charged once, on success. Retry with a new idempotency key after a job reaches a failed state, and keep the original key when you retry a request whose answer you never received.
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
        <nav className="vls-chips" aria-label="More from VidLab">
          <a href="/models">Every model</a>
          <a href="/pricing">All rates</a>
          <a href="/create">What you can make</a>
          <a href="/api-keys">Get an API key</a>
          <a href="/alternatives/sume">Sume alternative</a>
          <a href="/alternatives/sunra">Sunra alternative</a>
        </nav>
      </div>
    </article>
    </PublicShell>
  );
}
