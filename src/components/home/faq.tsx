import { HOME_FAQ } from "@/data/home-faq";

/**
 * "Questions, answered". Native <details>/<summary> as on the live page (no script; the CSS styles the open
 * state and the summary marker), which is why this is not a Radix Accordion.
 */
export function Faq() {
  return (
    <section className="lp-sec lp-faq" id="faq" aria-labelledby="lp-faq-title">
      <div className="lp-wrap">
        <div className="lp-faq__grid">
          <div className="lp-faq__intro" data-reveal="">
            <p className="lp-k">
              <span>05</span>
              FAQ
            </p>
            <h2 className="lp-intro__h" id="lp-faq-title">
              Questions, answered
            </h2>
            <p className="lp-intro__p">
              {"Anything else, write to "}
              <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>.
            </p>
          </div>
          <div className="lp-faq__list" data-reveal="">
            {HOME_FAQ.map((item) => (
              <details key={item.q} className="lp-faq__item" open={item.open}>
                <summary>{item.q}</summary>
                <div className="lp-faq__a">
                  <p>{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
