import Link from "next/link";
import { AGENT_PROMPT } from "@/data/home";
import { CopyPrompt } from "./copy-prompt";

const blank = (w: number, h: number) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'/%3E`;

/** The four example photos in the "VidsLab models" card (media slots, natural sizes kept). */
const UGC_PHOTOS = [
  { src: "/api-platform/examples/ugc-real-1/ugc-real-1-1.webp", w: 608, h: 1080 },
  { src: "/api-platform/examples/ugc-real-1/ugc-real-1-2.webp", w: 608, h: 1080 },
  { src: "/api-platform/examples/ugc-real-1/ugc-real-1-3.webp", w: 613, h: 1080 },
  { src: "/api-platform/examples/ugc-real-1/ugc-real-1-4.webp", w: 608, h: 1080 },
];

/** "The best outputs, with the least work": the VidsLab models card and the "Build with your agent" prompt card. */
export function BuildWith() {
  return (
    <section className="lp-out" id="build-with" aria-labelledby="lp-out-h">
      <p className="lp-k">
        <span>03</span>
        Build
      </p>
      <h2 className="lp-one__h" id="lp-out-h">
        The best outputs,
        <br />
        with the least work
      </h2>
      <p className="lp-one__sub">
        VidsLab&apos;s own models for ads that look real, and one prompt that brings every model into your own agent.
      </p>
      <div className="lp-out__pair">
        <article className="lp-out__panel">
          <div className="lp-out__art lp-out__art--grid" aria-hidden="true">
            {UGC_PHOTOS.map((p) => (
              <img key={p.src} src={blank(p.w, p.h)} alt="" loading="lazy" draggable="false" data-media-slot={p.src} />
            ))}
          </div>
          <div className="lp-out__text">
            <h3 className="lp-out__h">VidsLab models</h3>
            <p>
              Our own models, made for ads that look real. VidsLab-Image 1.5 makes phone-shot pictures of real-looking people, from words or from your own photos of a person and a product. VidsLab 1.5 makes 10-second videos from a prompt, start frame, or Talking Video script and optional voice reference.
            </p>
            <Link className="lp-btn lp-btn--primary lp-out__btn" href="/models/vidslab/ugc-image-1" aria-label="Try VidsLab-Image 1.5 now">
              Try it now
            </Link>
          </div>
        </article>
        <article className="lp-out__panel">
          <div className="lp-out__art lp-out__art--prompt" aria-hidden="true">
            <p className="lp-out__k">Your agent</p>
            <p className="lp-out__q">{AGENT_PROMPT}</p>
          </div>
          <div className="lp-out__text">
            <h3 className="lp-out__h">Build with your agent</h3>
            <p>
              Paste one prompt into Claude Code, Codex, Cursor or ChatGPT, and your agent uses VidsLab for every image, video, voice-over and piece of music you ask for.
            </p>
            <CopyPrompt />
          </div>
        </article>
      </div>
    </section>
  );
}
