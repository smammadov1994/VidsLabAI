import { BrandMark } from "./brand-mark";
import { DOCS_URL } from "./site-nav";

const COLS: { h: string; links: [string, string, boolean?][] }[] = [
  {
    h: "Product",
    links: [
      ["Models", "/models"],
      ["Pricing", "/pricing"],
      ["Systems", "/systems"],
      ["Use cases", "/create"],
      ["Compare", "/alternatives"],
    ],
  },
  { h: "Developers", links: [["Docs", DOCS_URL, true], ["Status", "/status"]] },
  {
    h: "Company",
    links: [
      ["About", "/about"],
      ["FAQ", "/faq"],
      ["Contact", "/contact"],
      ["Sign in", "/sign-in?next=%2Fhome"],
    ],
  },
  {
    h: "Legal",
    links: [
      ["Terms", "/terms"],
      ["Privacy", "/privacy"],
      ["Acceptable use", "/acceptable-use"],
      ["Refunds", "/refunds"],
      ["Cookies", "/cookies"],
      ["Security", "/security"],
      ["Sub-processors", "/subprocessors"],
      ["DPA", "/dpa"],
    ],
  },
];

/** The public footer, shared by the front page, the public app pages and the static pages. */
export function SiteFooter({ onHome = false }: { onHome?: boolean }) {
  return (
    <footer className="lp-footer">
      <div className="lp-wrap">
        <div className="lp-footer__top">
          <div className="lp-footer__lead">
            <a className="lp-footer__brand" href="/" aria-label="VidsLab home">
              <BrandMark />
              <span>VidsLab</span>
            </a>
            <p className="lp-footer__line">Every top model. One key.</p>
          </div>
          <nav className="lp-footer__cols" aria-label="Footer">
            {COLS.map((col) => (
              <div className="lp-footer__col" key={col.h}>
                <h2 className="lp-footer__h">{col.h}</h2>
                <ul>
                  {col.links.map(([label, href, external]) => (
                    <li key={label}>
                      {external ? (
                        <a href={href} target="_blank" rel="noopener" data-docs-site="">
                          {label}
                        </a>
                      ) : (
                        <a href={href}>{label}</a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="lp-footer__bottom">
          <p className="lp-footer__copy">© 2026 VidsLab. All rights reserved.</p>
          <a className="lp-footer__top-link" href={onHome ? "#main" : "/#main"}>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
