import { pageMetadata } from "@/lib/site-metadata";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata = pageMetadata({
  "title": "FAQ · VidsLab",
  "description": "Short answers on billing, failed jobs, API keys, limits, uploads and how long results are kept.",
  "path": "/faq",
  "ogTitle": "VidsLab: FAQ",
  "ogDescription": "Short answers on billing, failed jobs, API keys, limits, uploads and how long results are kept.",
  "robots": "index, follow"
});

export default function FaqPage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="lg-main">
        <article className="lg-doc">
          <h1 id="faq">FAQ</h1>
          <h2 id="billing">Billing</h2>
          <details className="lg-q" id="how-do-i-pay">
            <summary>How do I pay?</summary>
            <div className="lg-q__a">
              <p>
                {"Add credit on the "}
                <a href="/credits">Billing</a>
                {" page, by card. Pick a pack or type any amount in the range shown there. Credit is added at face value."}
              </p>
            </div>
          </details>
          <details className="lg-q" id="when-am-i-charged">
            <summary>When am I charged?</summary>
            <div className="lg-q__a">
              <p>
                Only when a request succeeds. While it runs, its price is held on your wallet. If it fails, the hold is released and nothing is charged.
              </p>
            </div>
          </details>
          <details className="lg-q" id="can-it-top-up-by-itself">
            <summary>Can it top up by itself?</summary>
            <div className="lg-q__a">
              <p>
                {"Yes. Turn on auto top-up on the Billing page, choose the level, the amount and a monthly cap. See "}
                <a href="/refunds">Refunds and Credits</a>
                .
              </p>
            </div>
          </details>
          <details className="lg-q" id="can-i-get-a-refund">
            <summary>Can I get a refund?</summary>
            <div className="lg-q__a">
              <p>
                {"Credit is non-refundable except where the law requires a refund or we decide to issue one. See "}
                <a href="/refunds">Refunds and Credits</a>
                .
              </p>
            </div>
          </details>
          <h2 id="failed-jobs">Failed jobs</h2>
          <details className="lg-q" id="what-if-my-request-fails">
            <summary>What if my request fails?</summary>
            <div className="lg-q__a">
              <p>
                You are not charged. That includes timeouts and requests a model's safety rules block. A request that runs longer than 6 hours fails with a timeout.
              </p>
            </div>
          </details>
          <details className="lg-q" id="why-was-my-request-refused">
            <summary>Why was my request refused?</summary>
            <div className="lg-q__a">
              <p>
                The model's provider may refuse some prompts or files. Change the prompt or the file and try again. A refused request is not charged.
              </p>
            </div>
          </details>
          <h2 id="keys">Keys</h2>
          <details className="lg-q" id="how-do-i-get-an-api-key">
            <summary>How do I get an API key?</summary>
            <div className="lg-q__a">
              <p>
                {"Sign in, open "}
                <a href="/api-keys">API keys</a>
                {" and create one. The full key is shown once, so copy it then."}
              </p>
            </div>
          </details>
          <details className="lg-q" id="i-lost-my-key">
            <summary>I lost my key.</summary>
            <div className="lg-q__a">
              <p>We store only a hash, so we cannot show it again. Revoke it and make a new one.</p>
            </div>
          </details>
          <details className="lg-q" id="can-i-cap-what-a-key-spends">
            <summary>Can I cap what a key spends?</summary>
            <div className="lg-q__a">
              <p>Yes. Set a monthly budget when you create the key.</p>
            </div>
          </details>
          <h2 id="limits">Limits</h2>
          <details className="lg-q" id="what-are-the-rate-limits">
            <summary>What are the rate limits?</summary>
            <div className="lg-q__a">
              <p>
                {"Limits apply to requests that start work, per key and per account. Checking a result never counts. The numbers are in the "}
                <a href="https://docs.vidslab.ai/rate-limits" rel="noopener noreferrer" target="_blank">docs</a>
                .
              </p>
            </div>
          </details>
          <h2 id="uploads">Uploads</h2>
          <details className="lg-q" id="what-can-i-upload">
            <summary>What can I upload?</summary>
            <div className="lg-q__a">
              <p>
                Pictures (JPEG, PNG, WEBP, GIF) up to 20 MB, video (MP4, MOV, WEBM) up to 200 MB, and sound (MP3, WAV, M4A, OGG, WEBM) up to 50 MB. We check the real type of the file, not its name.
              </p>
            </div>
          </details>
          <details className="lg-q" id="how-long-are-uploads-kept">
            <summary>How long are uploads kept?</summary>
            <div className="lg-q__a">
              <p>7 days. Then they are deleted.</p>
            </div>
          </details>
          <h2 id="results">Results</h2>
          <details className="lg-q" id="how-long-are-results-kept">
            <summary>How long are results kept?</summary>
            <div className="lg-q__a">
              <p>Deleted 30 days after they are created. Result links work for 6 hours. Fetch the job again for a new link.</p>
            </div>
          </details>
          <details className="lg-q" id="who-owns-the-results">
            <summary>Who owns the results?</summary>
            <div className="lg-q__a">
              <p>
                {"You do, as the "}
                <a href="/terms">Terms</a>
                {" say. You can use them commercially, integrate the API into your own app or platform, and offer or resell generations made through the API to your own customers or members."}
              </p>
            </div>
          </details>
          <h2 id="account">Account</h2>
          <details className="lg-q" id="how-do-i-delete-my-account-or-my-data">
            <summary>How do I delete my account or my data?</summary>
            <div className="lg-q__a">
              <p>
                {"Write to "}
                <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
                {" from your account email."}
              </p>
            </div>
          </details>
          <details className="lg-q" id="where-do-i-get-help">
            <summary>Where do I get help?</summary>
            <div className="lg-q__a">
              <p>
                <a href="/contact">Contact</a>
                {", or the "}
                <a href="/support">support page</a>
                {" when you are signed in."}
              </p>
            </div>
          </details>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
