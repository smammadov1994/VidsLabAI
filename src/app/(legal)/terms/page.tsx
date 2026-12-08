import { pageMetadata } from "@/lib/site-metadata";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata = pageMetadata({
  "title": "Terms of Service · VidsLab",
  "description": "The terms for using the VidsLab API: accounts, prepaid credit, outputs, acceptable use and liability.",
  "path": "/terms",
  "ogTitle": "VidsLab: Terms of Service",
  "ogDescription": "The terms for using the VidsLab API: accounts, prepaid credit, outputs, acceptable use and liability.",
  "robots": "index, follow"
});

export default function TermsPage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="lg-main">
        <article className="lg-doc">
          <h1 id="terms-of-service">Terms of Service</h1>
          <p className="lg-updated">Updated: 8 December 2026</p>
          <p>
            These Terms are an agreement between you and VidsLab ("we", "us"). They cover the VidsLab website, dashboard, API, documentation and related tools (the "Service"). By creating an account, creating an API key or using the Service, you agree to them. If you do not agree, do not use the Service.
          </p>
          <h2 id="the-service">The Service</h2>
          <p>
            {"VidsLab gives you one API and one account for many third-party image, video and audio models. You send a request, we run it on a model provider and return the result. Prices, models, limits and features are shown in the Service and in the "}
            <a href="https://docs.vidslab.ai" rel="noopener noreferrer" target="_blank">docs</a>
            , and they change over time.
          </p>
          <h2 id="your-account">Your account</h2>
          <ul>
            <li>
              You must be at least 18, or the age of majority where you live, and able to form a binding contract. If you use the Service for a company, you confirm you may bind it.
            </li>
            <li>Give us accurate details and keep them current.</li>
            <li>
              You are responsible for everything done with your account and your API keys. Keep keys secret, store them in environment variables and never put them in public code. Revoke a key on the API keys page if it may have leaked.
            </li>
            <li>
              {"Tell us at once at "}
              <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
              {" if you think someone else has used your account."}
            </li>
            <li>One person or company per account. Do not create extra accounts to get around limits, bans or pricing.</li>
          </ul>
          <h2 id="prepaid-credit-and-charges">Prepaid credit and charges</h2>
          <ul>
            <li>The API is prepaid. You add credit to your wallet, and each request holds its price while it runs.</li>
            <li>
              {"You are charged only when a request succeeds. A request that fails, times out or is blocked by a model's safety rules is not charged, and its hold is released. Details are in "}
              <a href="/refunds">Refunds and Credits</a>
              .
            </li>
            <li>
              The price of a request is fixed when you create it and is the price shown for that model and setting. You can ask for a quote before you run it.
            </li>
            <li>Credit is added at face value. Monthly credit that comes with a plan resets each month and does not roll over.</li>
            <li>
              <strong>Credit lasts 12 months.</strong>
              {" Credit in your wallet (other than monthly plan credit) is valid for 12 months from the date it was added. That date one year later is its expiry date."}
            </li>
            <li>
              <strong>Renewing credit.</strong>
              {" To keep credit past its expiry date, email us at "}
              <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
              {" at least 24 hours before that date and ask for it to be renewed. The unused amount is then renewed for another 12 months, counted from the expiry date. You can renew this way each year."}
            </li>
            <li>
              <strong>Expiry.</strong>
              {" If we have not received your renewal request at least 24 hours before the expiry date, the unused amount expires on that date and is removed from your wallet. Expired credit is not refunded and cannot be restored."}
            </li>
            <li>
              Credit added before 22 November 2026 is treated as added on 22 November 2026, so its first expiry date is 22 November 2027.
            </li>
            <li>Prices are in US dollars. Taxes, where they apply, are added at checkout or are your responsibility.</li>
            <li>
              We may raise, lower or otherwise change prices, and change models and plans, at any time and without prior notice, except where the law requires notice. A new price applies to requests you start after the change, including those paid with credit you already added. A change does not affect a request that has already started.
            </li>
          </ul>
          <h2 id="auto-top-up">Auto top-up</h2>
          <p>
            If you turn on auto top-up, we charge your saved payment method to add credit when your balance drops below the level you set, up to the amounts and limits you set. You can change or turn it off at any time on the Billing page. If a charge is declined several times, we turn auto top-up off and tell you.
          </p>
          <h2 id="refunds-chargebacks-and-disputes">Refunds, chargebacks and disputes</h2>
          <p>
            {"Refunds follow the "}
            <a href="/refunds">Refunds and Credits</a>
            {" page. If you have a problem with a charge, write to us first at "}
            <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
            . If you start a chargeback or payment dispute, we may pause your wallet and API keys while it is reviewed, and we may close the account if the dispute is not valid.
          </p>
          <h2 id="rate-limits-and-fair-use">Rate limits and fair use</h2>
          <p>
            {"Requests that start work are limited per key and per account, as shown in the "}
            <a href="https://docs.vidslab.ai/rate-limits" rel="noopener noreferrer" target="_blank">docs</a>
            . Do not try to avoid a limit, flood the Service or use it in a way that harms other customers. We may slow or block traffic that threatens the Service.
          </p>
          <h2 id="your-content-inputs-and-results">Your content, inputs and results</h2>
          <p>{"\"Your content\" means the prompts, settings, files and links you send, and the results the Service makes for you."}</p>
          <ul>
            <li>
              <strong>Ownership.</strong>
              {" You keep the rights you have in your inputs. As between you and VidsLab, you own the results, and we assign to you any rights we have in them. Results made by AI may be similar to results made for others, and may not be protectable by copyright in some places."}
            </li>
            <li>
              <strong>Commercial use and reselling generations.</strong>
              {" You may use the results for any lawful commercial purpose, integrate the VidsLab API into your own commercial products, apps or platforms, offer or resell generations created through the API to your own customers, members or end users, and pass your commercial-use rights in those results through to them, without needing a separate written reseller agreement. You must call the API from your own backend using your own API keys (never share, expose or resell raw VidsLab API keys or account credentials to third parties), and you remain responsible for all usage billed to your account and for your end users' compliance with these Terms and the "}
              <a href="/acceptable-use">Acceptable Use Policy</a>
              .
            </li>
            <li>
              <strong>Licence to us.</strong>
              {" You give us a worldwide, non-exclusive licence to host, copy, process and transmit your content, only as needed to run the Service, keep it secure, prevent abuse and meet legal duties."}
            </li>
            <li>
              <strong>Model providers.</strong>
              {" To run a request we send your inputs to the model provider that runs it. Providers have their own safety rules and may refuse a request."}
            </li>
            <li>
              <strong>No training.</strong>
              {" We do not train models on your content."}
            </li>
            <li>
              <strong>Your responsibility.</strong>
              {" You confirm you have the rights and permissions for your content, including for any real person's face, voice or likeness, and that your use of the results is lawful. You are responsible for checking results before you publish them."}
            </li>
            <li>
              <strong>Voice references.</strong>
              {" When you send a voice recording for a result to speak in (a voice reference), running the request is your confirmation that the voice is yours or that you have the right to use it."}
            </li>
            <li>
              <strong>Retention.</strong>
              {" How long we keep content is in the "}
              <a href="/privacy">Privacy Policy</a>
              .
            </li>
          </ul>
          <h2 id="acceptable-use">Acceptable use</h2>
          <p>
            {"You must follow the "}
            <a href="/acceptable-use">Acceptable Use Policy</a>
            . We may block a request, remove content, or limit or suspend an account that breaks it.
          </p>
          <h2 id="availability-changes-and-support">Availability, changes and support</h2>
          <p>
            {"We work to keep the Service running but do not promise it will always be available or error free. Models and providers can fail or change; we may move a request between providers to keep it working. Current status is on the "}
            <a href="/status">status page</a>
            {". We may change or remove features, with notice where we reasonably can. Support is by email, see "}
            <a href="/contact">Contact</a>
            . There is no uptime guarantee unless we agree one with you in writing.
          </p>
          <h2 id="suspension-and-ending">Suspension and ending</h2>
          <p>
            You can stop using the Service and close your account at any time. We may suspend or end your access if you break these Terms or the Acceptable Use Policy, if a payment is disputed or fails, if the law requires it, or if we stop offering the Service. If we end your account without cause, we refund the unused credit you added. Sections that by nature should continue (ownership, payment, disclaimers, liability) continue after the account ends.
          </p>
          <h2 id="affiliate-program">Affiliate program</h2>
          <p>
            Every account has a referral link under Affiliate in the dashboard. You earn 5% of what each account that signs up through it pays for credit, excluding fees and tax, for 12 months from its sign-up. Earnings are paid in money to the Whop account you link, once each payment settles with Whop; totals under one dollar carry over to a later payout. The first referral link a visitor opens is the one that counts, for 30 days. Your own accounts, cards, devices and networks do not count. Refunds and chargebacks reverse earnings; amounts already paid are taken from later payouts. Credit spent on text models or Wan 4 Preview does not count. We may withhold earnings for fraud.
          </p>
          <h2 id="our-rights">Our rights</h2>
          <p>
            VidsLab and its licensors own the Service, its software, design and brand. These Terms give you only the right to use the Service as described here. If you send feedback, we may use it without owing you anything.
          </p>
          <h2 id="disclaimers">Disclaimers</h2>
          <p>
            The Service is provided "as is" and "as available". To the fullest extent the law allows, we give no warranties, express or implied, including for merchantability, fitness for a purpose, accuracy, originality or non-infringement of results. AI results can be wrong, offensive or unexpected.
          </p>
          <h2 id="limit-of-liability">Limit of liability</h2>
          <p>
            To the fullest extent the law allows, VidsLab and its owners, staff and suppliers are not liable for indirect, incidental, special, consequential or punitive damages, or for lost profit, revenue, data or goodwill. Our total liability for any claim about the Service is limited to the amount you paid us in the twelve months before the claim. Some places do not allow these limits, so they may not apply to you.
          </p>
          <h2 id="indemnity">Indemnity</h2>
          <p>
            You will defend and hold VidsLab harmless from claims, losses and costs (including reasonable legal fees) that come from your content, your use of the Service or your breach of these Terms.
          </p>
          <h2 id="changes-to-these-terms">Changes to these Terms</h2>
          <p>
            We may update these Terms. We will change the date above and, for significant changes, tell you in the Service or by email. If you keep using the Service after a change, you accept the new Terms.
          </p>
          <h2 id="general">General</h2>
          <p>
            {"These Terms, with the "}
            <a href="/privacy">Privacy Policy</a>
            {", the "}
            <a href="/acceptable-use">Acceptable Use Policy</a>
            {" and the "}
            <a href="/refunds">Refunds and Credits</a>
            {" page, are the whole agreement between you and VidsLab about the Service. If a part cannot be enforced, the rest stays. If we do not enforce a right, we do not give it up. You may not transfer these Terms without our consent; we may transfer them with a sale or merger."}
          </p>
          <h2 id="contact">Contact</h2>
          <p>
            {"Email "}
            <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
            .
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
