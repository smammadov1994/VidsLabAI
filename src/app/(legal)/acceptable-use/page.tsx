import { pageMetadata } from "@/lib/site-metadata";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata = pageMetadata({
  "title": "Acceptable Use Policy · VidsLab",
  "description": "What you may and may not make or send through the VidsLab API.",
  "path": "/acceptable-use",
  "ogTitle": "VidsLab: Acceptable Use Policy",
  "ogDescription": "What you may and may not make or send through the VidsLab API.",
  "robots": "index, follow"
});

export default function AcceptableUsePage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="lg-main">
        <article className="lg-doc">
          <h1 id="acceptable-use-policy">Acceptable Use Policy</h1>
          <p className="lg-updated">Updated: 8 December 2026</p>
          <p>
            {"This policy applies to everything you send to, make with or do through VidsLab. It is part of the "}
            <a href="/terms">Terms of Service</a>
            .
          </p>
          <h2 id="do-not-make-or-send">Do not make or send</h2>
          <ul>
            <li>Sexual content involving minors, in any form. We block it, close the account and report it to the authorities.</li>
            <li>Sexual or intimate images or video of a real person without their consent, including AI-made fakes.</li>
            <li>
              A real person's face, voice or likeness without their permission, especially to deceive people, impersonate them, or fake an endorsement.
            </li>
            <li>Content that is illegal where you live or where it is shown, or that helps others commit a crime.</li>
            <li>Content that threatens, harasses or promotes violence or hatred against people or groups.</li>
            <li>
              Content made to deceive, such as scams, fraud, phishing, fake reviews, fake news presented as real, or election or health disinformation.
            </li>
            <li>Content that infringes someone's copyright, trademark, privacy or other rights.</li>
            <li>Malware or content meant to harm a device or service.</li>
          </ul>
          <h2 id="do-not-misuse-the-service">Do not misuse the Service</h2>
          <ul>
            <li>Do not share, sell or publish raw API keys or account credentials, or use someone else's account or keys.</li>
            <li>
              Do not get around rate limits, spend limits, content blocks or billing, including with extra accounts, stolen cards or abused payment disputes.
            </li>
            <li>
              {"Do not probe, scan or attack the Service, other customers or our providers, and do not look for ways to read other people's data. To report a weakness, use our "}
              <a href="/security">security contact</a>
              .
            </li>
            <li>Do not scrape the website or dashboard, or reverse engineer the Service.</li>
            <li>Do not use the Service to send unlawful spam.</li>
            <li>Do not send personal data you have no right to send.</li>
          </ul>
          <h2 id="building-products-and-offering-generations-to-your-users">Building products and offering generations to your users</h2>
          <p>
            You may integrate the VidsLab API into your own commercial products, apps or platforms, offer or resell generations created through the API to your own customers, members or end users, and pass commercial-use rights in the generated outputs through to them, without a separate written reseller agreement, provided that:
          </p>
          <ul>
            <li>
              you call the API from your own backend using your own API keys, rather than sharing, exposing or reselling raw VidsLab API keys or account credentials to third parties; and
            </li>
            <li>
              {"you remain responsible for all usage billed to your account and for your end users' compliance with this policy and the "}
              <a href="/terms">Terms of Service</a>
              .
            </li>
          </ul>
          <h2 id="model-providers-rules">Model providers' rules</h2>
          <p>
            Each model has its own safety rules. A provider may refuse a request or block a result. A blocked request is not charged. Repeated attempts to get around a block can lead to a suspension.
          </p>
          <h2 id="what-we-do-about-a-breach">What we do about a breach</h2>
          <p>
            We may reject a request, remove content, pause API keys, suspend or close an account, hold or cancel unused credit where the law allows, and report illegal content to the authorities. We try to warn you first when we can, but we may act at once when safety, the law or the Service is at risk.
          </p>
          <h2 id="report-abuse">Report abuse</h2>
          <p>
            {"Write to "}
            <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>
            {" with the link or task id. For a security weakness, see "}
            <a href="/security">Security</a>
            .
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
