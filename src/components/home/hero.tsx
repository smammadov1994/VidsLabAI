import { HeroClaim } from "./hero-claim";

/** The announcement bar above the nav (server HTML on the live page). */
export function Announce() {
  return (
    <div className="lp-announce" role="region" aria-label="Announcement">
      <span className="lp-announce__text">
        Seedance 2.5 Flash
        <span className="lp-announce__live">{" is live"}</span>
        {", from "}
        <span data-price="">$0.053</span>
        {" a second"}
      </span>
      <a className="lp-announce__go" href="/pricing">
        See prices
      </a>
    </div>
  );
}

/** The full-bleed video hero. The clip and its poster are media slots, left blank for now. */
export function Hero() {
  return (
    <section className="lp-hero lp-vh" id="top" aria-labelledby="lp-hero-h">
      <div className="lp-vh__frame">
        <video
          className="lp-vh__video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          data-media-slot="/landing/media/hero-21x9-poster.jpg"
        >
          <source type="video/mp4" media="(max-width: 760px)" data-media-slot="/landing/media/hero-21x9-sm.mp4" />
          <source type="video/mp4" data-media-slot="/landing/media/hero-21x9.mp4" />
        </video>
        <div className="lp-vh__shade" aria-hidden="true" />
        <div className="lp-vh__copy">
          <HeroClaim />
          <p className="lp-vh__lead">The best video, image and audio models from every top lab, each at the lowest price.</p>
          <div className="lp-vh__cta">
            <a className="lp-btn lp-btn--primary" href="/sign-in?mode=up&next=%2Fapi-keys">
              Get an API key
            </a>
            <a className="lp-btn lp-vh__alt" href="https://docs.vidslab.ai/" target="_blank" rel="noopener" data-docs-site="">
              View docs
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
