import { usd, modelHref, variantsOf, type CatalogModel, type compareRows } from "@/lib/pricing";
import { IconTick, MakerMark } from "./icons";
import { Kicker } from "./kicker";

/** How you pay: per generation, prepaid, every model. */
export function PricingPay({ count }: { count: number }) {
  return (
    <section className="vlpr-pay" aria-label="How you pay">
      <div className="vlpr-pay__i">
        <p className="vlpr-pay__n">Per use</p>
        <p className="vlpr-pay__k">Pay per generation</p>
        <p className="vlpr-pay__t">One price per image, per second of video or per run. That is the whole price list.</p>
      </div>
      <div className="vlpr-pay__i">
        <p className="vlpr-pay__n">Prepaid</p>
        <p className="vlpr-pay__k">One balance, from $10</p>
        <p className="vlpr-pay__t">Top up once and spend it on any model. Every call returns its exact cost.</p>
        <p className="vlpr-pay__t vlpr-tax" data-tax-note="">
          Prices exclude VAT and sales tax where applicable; tax is added at checkout.
        </p>
        <a className="vla-link vlpr-pay__go" href={`/sign-in?mode=up&next=${encodeURIComponent("/credits?add=1")}`}>
          Add credit
        </a>
      </div>
      <div className="vlpr-pay__i">
        <p className="vlpr-pay__n">{count}</p>
        <p className="vlpr-pay__k">Models, one key</p>
        <p className="vlpr-pay__t">Every top video, image and audio model, with agent tools included.</p>
      </div>
    </section>
  );
}

/** Why it costs less, with one Seedance 2.5 request (8s at 720p) worked through. */
export function PricingWhy({ seedance }: { seedance: CatalogModel | null }) {
  const v = seedance && variantsOf(seedance).find((x) => String(x.key).toLowerCase() === "720p");
  const secs = 8;
  return (
    <section className="vlpr-why" aria-labelledby="vlpr-why-h">
      <div className="vlpr-why__copy">
        <Kicker n="01" label="How it works" />
        <h2 className="vlpr-sec__h" id="vlpr-why-h">
          Why it costs less
        </h2>
        <p className="vlpr-sec__lede">The lowest price we can give, on every call, with nothing added.</p>
        <ol className="vlpr-pts">
          <li>
            <span className="vla-mono vlpr-pts__n">01</span>
            <span>
              <strong>Priced on every call.</strong> Each request runs at the lowest price we have for it at that moment.
            </span>
          </li>
          <li>
            <span className="vla-mono vlpr-pts__n">02</span>
            <span>
              <strong>Never a cut-down model.</strong> Every call runs the same model at its full settings.
            </span>
          </li>
          <li>
            <span className="vla-mono vlpr-pts__n">03</span>
            <span>
              <strong>Nothing on top.</strong> No subscription, no seats, no platform fee. The price on this page is the bill.
            </span>
          </li>
        </ol>
      </div>
      {seedance && v ? (
        <div className="vlpr-trace">
          <div className="vlpr-trace__head">
            <p className="vlpr-trace__k">One request, start to finish</p>
            <p className="vla-mono vlpr-trace__sub">{`${seedance.name} · ${secs}s · 720p`}</p>
          </div>
          <ol className="vlpr-steps">
            <li>
              <span className="vlpr-step__n">1</span>
              <span className="vlpr-step__t">
                <strong>Request accepted</strong>
                <span>Your balance covers it.</span>
              </span>
              <span className="vlpr-step__p"></span>
            </li>
            <li className="is-bad">
              <span className="vlpr-step__n">×</span>
              <span className="vlpr-step__t">
                <strong>First try is busy</strong>
                <span>It fails or times out.</span>
              </span>
              <s className="vla-mono vlpr-step__p">$0.00</s>
            </li>
            <li className="is-ok">
              <span className="vlpr-step__n">
                <IconTick />
              </span>
              <span className="vlpr-step__t">
                <strong>We retry, it delivers</strong>
                <span>Same model, same settings.</span>
              </span>
              <span className="vla-mono vlpr-step__p">{usd(v.usd * secs)}</span>
            </li>
          </ol>
          <div className="vlpr-trace__total">
            <span>You pay</span>
            <span className="vla-mono">{usd(v.usd * secs)}</span>
          </div>
        </div>
      ) : null}
    </section>
  );
}

/** VidsLab against the alternatives: the headline models at the same setting, side by side, with the saving. */
export function PricingCompare({ data }: { data: ReturnType<typeof compareRows> }) {
  const { rows, rivals, names } = data;
  if (!rows.length) return null;
  return (
    <section className="vlpr-cmp" aria-labelledby="vlpr-cmp-h">
      <div className="vlpr-sec__head">
        <Kicker n="02" label="Compare" />
        <h2 className="vlpr-sec__h" id="vlpr-cmp-h">
          VidsLab against the alternatives
        </h2>
        <p className="vlpr-sec__lede">The same model at the same setting, side by side.</p>
      </div>
      <div className="vla-card vlpr-card">
        <table className="vla-table vlpr-cmp__t">
          <thead>
            <tr>
              <th scope="col">Model</th>
              <th scope="col" className="vlpr-cmp__us">
                VidsLab
              </th>
              {rivals.map((k) => (
                <th key={k} scope="col">
                  {names[k]}
                </th>
              ))}
              <th scope="col">You save</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.model.id}>
                <th scope="row" className="vlpr-cmp__m">
                  <a href={modelHref(r.model)} className="vlpr-model__link">
                    <MakerMark company={r.model.company} small />
                    <span className="vlpr-model__text">
                      <span className="vlpr-model__name">{r.model.name}</span>
                      <span className="vla-mono vlpr-model__id">{`${r.setLabel} · per ${r.unit}`}</span>
                    </span>
                  </a>
                </th>
                <td className="vlpr-cmp__us vla-mono" data-label="VidsLab">
                  {usd(r.by.vidslab.p)}
                </td>
                {rivals.map((k) =>
                  r.by[k] ? (
                    <td key={k} className="vla-mono" data-label={names[k]}>
                      {usd(r.by[k].p)}
                    </td>
                  ) : (
                    <td key={k} className="vla-mono vlpr-cmp__none" data-label={names[k]}>
                      <span className="vla-muted">–</span>
                    </td>
                  ),
                )}
                <td data-label="You save">
                  <span className="vlmk-save">{`${r.pct}%`}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const FAQ: [string, React.ReactNode][] = [
  [
    "How much does VidsLab cost?",
    <>
      You pay per generation: per image, per second of video or per run, at the price on this page. There is no subscription, no seat price and no minimum. Top up once from $10, spend it on any model, and only the runs that succeed are charged. The exact price of each call comes back on the call itself as <code>price_usd</code>.
    </>,
  ],
  [
    "What exactly is the guarantee?",
    "The lowest price on every model, or you don't pay. Every call runs the model at its full quality, and if a run fails we try it again for you. A run that fails costs you nothing.",
  ],
  [
    "Why is VidsLab cheaper?",
    "We keep every model at the lowest price we can and add nothing on top: no subscription, no seats, no platform fee. You pay the listed price per image or per second, and only for the runs that work (a run a backup route has to finish can cost more, never more than was held on your balance when it started).",
  ],
  ["Is it the same model and the same quality?", "Yes. The same model at its full settings, on every call. The quality never drops to make a price work."],
  [
    "What happens when a generation fails?",
    "We retry it by ourselves. You are charged once, for the run that works, and never more than was held on your balance when it started (a backup that finishes it can cost more than the listed price). If it never works, you pay $0.00.",
  ],
  [
    "Does this work with my stack?",
    "Yes. VidsLab is one REST API with one key, so anything that can send an HTTP request can use it: your backend, a no-code tool or an AI agent. Agents call it with your key and the VidsLab skill.",
  ],
  [
    "I already use another API. How do I switch?",
    "Tell your coding agent to do it. Copy the prompt at the top of this page into Claude Code, Cursor or Codex, then ask it to switch your image and video calls to VidsLab and keep the same models.",
  ],
  [
    "How do you compare to other platforms?",
    "The calculator at the top and the table above show the same models at the same settings, side by side. The difference is how we work: the lowest price we can give on every model, nothing added on top, and nothing to pay for a run that fails.",
  ],
  [
    "Can my AI agent use it?",
    "Yes. Give Claude Code, Codex, Cursor or any agent your API key and the VidsLab skill. Copy the prompt at the top of this page to start.",
  ],
  [
    "Who do I talk to?",
    <>
      Email <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>. A person answers.
    </>,
  ],
];

/**
 * The questions: native <details>, the first one open, as on the live page (its CSS styles details[open] and summary,
 * and the browser does the opening and closing, so a Radix Accordion's divs would neither match nor add anything).
 */
export function PricingFaq() {
  return (
    <section className="vlpr-faq" id="vlpr-faq" aria-labelledby="vlpr-faq-h">
      <div className="vlpr-faq__side">
        <Kicker n="03" label="FAQ" />
        <h2 className="vlpr-sec__h" id="vlpr-faq-h">
          Questions, answered
        </h2>
        <p className="vlpr-sec__lede">
          Anything else, email <a href="mailto:support@vidslab.ai">support@vidslab.ai</a>. A person answers.
        </p>
      </div>
      <div className="vlpr-faq__list">
        {FAQ.map(([q, a], i) => (
          <details key={q} className="vlpr-q" open={i === 0}>
            <summary>
              <span>{q}</span>
              <span className="vlpr-q__pm" aria-hidden="true"></span>
            </summary>
            <div className="vlpr-q__a">{a}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
