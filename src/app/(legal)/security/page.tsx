import { pageMetadata } from "@/lib/site-metadata";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata = pageMetadata({
  "title": "Security · VidsLab",
  "description": "How VidsLab protects keys, files and accounts, and how to report a vulnerability.",
  "path": "/security",
  "ogTitle": "VidsLab: Security",
  "ogDescription": "How VidsLab protects keys, files and accounts, and how to report a vulnerability.",
  "robots": "index, follow"
});

export default function SecurityPage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="lg-main">
        <article className="lg-doc">
          <h1 id="security">Security</h1>
          <p className="lg-updated">Updated: 8 December 2026</p>
          <h2 id="what-we-do">What we do</h2>
          <ul>
            <li>
              <strong>Keys.</strong>
              {" An API key is shown once when you create it. We store only a hash, so a lost key cannot be shown again and a database leak does not reveal your keys. You can set scopes and a monthly budget on each key and revoke it at any time."}
            </li>
            <li>
              <strong>In transit.</strong>
              {" All traffic to the site and the API uses HTTPS."}
            </li>
            <li>
              <strong>Files.</strong>
              {" Uploads and results are kept in private storage with server-side encryption. Links to them are signed and expire. Uploads are checked against the file's real type, and size limits are enforced."}
            </li>
            <li>
              <strong>Your content stays yours.</strong>
              {" We do not train models on your prompts, files or results."}
            </li>
            <li>
              <strong>Isolation.</strong>
              {" Each account can read only its own requests, files, keys and logs."}
            </li>
            <li>
              <strong>Limits and monitoring.</strong>
              {" Requests are rate limited. We watch for abuse and for unusual spend on a key, and we keep error reports free of prompts, file contents and keys."}
            </li>
            <li>
              <strong>Access.</strong>
              {" Staff access to production is limited to people who need it."}
            </li>
            <li>
              <strong>Providers.</strong>
              {" We pass a model provider only what a request needs, and not your name or email. See "}
              <a href="/subprocessors">Sub-processors</a>
              .
            </li>
          </ul>
          <h2 id="keep-your-account-safe">Keep your account safe</h2>
          <ul>
            <li>Keep API keys in environment variables or a secrets manager. Never put them in browser code or a public repository.</li>
            <li>Use a separate key per project, and revoke the ones you no longer use.</li>
            <li>Set a monthly budget on every key.</li>
            <li>If a key leaks, revoke it on the API keys page and make a new one.</li>
          </ul>
          <h2 id="report-a-vulnerability">Report a vulnerability</h2>
          <p>
            {"Email "}
            <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
            {" with what you found, the steps to reproduce it, and how to reach you. Our contact details are also in "}
            <a href="/.well-known/security.txt">security.txt</a>
            .
          </p>
          <ul>
            <li>We reply as fast as we can and keep you updated until it is fixed.</li>
            <li>Please give us reasonable time to fix a problem before you share it.</li>
            <li>
              Test only against your own account. Do not read other people's data, run denial of service tests, or use social engineering.
            </li>
            <li>We will not take legal action against research that follows these rules and is done in good faith.</li>
          </ul>
          <h2 id="questions-from-a-security-team">Questions from a security team</h2>
          <p>
            {"Our "}
            <a href="/dpa">Data Processing Addendum</a>
            {" and "}
            <a href="/subprocessors">Sub-processors</a>
            {" pages are public. For anything else, write to "}
            <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
            .
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
