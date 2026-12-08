import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "AI UGC Ads for SaaS — creator hook + product demo · VidsLab",
    "description": "A creator hook and a product demo for SaaS ads, made as two AI UGC system runs. From $0.09/image for stills and $0.04/s for video. Failed generations are free.",
    "path": "/ai-ugc/for-saas",
    "ogTitle": "VidsLab: AI UGC Ads for SaaS — creator hook + product demo",
    "ogDescription": "A creator hook and a product demo for SaaS ads, made as two AI UGC system runs. From $0.09/image for stills and $0.04/s for video. Failed generations are free."
  }),
  alternates: { canonical: "/ai-ugc/for-saas", types: { "text/markdown": "/ai-ugc/for-saas.md" } },
};

export default function AiUgcForSaasPage() {
  return (
    <PublicShell path="/ai-ugc/for-saas">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <a href="/ai-ugc">AI UGC</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">For SaaS</span>
            </nav>
            <h1 className="vls-h1">AI UGC Ads for SaaS — creator hook + product demo</h1>
            <p className="vls-lead">
              For SaaS, use two systems: Talking Head UGC for a creator who talks to camera, and App ad for your product on screen. You run them separately.
            </p>
            <div className="vls-cta">
              <a className="lp-btn lp-btn--primary vls-btn" href="/sign-in?mode=up&next=%2Fapi-keys">Get an API key</a>
              <a className="lp-btn vls-btn vls-btn--alt" href="/systems">See systems</a>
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
              <p className="vls-quote__k">What it costs on VidsLab</p>
              <ul className="vls-rates vls-rates--big">
                <li>
                  <span>VidsLab-Image 1.5</span>
                  <strong>$0.09/image</strong>
                </li>
                <li>
                  <span>VidsLab 1.5</span>
                  <strong>$0.04/s</strong>
                </li>
              </ul>
              <p className="vls-quote__at">Pay only for calls that work. Failed generations are free.</p>
            </div>
          </aside>
        </header>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">The two systems</h2>
          </div>
          <div className="vls-duo">
            <div className="vls-panel vls-steps">
              <h3 className="vls-steps__h">Talking Head UGC</h3>
              <p className="vls-steps__p">A creator talks to camera about your product, like a real customer video.</p>
              <ol>
                <li>
                  <span className="vls-steps__n">01</span>
                  <span>Puts your product, your brand and the direction into one brief.</span>
                </li>
                <li>
                  <span className="vls-steps__n">02</span>
                  <span>Writes what the creator says, opening line first, in your brand voice.</span>
                </li>
                <li>
                  <span className="vls-steps__n">03</span>
                  <span>Uses your creator, or casts one who fits your audience.</span>
                </li>
                <li>
                  <span className="vls-steps__n">04</span>
                  <span>Films the creator saying each line, on a phone.</span>
                </li>
                <li>
                  <span className="vls-steps__n">05</span>
                  <span>Cuts the scenes into one video.</span>
                </li>
              </ol>
            </div>
            <div className="vls-panel vls-steps">
              <h3 className="vls-steps__h">App ad</h3>
              <p className="vls-steps__p">Your app’s real screens in a video that looks filmed on a phone.</p>
              <ol>
                <li>
                  <span className="vls-steps__n">01</span>
                  <span>Puts your app, your recording and your brand into one brief.</span>
                </li>
                <li>
                  <span className="vls-steps__n">02</span>
                  <span>Writes the voiceover around what your screens show.</span>
                </li>
                <li>
                  <span className="vls-steps__n">03</span>
                  <span>Plans which screen shows at each moment.</span>
                </li>
                <li>
                  <span className="vls-steps__n">04</span>
                  <span>Films your screens in use, like a real phone on camera.</span>
                </li>
                <li>
                  <span className="vls-steps__n">05</span>
                  <span>Cuts the shots to the voiceover.</span>
                </li>
              </ol>
            </div>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Make the parts yourself</h2>
            <p className="vls-sub">
              {"Prefer to make the stills and clips yourself? These are the models. "}
              <a href="https://docs.vidslab.ai/system-runs">Run a system</a>
              {" instead to let VidsLab do every step."}
            </p>
          </div>
          <div className="vls-cards">
            <a className="vls-card" href="/models/vidslab/ugc-image-1">
              <span className="vls-card__k">image</span>
              <span className="vls-card__name">VidsLab-Image 1.5</span>
              <span className="vls-card__note">Our own model for realistic phone-shot UGC people.</span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.09</strong>
                {" per image"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
            <a className="vls-card" href="/models/vidslab/vidslab-video-flash">
              <span className="vls-card__k">video</span>
              <span className="vls-card__name">VidsLab 1.5</span>
              <span className="vls-card__note">
                Fast video generation from a prompt or start frame. Choose Talking Video for a spoken script and optional voice reference from any playable audio or video. One 10-second video in 16:9 or 9:16.
              </span>
              <span className="vls-card__price">
                {"from "}
                <strong>$0.04</strong>
                {" per second"}
              </span>
              <span className="vls-card__go" aria-hidden="true">→</span>
            </a>
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Keep reading</h2>
          </div>
          <nav className="vls-chips" aria-label="Related">
            <a href="/ai-ugc">AI UGC</a>
            <a href="/ai-ugc/for-apps">For apps</a>
            <a href="/ai-ugc/for-saas">For SaaS</a>
            <a href="/ai-ugc/api">API</a>
            <a href="/ai-ugc/alternatives/arcads">Arcads alternative</a>
            <a href="/ai-ugc/alternatives/creatify">Creatify alternative</a>
            <a href="/systems">Systems</a>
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
