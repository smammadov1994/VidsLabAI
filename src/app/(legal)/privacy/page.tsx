import { pageMetadata } from "@/lib/site-metadata";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata = pageMetadata({
  "title": "Privacy Policy · VidsLab",
  "description": "What VidsLab stores about you and your requests, why, for how long, and your rights.",
  "path": "/privacy",
  "ogTitle": "VidsLab: Privacy Policy",
  "ogDescription": "What VidsLab stores about you and your requests, why, for how long, and your rights.",
  "robots": "index, follow"
});

export default function PrivacyPage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="lg-main">
        <article className="lg-doc">
          <h1 id="privacy-policy">Privacy Policy</h1>
          <p className="lg-updated">Updated: 8 December 2026</p>
          <p>
            {"This policy explains what VidsLab (\"we\", \"us\") collects when you use the VidsLab website, dashboard and API (the \"Service\"), why, who sees it, how long we keep it, and what you can do about it. Privacy questions go to "}
            <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
            .
          </p>
          <h2 id="what-we-collect">What we collect</h2>
          <div className="lg-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">What</th>
                  <th scope="col">Details</th>
                  <th scope="col">Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Account</td>
                  <td>Name, email address, sign-in method, and the profile details a sign-in provider such as Google or Whop sends us</td>
                  <td>To run your account and sign you in</td>
                </tr>
                <tr>
                  <td>Contact channels</td>
                  <td>Any extra contact details you add, such as a chat handle</td>
                  <td>To reach you about your account when you ask us to</td>
                </tr>
                <tr>
                  <td>API keys</td>
                  <td>A hash of each key, its name, scopes, limits and last use. The full key is shown once and is never stored</td>
                  <td>To authenticate your requests</td>
                </tr>
                <tr>
                  <td>Requests</td>
                  <td>The model, settings, prompts and the links or files you send, and the results</td>
                  <td>To run your request and show it in your task logs</td>
                </tr>
                <tr>
                  <td>Uploads</td>
                  <td>Images, video and audio you upload for use in a request</td>
                  <td>To pass them to the model that runs your request</td>
                </tr>
                <tr>
                  <td>Logs</td>
                  <td>Task ids, status, price, time, error codes, IP address and browser details</td>
                  <td>To bill you, fix problems, prevent abuse and keep the Service secure</td>
                </tr>
                <tr>
                  <td>Payments</td>
                  <td>Amount, date, payment status, and a customer reference from our payment provider. We do not store card numbers</td>
                  <td>To take payments, issue refunds and keep tax records</td>
                </tr>
                <tr>
                  <td>Support</td>
                  <td>What you write to us and our replies</td>
                  <td>To help you</td>
                </tr>
                <tr>
                  <td>Usage analytics</td>
                  <td>Which pages and features are used, without prompts or file contents</td>
                  <td>To understand and improve the Service</td>
                </tr>
                <tr>
                  <td>Where you came from</td>
                  <td>
                    {"When you sign up: the country, worked out from your IP address on our own servers; and, if the "}
                    <code>vl_src</code>
                    {" cookie was set (see the "}
                    <a href="/cookies">Cookie Notice</a>
                    ), the site that linked to us, the first page you opened, the link's campaign labels and whether it came from an ad. If you tell us, which channel or video you heard about us from
                  </td>
                  <td>To know which channels bring people to the Service</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h2 id="what-we-do-not-do">What we do not do</h2>
          <ul>
            <li>We do not sell your personal data and we do not share it for advertising.</li>
            <li>We do not train models on your prompts, files or results.</li>
            <li>
              {"We do not use advertising or cross-site tracking cookies. See the "}
              <a href="/cookies">Cookie Notice</a>
              .
            </li>
          </ul>
          <h2 id="google-sign-in">Google sign-in</h2>
          <p>
            {"If you sign in with Google, we receive only your name, email address and profile picture. We use them to create and sign you in to your account and for nothing else. VidsLab's use and transfer of information received from Google APIs adheres to the "}
            <a href="https://developers.google.com/terms/api-services-user-data-policy" rel="noopener noreferrer" target="_blank">
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements. You can remove VidsLab's access in your Google account settings.
          </p>
          <h2 id="how-we-use-it-and-our-legal-bases">How we use it and our legal bases</h2>
          <ul>
            <li>To provide the Service you asked for, including running requests and billing them (contract).</li>
            <li>To keep the Service safe, prevent fraud and abuse, and fix errors (our legitimate interest).</li>
            <li>To measure and improve the Service (our legitimate interest).</li>
            <li>
              To send you account, billing and security messages (contract and legitimate interest). You can opt out of anything that is not required.
            </li>
            <li>To meet tax, accounting and other legal duties (legal obligation).</li>
            <li>Where we ask for your consent, you can withdraw it at any time.</li>
          </ul>
          <h2 id="who-receives-it">Who receives it</h2>
          <ul>
            <li>
              <strong>AI model providers.</strong>
              {" To run a request we send its inputs (prompt, settings and any files or links) to the company that runs the model. We send what is needed for the request, not your name or email. Each provider handles that data under its own terms."}
            </li>
            <li>
              <strong>Service providers</strong>
              {" that process data for us: payments, email delivery, hosting and storage, error monitoring and analytics. They are listed on the "}
              <a href="/subprocessors">Sub-processors</a>
              {" page."}
            </li>
            <li>
              <strong>Authorities and advisers</strong>
              {" where the law requires, to protect our rights or users, or in a sale or merger of the business."}
            </li>
          </ul>
          <h2 id="how-long-we-keep-it">How long we keep it</h2>
          <div className="lg-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">What</th>
                  <th scope="col">How long</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Account details</td>
                  <td>While your account is open, then deleted within 30 days of a deletion request, except what we must keep by law</td>
                </tr>
                <tr>
                  <td>Prompts and request settings</td>
                  <td>Kept with the task record while your account is open</td>
                </tr>
                <tr>
                  <td>Uploaded files</td>
                  <td>7 days, then deleted. The link to an upload expires before the file does</td>
                </tr>
                <tr>
                  <td>Results</td>
                  <td>
                    Deleted 30 days after they are created. Result links you receive are signed and work for 6 hours; fetch the job again for a fresh link
                  </td>
                </tr>
                <tr>
                  <td>Task and access logs</td>
                  <td>Kept while your account is open</td>
                </tr>
                <tr>
                  <td>Billing and tax records</td>
                  <td>As long as tax and accounting law requires</td>
                </tr>
                <tr>
                  <td>Support messages</td>
                  <td>While needed to help you, then deleted or anonymised</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h2 id="security">Security</h2>
          <p>
            {"We protect data with encryption in transit, private encrypted storage for files, hashed API keys, signed and expiring links, access limits for staff and rate limits. See "}
            <a href="/security">Security</a>
            . No system is perfectly secure, so we cannot promise absolute security.
          </p>
          <h2 id="international-transfers">International transfers</h2>
          <p>
            We and our providers may process data in the United States and other countries. Where the law requires it, we use safeguards such as standard contractual clauses.
          </p>
          <h2 id="your-rights">Your rights</h2>
          <p>
            Depending on where you live (including under the GDPR, UK GDPR and the California Consumer Privacy Act), you may have the right to:
          </p>
          <ul>
            <li>access the personal data we hold about you and get a copy;</li>
            <li>correct it, or delete it;</li>
            <li>object to or restrict some uses, and withdraw consent;</li>
            <li>move your data to another service;</li>
            <li>not be treated worse for using these rights.</li>
          </ul>
          <p>
            {"To use a right, write to "}
            <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
            {" from the email on your account. We answer within one month, or sooner where the law says so. You can ask us to delete your account at any time. If you are in the EU or UK, you may also complain to your data protection authority. If you are in California, we do not sell or share your personal information as those terms are defined by California law."}
          </p>
          <h2 id="children">Children</h2>
          <p>
            The Service is not for anyone under 18, and we do not knowingly collect data from children. If you think a child has given us data, tell us and we will delete it.
          </p>
          <h2 id="changes">Changes</h2>
          <p>
            We may update this policy. We will change the date above and, for significant changes, tell you in the Service or by email.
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
