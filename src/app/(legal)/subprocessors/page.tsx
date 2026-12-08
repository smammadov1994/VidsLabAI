import { pageMetadata } from "@/lib/site-metadata";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata = pageMetadata({
  "title": "Sub-processors · VidsLab",
  "description": "The companies that process data on VidsLab's behalf.",
  "path": "/subprocessors",
  "ogTitle": "VidsLab: Sub-processors",
  "ogDescription": "The companies that process data on VidsLab's behalf.",
  "robots": "index, follow"
});

export default function SubprocessorsPage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="lg-main">
        <article className="lg-doc">
          <h1 id="sub-processors">Sub-processors</h1>
          <p className="lg-updated">Updated: 8 December 2026</p>
          <p>These companies process data on our behalf. We list the kind of service and what they receive.</p>
          <div className="lg-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">Provider</th>
                  <th scope="col">What they receive</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Payments</td>
                  <td>Whop</td>
                  <td>Payment details you enter in the payment form, your email, and the amount. Card numbers go to Whop, not to us</td>
                </tr>
                <tr>
                  <td>Email delivery</td>
                  <td>Resend</td>
                  <td>Your email address and the text of emails we send you</td>
                </tr>
                <tr>
                  <td>Object storage for uploads and results</td>
                  <td>OVHcloud</td>
                  <td>Files you upload and the results we make, encrypted at rest</td>
                </tr>
                <tr>
                  <td>Server hosting</td>
                  <td>OVHcloud</td>
                  <td>The Service and its database</td>
                </tr>
                <tr>
                  <td>Error monitoring</td>
                  <td>Sentry</td>
                  <td>Error reports with request bodies, cookies and content removed</td>
                </tr>
                <tr>
                  <td>Website analytics</td>
                  <td>Cloudflare</td>
                  <td>
                    {"On the public pages, when you are not signed in there, and on the documentation site: the page, the site that linked to it, page timing, your browser, and your IP address to work out the country. No cookie and no account details. Not for visitors in the places the "}
                    <a href="/cookies">Cookie Notice</a>
                    {" lists"}
                  </td>
                </tr>
                <tr>
                  <td>Website analytics</td>
                  <td>Google (Google Analytics)</td>
                  <td>
                    On the public pages, when you are not signed in there, and on the documentation site: pages visited, referring site, device and browser details, first-party analytics cookies (
                    <code>_ga</code>
                    {"), and country derived from IP address. No account details, prompts or files. Not for visitors in the places the "}
                    <a href="/cookies">Cookie Notice</a>
                    {" lists"}
                  </td>
                </tr>
                <tr>
                  <td>Product analytics</td>
                  <td>PostHog</td>
                  <td>Usage events without prompts, files or IP address</td>
                </tr>
                <tr>
                  <td>AI model providers</td>
                  <td>The companies that run the models</td>
                  <td>The prompt, settings and files of a request, only for that request</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h2 id="ai-model-providers">AI model providers</h2>
          <p>
            {"We route each request to the provider that can run it at the best price, so the set of providers changes as models and prices change. We do not list them by name. They receive only what a request needs, never your name or email, and each handles a request under its own terms. For a data protection review, write to "}
            <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
            .
          </p>
          <h2 id="changes">Changes</h2>
          <p>
            {"We update this page before a new sub-processor starts. To get a notice by email, write to "}
            <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
            .
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
