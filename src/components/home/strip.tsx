"use client";

import { useSyncExternalStore } from "react";
import { STRIP } from "@/data/home";
import { reducedMotion } from "./motion";

const noSubscribe = () => () => {};

/**
 * "Cheapest inference": the maker strip (landing/v4.js). Served as one list; once loaded (and unless reduced motion
 * is asked for) a second, screen-reader-hidden copy is added and .is-moving starts the seamless loop.
 */
export function Strip() {
  // false in the server HTML and during hydration, then the client's answer (as v4.js does once it runs)
  const moving = useSyncExternalStore(noSubscribe, () => !reducedMotion(), () => false);

  const items = (copy: boolean) =>
    STRIP.map(({ logo, name }, i) => (
      <li key={`${copy ? "c" : "o"}${i}`} aria-hidden={copy ? "true" : undefined}>
        <img src={`/open/companies/${logo}.svg`} alt="" width="28" height="28" draggable="false" />
        {name}
      </li>
    ));

  return (
    <section className="lp-strip" aria-labelledby="lp-strip-h">
      <p className="lp-strip__k" id="lp-strip-h">
        Cheapest inference
      </p>
      <div className="lp-strip__view">
        <ul className={moving ? "lp-strip__track is-moving" : "lp-strip__track"}>
          {items(false)}
          {moving && items(true)}
        </ul>
      </div>
    </section>
  );
}
