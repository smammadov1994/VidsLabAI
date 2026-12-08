import { pageMetadata } from "@/lib/site-metadata";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata = pageMetadata({
  "title": "Contact · VidsLab",
  "description": "How to reach VidsLab for support, billing, privacy and security.",
  "path": "/contact",
  "ogTitle": "VidsLab: Contact",
  "ogDescription": "How to reach VidsLab for support, billing, privacy and security.",
  "robots": "index, follow"
});

export default function ContactPage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="lg-main">
        <section className="lg-contact" aria-labelledby="lg-contact-h">
          <p className="lg-contact__k">Contact</p>
          <h1 className="lg-contact__h" id="lg-contact-h">Talk to the VidsLab team</h1>
          <p className="lg-contact__sub">
            We read every email. Include your account email and, for a problem with a request, the task id from your Task logs.
          </p>
          <div className="lg-contact__acts">
            <a className="lp-btn lp-btn--primary" href="mailto:support@vidslab.ai">Email support@vidslab.ai</a>
            <a className="lp-btn lp-btn--ghost" href="/support">Support page</a>
          </div>
          <div className="lg-contact__grid">
            <a className="lg-contact__card" href="mailto:support@vidslab.ai">
              <span className="lg-contact__ic">
                <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <rect x="1.75" y="3.5" width="12.5" height="9" rx="1.5" />
                  <path d="M1.75 6.5h12.5M4.5 10h2" />
                </svg>
              </span>
              <span className="lg-contact__t">Accounts and billing</span>
              <span className="lg-contact__line">Your account, payments, refunds and anything else.</span>
              <span className="lg-contact__mail">support@vidslab.ai</span>
            </a>
            <a className="lg-contact__card" href="mailto:support@vidslab.ai">
              <span className="lg-contact__ic">
                <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M2.5 4.5h11v7h-6l-3 2.5v-2.5h-2z" />
                </svg>
              </span>
              <span className="lg-contact__t">General</span>
              <span className="lg-contact__line">Partnerships, press and general questions.</span>
              <span className="lg-contact__mail">support@vidslab.ai</span>
            </a>
            <a className="lg-contact__card" href="mailto:support@vidslab.ai">
              <span className="lg-contact__ic">
                <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <rect x="3" y="7" width="10" height="6.5" rx="1.5" />
                  <path d="M5.5 7V5.25a2.5 2.5 0 0 1 5 0V7" />
                </svg>
              </span>
              <span className="lg-contact__t">Privacy</span>
              <span className="lg-contact__line">Data requests: a copy of your data, a correction or a deletion.</span>
              <span className="lg-contact__mail">support@vidslab.ai</span>
            </a>
            <a className="lg-contact__card" href="mailto:support@vidslab.ai">
              <span className="lg-contact__ic">
                <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M8 1.75l5.25 2v4c0 3.4-2.3 5.6-5.25 6.5C5.05 13.35 2.75 11.15 2.75 7.75v-4z" />
                  <path d="M5.6 8.1l1.7 1.7 3.2-3.4" />
                </svg>
              </span>
              <span className="lg-contact__t">Security</span>
              <span className="lg-contact__line">Report a vulnerability or a suspected misuse of an account.</span>
              <span className="lg-contact__mail">support@vidslab.ai</span>
            </a>
          </div>
          <p className="lg-contact__note">
            {"Signed in, you can also send a note from the "}
            <a href="/support">support page</a>
            . It reaches the same team, and the reply shows on that page.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
