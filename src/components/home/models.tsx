import { PRICE_PANELS, makerMark, type PriceRow } from "@/data/home";

/** One price panel ("Video" / "Image"), with each maker's mark as sections.js draws it. */
function PricePanel({ kind, rows }: { kind: string; rows: PriceRow[] }) {
  return (
    <div className="lp-panel lp-models__card" data-reveal="">
      <div className="lp-models__head">
        <h3 className="lp-models__kind">{kind}</h3>
        <span className="lp-models__count" data-models-count={kind}>
          {`${rows.length} models`}
        </span>
      </div>
      <ul className="lp-models__list" data-models-list={kind} aria-label={`${kind} models`}>
        {rows.map((r) => (
          <li
            key={r.id}
            className={r.house ? "lp-models__row lp-models__row--house lp-models__row--thumb" : "lp-models__row lp-models__row--thumb"}
          >
            <span className="lp-models__mark" aria-hidden="true">
              <img src={makerMark(r.by)} alt="" width="22" height="22" decoding="async" />
            </span>
            <span className="lp-models__name">{r.name}</span>
            <span className="lp-models__best">{r.best}</span>
            <span className="lp-models__price" data-price="" data-model-price={r.id}>
              {r.price}
            </span>
            <span className="lp-models__by">{r.by}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** "The lowest price on every model": video prices, image prices and the link to /pricing. */
export function Models() {
  const [video, image] = PRICE_PANELS;
  return (
    <section className="lp-sec lp-models" id="models" aria-labelledby="lp-models-h">
      <div className="lp-wrap">
        <div className="lp-intro" data-reveal="">
          <p className="lp-k">
            <span>02</span>
            Pricing
          </p>
          <h2 className="lp-intro__h" id="lp-models-h">
            The lowest price on every model
          </h2>
          <div className="lp-intro__side">
            <p className="lp-intro__p">Our price per second or per image, from the lowest setting.</p>
          </div>
        </div>
        <div className="lp-models__grid">
          <PricePanel {...video} />
          <div className="lp-models__side">
            <PricePanel {...image} />
            <div className="lp-panel lp-models__foot" data-reveal="">
              <div>
                <p className="lp-models__ask">See what you&apos;d save</p>
                <p className="lp-models__note">Compare with what you pay now, and every model&apos;s price.</p>
              </div>
              <a className="lp-btn lp-btn--primary" href="/pricing">
                See pricing
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
