import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "VidsLab facts: the AI model API at vidslab.ai",
    "description": "VidsLab facts: one API key for 100 AI image, video and audio models, pay per use, failed generations free. Prices, links and what VidsLab is not.",
    "path": "/about/facts",
    "ogTitle": "VidsLab facts: the AI model API at vidslab.ai",
    "ogDescription": "VidsLab facts: one API key for 100 AI image, video and audio models, pay per use, failed generations free. Prices, links and what VidsLab is not."
  }),
  alternates: { canonical: "/about/facts", types: { "text/markdown": "/about/facts.md" } },
};

export default function AboutFactsPage() {
  return (
    <PublicShell path="/about/facts">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/about">About</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">Facts</span>
            </nav>
            <h1 className="vls-h1">VidsLab facts</h1>
            <p className="vls-lead">
              VidsLab (vidslab.ai) is one API key for 100 image, video and audio models from 17 makers. You pay per use from a prepaid balance, and a failed generation costs nothing.
            </p>
            <div className="vls-cta">
              <a className="lp-btn lp-btn--primary vls-btn" href="/sign-in?mode=up&next=%2Fapi-keys">Get an API key</a>
              <a className="lp-btn vls-btn vls-btn--alt" href="https://docs.vidslab.ai/" target="_blank" rel="noopener">View docs</a>
            </div>
            <p className="vls-checked">
              <span className="vls-checked__dot" aria-hidden="true" />
              <span>
                {"Last updated "}
                <time dateTime="2026-11-02">2 Nov 2026</time>
              </span>
            </p>
          </div>
          <aside className="vls-hero__aside">
            <div className="vls-panel vls-quote">
              <p className="vls-quote__k">VidsLab in numbers, today</p>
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
                  <span>API key</span>
                </li>
              </ul>
              <p className="vls-quote__at">
                {"API base URL: "}
                <code>https://vidslab.ai/v1</code>
              </p>
            </div>
          </aside>
        </header>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">What VidsLab is</h2>
          </div>
          <div className="vls-panel vls-list">
            <ul>
              <li>One API key and one endpoint, POST /v1/generations, for every model in the catalogue.</li>
              <li>
                Prepaid and pay per use: you add credit, each generation holds its price while it runs, and only a success is charged.
              </li>
              <li>A failed generation costs nothing. Its hold is released.</li>
              <li>Free price checks before you spend: POST /v1/estimate needs no key.</li>
              <li>
                Made for AI agents too: the VidsLab Agent Skill (SKILL.md) gives Claude Code, Codex, Cursor and other agents the whole API.
              </li>
              <li>A command-line tool for the same API.</li>
              <li>Ready-made systems that make a whole video, with checkpoints you approve (POST /v1/system-runs).</li>
            </ul>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">What VidsLab is not</h2>
            <p className="vls-sub">Other products share the name. They are not ours.</p>
          </div>
          <div className="vls-panel vls-list vls-list--not">
            <ul>
              <li>
                Not the iPhone app “Video Editor with Music・VidsLab” by Onelight Apps CY Ltd. That is a separate product from a separate company.
              </li>
              <li>Not the iPhone app “VidsLab: AI Video Maker” by Medet Berimen. Also a separate product.</li>
              <li>Not vidslab.app. That domain is not run by VidsLab.</li>
              <li>Not a video editing app. VidsLab is an API for developers and their agents.</li>
              <li>
                Not a single-model tool. VidsLab serves models from 17 makers, including Alibaba, ByteDance, Google, Black Forest Labs, and names each model's maker on its page.
              </li>
            </ul>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Prices</h2>
            <p className="vls-sub">
              {"Starting prices today, read from the live catalogue. Every option and its price is on "}
              <a href="/pricing">the pricing page</a>
              .
            </p>
          </div>
          <div className="vls-panel vls-tablewrap vls-tablewrap--index">
            <table className="vls-table">
              <thead>
                <tr>
                  <th scope="col">Model</th>
                  <th scope="col" className="vls-num">Maker</th>
                  <th scope="col" className="vls-num">From</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    <a href="/models/google/gemini-omni-1.2-flash">Gemini Omni 1.2 Flash</a>
                  </th>
                  <td data-label="Maker">Google</td>
                  <td data-label="From">
                    <strong>$0.019</strong>
                    {" per second"}
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <a href="/models/kuaishou/kling-4.0">Kling 4.0</a>
                  </th>
                  <td data-label="Maker">Kuaishou</td>
                  <td data-label="From">
                    <strong>$0.135</strong>
                    {" per second"}
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <a href="/models/sand-ai/magi-2">MAGI-2</a>
                  </th>
                  <td data-label="Maker">Sand AI</td>
                  <td data-label="From">
                    <strong>$0.075</strong>
                    {" per second"}
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <a href="/models/bytedance/seedance-2.5">Seedance 2.5</a>
                  </th>
                  <td data-label="Maker">ByteDance</td>
                  <td data-label="From">
                    <strong>$0.09</strong>
                    {" per second"}
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <a href="/models/vidslab/seedance-2.5-boost">Seedance 2.5 Boost</a>
                  </th>
                  <td data-label="Maker">VidsLab</td>
                  <td data-label="From">
                    <strong>$0.27</strong>
                    {" per second"}
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <a href="/models/vidslab/vidslab-video-flash">VidsLab 1.5</a>
                  </th>
                  <td data-label="Maker">VidsLab</td>
                  <td data-label="From">
                    <strong>$0.04</strong>
                    {" per second"}
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <a href="/models/vidslab/vidra-3.0">Vidra 3.0</a>
                  </th>
                  <td data-label="Maker">VidsLab</td>
                  <td data-label="From">
                    <strong>$0.10</strong>
                    {" per second"}
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <a href="/models/alibaba/wan-4-preview">Wan 4 Preview</a>
                  </th>
                  <td data-label="Maker">Alibaba</td>
                  <td data-label="From">
                    <strong>$0.025</strong>
                    {" per second"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Links</h2>
          </div>
          <div className="vls-panel vls-tablewrap vls-tablewrap--index">
            <table className="vls-table">
              <thead>
                <tr>
                  <th scope="col">What</th>
                  <th scope="col" className="vls-num">Where</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">API base URL</th>
                  <td data-label="Where">
                    <code>https://vidslab.ai/v1</code>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Docs</th>
                  <td data-label="Where">
                    <a href="https://docs.vidslab.ai" rel="noopener">https://docs.vidslab.ai</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Pricing</th>
                  <td data-label="Where">
                    <a href="/pricing">https://vidslab.ai/pricing</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Models</th>
                  <td data-label="Where">
                    <a href="/models">https://vidslab.ai/models</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">CLI docs</th>
                  <td data-label="Where">
                    <a href="https://docs.vidslab.ai/cli" rel="noopener">https://docs.vidslab.ai/cli</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Agent Skill</th>
                  <td data-label="Where">
                    <a href="/SKILL.md">https://vidslab.ai/SKILL.md</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Agent Skill guide</th>
                  <td data-label="Where">
                    <a href="https://docs.vidslab.ai/agent-skill" rel="noopener">https://docs.vidslab.ai/agent-skill</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">llms.txt</th>
                  <td data-label="Where">
                    <a href="/llms.txt">https://vidslab.ai/llms.txt</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">GitHub</th>
                  <td data-label="Where">
                    <a href="https://github.com/vidslab-ai" rel="noopener">https://github.com/vidslab-ai</a>
                  </td>
                </tr>
              </tbody>
            </table>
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
          <a href="/about">About</a>
          <a href="/models">Models</a>
          <a href="/pricing">Pricing</a>
          <a href="/api-keys">Get an API key</a>
        </nav>
      </div>
    </article>
    </PublicShell>
  );
}
