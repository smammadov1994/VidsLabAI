import { pageMetadata } from "@/lib/site-metadata";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata = pageMetadata({
  "title": "Refunds and Credits · VidsLab",
  "description": "How prepaid credit, failed jobs, refunds, auto top-up and chargebacks work at VidsLab.",
  "path": "/refunds",
  "ogTitle": "VidsLab: Refunds and Credits",
  "ogDescription": "How prepaid credit, failed jobs, refunds, auto top-up and chargebacks work at VidsLab.",
  "robots": "index, follow"
});

export default function RefundsPage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="lg-main">
        <article className="lg-doc">
          <h1 id="refunds-and-credits">Refunds and Credits</h1>
          <p className="lg-updated">Updated: 8 December 2026</p>
          <h2 id="how-credit-works">How credit works</h2>
          <ul>
            <li>
              {"The API is prepaid. Add credit to your wallet on the "}
              <a href="/credits">Billing</a>
              {" page, by card."}
            </li>
            <li>
              Credit is added at face value: $50 paid is $50 to spend. The dashboard also shows it in credits, where 1 credit is $0.01.
            </li>
            <li>When you start a request, its price is held on your wallet. Held money cannot be spent twice.</li>
            <li>
              When the request ends, the hold is released. If it succeeded, the price is charged once. If it failed, nothing is charged.
            </li>
            <li>Monthly credit that comes with a plan is spent first and resets each month; it does not roll over.</li>
            <li>Credit has no cash value outside the Service and cannot be transferred.</li>
          </ul>
          <h2 id="failed-and-blocked-requests">Failed and blocked requests</h2>
          <p>
            A request that fails, times out, or is blocked by a model's safety rules is not charged. There is nothing to refund because the money was never taken. If you ever see a charge for a request that did not succeed, write to us with the task id and we will put the amount back on your wallet.
          </p>
          <h2 id="refunds-for-unused-credit">Refunds for unused credit</h2>
          <ul>
            <li>
              Credit is non-refundable and cannot be exchanged for cash, except where the law requires a refund or where we decide to issue one. When we do, the refund goes to the original payment method, less any non-refundable payment fees.
            </li>
            <li>Credit already used on successful requests is not refunded, because the work was done.</li>
            <li>If we close your account without cause, we refund the unused credit you added.</li>
            <li>Where the law gives you a refund right, we follow it.</li>
          </ul>
          <p>
            {"If you think you were charged in error, write to "}
            <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
            {" from your account email with the amount and date of the top-up. Refunds go back to the original payment method and usually show within 5 to 10 business days, depending on your bank."}
          </p>
          <h2 id="auto-top-up">Auto top-up</h2>
          <p>Auto top-up adds credit by card when your balance drops below the level you set, up to the monthly cap you set.</p>
          <ul>
            <li>Turn it on or off, and change the level, the amount and the monthly cap, on the Billing page.</li>
            <li>A top-up is tried when a charge leaves you below your level, and at most once every 10 minutes.</li>
            <li>
              If a charge is declined, we email you. After 3 declines in a row, auto top-up turns itself off until you turn it on again.
            </li>
            <li>Credit added by auto top-up follows the same refund rules as any other top-up.</li>
          </ul>
          <h2 id="chargebacks-and-disputes">Chargebacks and disputes</h2>
          <p>
            If something looks wrong, write to us first. We reply fast and can often fix it the same day. If you file a chargeback or dispute with your bank, we may pause your wallet and API keys while it is reviewed, and requests will be refused until it is settled. A dispute that turns out to be invalid can lead to the account being closed.
          </p>
          <h2 id="taxes">Taxes</h2>
          <p>Where tax applies, it is shown at checkout. Refunds include the tax paid on the refunded amount.</p>
          <h2 id="contact">Contact</h2>
          <p>
            <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
            {" for billing. See also "}
            <a href="/contact">Contact</a>
            .
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
