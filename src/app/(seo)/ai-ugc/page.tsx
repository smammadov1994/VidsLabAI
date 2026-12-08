import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "AI UGC Video Generator & API — UGC ads from $0.09/image",
    "description": "AI UGC on VidsLab: VidsLab-Image 1.5 from $0.09 per image; VidsLab 1.5 from $0.04 per second. Pay per call, failed generations free.",
    "path": "/ai-ugc",
    "ogTitle": "VidsLab: AI UGC Video Generator & API — UGC ads from $0.09/image",
    "ogDescription": "AI UGC on VidsLab: VidsLab-Image 1.5 from $0.09 per image; VidsLab 1.5 from $0.04 per second. Pay per call, failed generations free."
  }),
  alternates: { canonical: "/ai-ugc", types: { "text/markdown": "/ai-ugc.md" } },
};

export default function AiUgcPage() {
  return (
    <PublicShell path="/ai-ugc">
    <article>
      <div className="vls">
        <header className="vls-hero">
          <div className="vls-hero__main">
            <nav className="vls-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="vls-crumbs__sep" aria-hidden="true">/</span>
              <span aria-current="page">AI UGC</span>
            </nav>
            <h1 className="vls-h1">AI UGC video generator and API</h1>
            <p className="vls-lead">
              Videos and stills that look filmed on a phone: a creator talking about your product, or your app's real screens in use. From $0.09/image, and you pay only for calls that work. Label it as AI: it is not a real customer's review.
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
            <div className="vls-stack" aria-hidden="true">
              <img className="vls-stack__1" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='608' height='1080'/%3E" alt="Example still made with VidsLab-Image 1.5" width="360" height="640" loading="lazy" decoding="async" data-media-slot="/api-platform/examples/ugc-real-1/ugc-real-1-1.webp" />
              <img className="vls-stack__2" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='608' height='1080'/%3E" alt="Example still made with VidsLab-Image 1.5" width="360" height="640" loading="lazy" decoding="async" data-media-slot="/api-platform/examples/ugc-real-1/ugc-real-1-2.webp" />
              <img className="vls-stack__3" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='613' height='1080'/%3E" alt="Example still made with VidsLab-Image 1.5" width="360" height="640" loading="lazy" decoding="async" data-media-slot="/api-platform/examples/ugc-real-1/ugc-real-1-3.webp" />
            </div>
          </aside>
        </header>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">The models</h2>
            <p className="vls-sub">
              Use them one call at a time, or let a system run them for you. A system run bills your balance as it goes; it has no single fixed price.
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
            <h2 className="vls-h2">Example stills</h2>
            <p className="vls-sub">Made with VidsLab-Image 1.5. They show the model, not real customers.</p>
          </div>
          <div className="vls-gallery">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='608' height='1080'/%3E" alt="Example still made with VidsLab-Image 1.5" width="360" height="640" loading="lazy" decoding="async" data-media-slot="/api-platform/examples/ugc-real-1/ugc-real-1-1.webp" />
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='608' height='1080'/%3E" alt="Example still made with VidsLab-Image 1.5" width="360" height="640" loading="lazy" decoding="async" data-media-slot="/api-platform/examples/ugc-real-1/ugc-real-1-2.webp" />
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='613' height='1080'/%3E" alt="Example still made with VidsLab-Image 1.5" width="360" height="640" loading="lazy" decoding="async" data-media-slot="/api-platform/examples/ugc-real-1/ugc-real-1-3.webp" />
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='608' height='1080'/%3E" alt="Example still made with VidsLab-Image 1.5" width="360" height="640" loading="lazy" decoding="async" data-media-slot="/api-platform/examples/ugc-real-1/ugc-real-1-4.webp" />
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='611' height='1080'/%3E" alt="Example still made with VidsLab-Image 1.5" width="360" height="640" loading="lazy" decoding="async" data-media-slot="/api-platform/examples/ugc-real-1/ugc-real-1-5.webp" />
          </div>
        </section>
        <section className="vls-sec">
          <div className="vls-sec__head">
            <h2 className="vls-h2">Two ready-made ad systems</h2>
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
            <a href="https://docs.vidslab.ai/viral-videos">Viral videos</a>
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
              <h3>What does VidsLab make for UGC?</h3>
              <p>
                Two ready-made systems and the models behind them. Talking Head UGC is a creator talking to camera about your product. App ad puts your app's real screens in a video that looks filmed on a phone. Each one runs the steps listed on this page, nothing more.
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
