import type { CalcModel } from "@/lib/pricing";
import { Calculator } from "./calculator";
import { CopyPrompt } from "./copy-prompt";
import { IconTick } from "./icons";
import { JumpLink } from "./jump-link";

/** The offer (headline, three promises, the Copy prompt pill) and the savings calculator. Signed-out links. */
export function PricingHero({ calc }: { calc: CalcModel[] }) {
  return (
    <section className="vlpr-hero" aria-labelledby="vlpr-title">
      <div className="vlpr-hero__copy">
        <h1 className="vlpr-hero__h" id="vlpr-title">
          The lowest price on every model
        </h1>
        <p className="vlpr-hero__lede">One key for every top video, image and audio model, at the lowest price, and you pay only for the runs that work.</p>
        <ul className="vlpr-checks">
          <li>
            <IconTick />
            <span>
              <strong>0% fees.</strong> No subscription, no seats, no minimum.
            </span>
          </li>
          <li>
            <IconTick />
            <span>
              <strong>Lowest price, guaranteed.</strong> Same model, full quality.
            </span>
          </li>
          <li>
            <IconTick />
            <span>
              <strong>Failed runs are free.</strong> You pay once, for the one that works.
            </span>
          </li>
        </ul>
        <div className="vlpr-hero__acts">
          <a className="vla-btn vla-btn--primary vlpr-hero__btn" href="/sign-in?mode=up&next=%2Fapi-keys">
            Get an API key
          </a>
          <JumpLink className="vla-btn vlpr-hero__btn" href="#vlpr-faq">
            See FAQ
          </JumpLink>
        </div>
        <CopyPrompt />
      </div>
      {calc.length ? <Calculator list={calc} /> : null}
    </section>
  );
}
