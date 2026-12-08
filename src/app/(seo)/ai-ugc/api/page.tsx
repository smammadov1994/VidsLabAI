import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "AI UGC API — VidsLab-Image 1.5 and Talking Video · VidsLab",
    "description": "Call VidsLab-Image 1.5 and VidsLab 1.5 on one API key. From $0.09/image for stills and $0.04/s for video. Failed generations are free.",
    "path": "/ai-ugc/api",
    "ogTitle": "VidsLab: AI UGC API — VidsLab-Image 1.5 and Talking Video",
    "ogDescription": "Call VidsLab-Image 1.5 and VidsLab 1.5 on one API key. From $0.09/image for stills and $0.04/s for video. Failed generations are free."
  }),
  alternates: { canonical: "/ai-ugc/api", types: { "text/markdown": "/ai-ugc/api.md" } },
};

export default function AiUgcApiPage() {
  return (
    <PublicShell path="/ai-ugc/api">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/ai-ugc">AI UGC</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">API</span>
            </nav>
            <h1 className="vls-h1">AI UGC API</h1>
            <p className="vls-lead">
              Call VidsLab-Image 1.5 and VidsLab 1.5 on one key. Getting a price is free and needs no key; running it uses your key. Failed generations are free.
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
            <div className="vls-panel vls-steps">
              <h3 className="vls-steps__h">How it works</h3>
              <ol>
                <li>
                  <span className="vls-steps__n">01</span>
                  <span>Send POST /v1/estimate with the model id and the input. The estimate is free and needs no key.</span>
                </li>
                <li>
                  <span className="vls-steps__n">02</span>
                  <span>Send POST /v1/generations with the same body and your VidsLab key.</span>
                </li>
                <li>
                  <span className="vls-steps__n">03</span>
                  <span>{"Read GET /v1/generations/{id} for the status and, on success, the output URLs."}</span>
                </li>
              </ol>
            </div>
          </aside>
        </header>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Copy a call</h2>
          </div>
          <div className="vls-block">
            <h3 className="vls-h3">VidsLab-Image 1.5</h3>
            <p className="vls-note">
              {"From $0.09 per image. The model id is "}
              <code>ugc-image-1</code>
              .
            </p>
            <div className="vls-code">
              <div className="vls-code__bar">
                <span className="vls-code__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                ugc-image-1 · estimate, then generate
              </div>
              <pre>
                <code>
                  {"curl -s https://vidslab.ai/v1/estimate \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"ugc-image-1\",\"input\":{\"prompt\":\"A product on a table\",\"aspect_ratio\":\"9:16\"}}'\n\ncurl -s https://vidslab.ai/v1/generations \\\n  -H \"authorization: Bearer $VIDSLAB_API_KEY\" \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"ugc-image-1\",\"input\":{\"prompt\":\"A product on a table\",\"aspect_ratio\":\"9:16\"}}'"}
                </code>
              </pre>
            </div>
          </div>
          <div className="vls-block">
            <h3 className="vls-h3">VidsLab 1.5</h3>
            <p className="vls-note">
              {"From $0.04 per second. The model id is "}
              <code>vidslab-video-flash</code>
              .
            </p>
            <div className="vls-code">
              <div className="vls-code__bar">
                <span className="vls-code__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                vidslab-video-flash · estimate, then generate
              </div>
              <pre>
                <code>
                  {"curl -s https://vidslab.ai/v1/estimate \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"vidslab-video-flash\",\"input\":{\"text\":\"The line to say\",\"aspect_ratio\":\"9:16\"}}'\n\ncurl -s https://vidslab.ai/v1/generations \\\n  -H \"authorization: Bearer $VIDSLAB_API_KEY\" \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\":\"vidslab-video-flash\",\"input\":{\"text\":\"The line to say\",\"aspect_ratio\":\"9:16\"}}'"}
                </code>
              </pre>
            </div>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Keep reading</h2>
          </div>
          <nav className="vls-chips" aria-label="Related">
            <a href="https://docs.vidslab.ai/system-runs">Run a system</a>
            <a href="https://docs.vidslab.ai/viral-videos">Viral videos</a>
            <a href="/models/vidslab/ugc-image-1">VidsLab-Image 1.5</a>
            <a href="/models/vidslab/vidslab-video-flash">VidsLab 1.5</a>
            <a href="/ai-ugc">AI UGC</a>
            <a href="/ai-ugc/for-apps">For apps</a>
            <a href="/ai-ugc/for-saas">For SaaS</a>
            <a href="/ai-ugc/api">API</a>
            <a href="/ai-ugc/alternatives/arcads">Arcads alternative</a>
            <a href="/ai-ugc/alternatives/creatify">Creatify alternative</a>
          </nav>
        </section>
        <section className="vls-sec vls-faq">
          <div className="vls-faq__intro">
            <h2 className="vls-h2">Frequently asked questions</h2>
          </div>
          <div className="vls-faq__list">
            <div className="vls-qa">
              <h3>Is AI UGC allowed in social ads?</h3>
              <p>
                {"Label AI content and do not present it as a real customer testimonial. Read each advertising platform's own rules before you run the ad. "}
                <a href="https://www.tiktok.com/community-guidelines/en/integrity-authenticity" rel="noopener noreferrer">
                  TikTok integrity and authenticity rules
                </a>
                . This page does not give legal advice.
              </p>
            </div>
            <div className="vls-qa">
              <h3>How much does an AI UGC ad cost on VidsLab?</h3>
              <p>
                VidsLab-Image 1.5 from $0.09 per image; VidsLab 1.5 from $0.04 per second. Each model call has its own price, and a full ad has no fixed price. Get a free quote first with POST /v1/estimate.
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
