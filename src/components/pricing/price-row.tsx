import { isDocsHref, marketUsd, modelHref, money, priceOf, promoFor, saveOf, unitOf, variantShort, variantsOf, type CatalogModel } from "@/lib/pricing";
import { MakerMark } from "./icons";

/** The list price struck through, for an option on promotion (nothing otherwise). */
function Was({ m, k, cls }: { m: CatalogModel; k: string; cls?: string }) {
  const p = promoFor(m, k);
  return p ? (
    <s className={`vla-mono vlmk-was${cls ? ` ${cls}` : ""}`} title="List price">
      {money(p.was)}
    </s>
  ) : null;
}

function Save({ m }: { m: CatalogModel }) {
  const s = saveOf(m);
  if (!s) return null;
  return s.label ? (
    <span className="vlmk-save" title={s.label} aria-label={s.label}>
      {s.text}
    </span>
  ) : (
    <span className="vlmk-save">{s.text}</span>
  );
}

function From({ m }: { m: CatalogModel }) {
  const pr = priceOf(m);
  if (pr && m.kind === "text")
    return (
      <>
        <span className="vla-mono vlpr-from__n">{money(m.prices?.input)}</span> <span className="vla-muted">in</span>
      </>
    );
  if (!pr) return <span className="vla-muted">On request</span>;
  // A promotion on the option the From price is: its list price struck through and "N% off".
  const promo = promoFor(m, pr.key);
  const mk = marketUsd(m);
  return (
    <>
      <span className="vla-mono vlpr-from__n">{money(pr.usd)}</span>
      {promo ? (
        <>
          <Was m={m} k={pr.key} cls="vlpr-from__mk" />
          <span className="vlmk-save vlmk-save--off">{`${promo.pct}% off`}</span>
        </>
      ) : (
        <>
          {mk ? (
            <s className="vla-mono vlpr-from__mk" title="Usual market price">
              {money(mk)}
            </s>
          ) : null}
          <Save m={m} />
        </>
      )}
    </>
  );
}

/** One model in the price table: name and id, maker, unit, every option's price, the From price. */
export function PriceRow({ m }: { m: CatalogModel }) {
  const vs = variantsOf(m);
  const enterprise = m.enterprise_list_prices;
  const href = modelHref(m);
  const docs = isDocsHref(href) ? { target: "_blank", rel: "noopener" } : {};
  return (
    <tr>
      <td className="vlpr-model" data-label="Model">
        <a href={href} className="vlpr-model__link" {...docs}>
          <MakerMark company={m.company} small />
          <span className="vlpr-model__text">
            <span className="vlpr-model__name">{m.name}</span>
            <span className="vla-mono vlpr-model__id">{m.id}</span>
          </span>
        </a>
      </td>
      <td className="vlpr-maker" data-label="Maker">
        {(m.company && m.company.name) || "VidsLab"}
      </td>
      <td className="vlpr-unit" data-label="Unit">
        {`per ${unitOf(m).short}`}
      </td>
      <td className="vlpr-vars" data-label="Prices">
        {vs.length ? (
          <>
            {enterprise ? <div className="vlpr-enterprise-label">Your enterprise rates</div> : null}
            <div className="vlpr-vlist">
              {vs.map((v) => {
                const standard = enterprise?.[v.key];
                return Number.isFinite(standard) ? (
                  <span key={v.key} className="vlpr-v">
                    <span className="vlpr-v__k">{variantShort(v.key)}</span>
                    <strong className="vla-mono">{money(v.usd)}</strong>
                    <span className="vlpr-v__k">{`Standard ${money(standard)}`}</span>
                  </span>
                ) : (
                  <span key={v.key} className="vlpr-v">
                    <span className="vlpr-v__k">{variantShort(v.key)}</span>
                    <Was m={m} k={v.key} />
                    <span className="vla-mono">{money(v.usd)}</span>
                  </span>
                );
              })}
            </div>
          </>
        ) : (
          <span className="vla-muted">On request</span>
        )}
      </td>
      <td className="vlpr-from" data-label="From">
        <From m={m} />
      </td>
    </tr>
  );
}
