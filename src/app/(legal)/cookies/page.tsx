import { pageMetadata } from "@/lib/site-metadata";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata = pageMetadata({
  "title": "Cookie Notice · VidsLab",
  "description": "The only cookies and browser storage VidsLab sets, and why.",
  "path": "/cookies",
  "ogTitle": "VidsLab: Cookie Notice",
  "ogDescription": "The only cookies and browser storage VidsLab sets, and why.",
  "robots": "index, follow"
});

export default function CookiesPage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="lg-main">
        <article className="lg-doc">
          <h1 id="cookie-notice">Cookie Notice</h1>
          <p className="lg-updated">Updated: 8 December 2026</p>
          <p>
            We set what the Service needs to work and, outside the places listed below, first-party cookies for attribution and website analytics. We use no advertising cookies and no cross-site tracking.
          </p>
          <h2 id="cookies">Cookies</h2>
          <div className="lg-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">What it does</th>
                  <th scope="col">How long</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code>cs.session_token</code>
                    {" ("}
                    <code>__Secure-cs.session_token</code>
                    {" on the live site)"}
                  </td>
                  <td>Keeps you signed in. It is HttpOnly, so scripts on the page cannot read it, and it is sent only to vidslab.ai</td>
                  <td>Until you sign out or the session expires</td>
                </tr>
                <tr>
                  <td>
                    <code>vl_src</code>
                  </td>
                  <td>
                    Remembers how you first reached us: the site that linked to us (its name, not the page), the first page you opened here, the campaign labels in the link (
                    <code>utm_</code>
                    {" fields) and whether the link came from an ad, without the ad click's id. It holds no identifier and no IP address, is HttpOnly and is sent only to vidslab.ai. It is copied to your account if you sign up, so we know which channels bring people here"}
                  </td>
                  <td>30 days</td>
                </tr>
                <tr>
                  <td>
                    <code>_ga</code>
                    {", "}
                    <code>_ga_*</code>
                  </td>
                  <td>
                    Set by Google Analytics on our signed-out public pages and documentation site to distinguish visitors and measure page views and sessions
                  </td>
                  <td>Up to 2 years</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            {"We do not set "}
            <code>vl_src</code>
            {" or load website analytics when you visit from the European Union, the European Economic Area, the United Kingdom or Switzerland, when we cannot tell which country you visit from, or when your browser sends Global Privacy Control or Do Not Track."}
          </p>
          <h2 id="browser-storage">Browser storage</h2>
          <div className="lg-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Where</th>
                  <th scope="col">What</th>
                  <th scope="col">Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Session storage (this tab only)</td>
                  <td>The API key you use in the playground</td>
                  <td>So a test run works without pasting the key again. It is cleared when you close the tab</td>
                </tr>
                <tr>
                  <td>Local storage</td>
                  <td>Display choices, such as the code language tab you picked in the docs and which filters you set</td>
                  <td>To remember your choices on this device</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h2 id="analytics">Analytics</h2>
          <p>
            {"We measure which pages and features are used with our own product analytics. It does not receive prompts, files or results, and it does not use advertising identifiers. See the "}
            <a href="/privacy">Privacy Policy</a>
            .
          </p>
          <p>
            {"On our public pages, when you are not signed in there, and on our documentation site, we measure visits with Cloudflare Web Analytics (which sets no cookie) and Google Analytics 4. Google explains how it uses data from sites that use its services at "}
            <a href="https://www.google.com/policies/privacy/partners/" rel="noopener noreferrer" target="_blank">
              How Google uses information from sites or apps that use our services
            </a>
            {". Neither tool is loaded where "}
            <code>vl_src</code>
            {" is not set: in the European Union, the European Economic Area, the United Kingdom or Switzerland, when we cannot tell your country, or when your browser sends Global Privacy Control or Do Not Track."}
          </p>
          <h2 id="your-choices">Your choices</h2>
          <p>
            {"You can delete cookies and site data in your browser at any time. Without the sign-in cookie you will be signed out. You can also use the Service without analytics by blocking requests to "}
            <code>/api/analytics/events</code>
            {", "}
            <code>cloudflareinsights.com</code>
            {", "}
            <code>googletagmanager.com</code>
            {" and "}
            <code>google-analytics.com</code>
            .
          </p>
          <h2 id="questions">Questions</h2>
          <p>
            <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
