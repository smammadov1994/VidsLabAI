import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Video Upscaling API — 1 model from $0.08/s · VidsLab",
    "description": "Video Upscaling on the VidsLab API: 1 model, from $0.08 per second. One key, one endpoint, and failed generations cost nothing.",
    "path": "/create/upscaling",
    "ogTitle": "VidsLab: Video Upscaling API — 1 model from $0.08/s",
    "ogDescription": "Video Upscaling on the VidsLab API: 1 model, from $0.08 per second. One key, one endpoint, and failed generations cost nothing."
  }),
};

export default function CreateUpscalingPage() {
  return (
    <PublicShell path="/create/upscaling">
    <article>
      <h1 className="vla-h1">Video Upscaling API</h1>
      <p>
        Raise the resolution of a clip you already have. On VidsLab, video upscaling runs on 1 model, from $0.08 per second on Flux 3 Upscale. One API key and one endpoint cover all of them, and a failed generation costs nothing.
      </p>
      <h2>Models for video upscaling</h2>
      <table className="vla-table">
        <thead>
          <tr>
            <th scope="col">Model</th>
            <th scope="col">Maker</th>
            <th scope="col">From (USD)</th>
            <th scope="col">What it does</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">
              <a href="/models/black-forest-labs/flux-3-upscale">Flux 3 Upscale</a>
            </th>
            <td>Black Forest Labs</td>
            <td>$0.08 per second</td>
            <td>
              Upscales a video (up to 20 s, up to 2560x1440 in) to 1080p, 2K or 4K with Flux 3 detail, in precise or creative mode (1.5x to 3x). Priced per second of video.
            </td>
          </tr>
        </tbody>
      </table>
      <h2>What the catalogue accepts</h2>
      <p>
        Between them, these models accept resolutions from 1080p to 4k, clips up to 20 seconds, no audio track. Each model's page lists the exact values it takes and the rate for each option, so check the model you pick rather than the group.
      </p>
      <h2>How video upscaling works on VidsLab</h2>
      <ol>
        <li>
          {"Send "}
          <code>POST /v1/generations</code>
          {" with the model id and the inputs. The call returns a job id at once."}
        </li>
        <li>
          {"Read "}
          <code>{"GET /v1/generations/{id}"}</code>
          {", or add "}
          <code>?wait=60</code>
          {" to hold the call until the job finishes. That endpoint is free and does not count against a rate limit."}
        </li>
        <li>
          {"Download the output from the links in the finished generation. Quote the request first with "}
          <code>POST /v1/generations/quote</code>
          {" if you want a ceiling on the charge."}
        </li>
      </ol>
      <h2>Choosing a model</h2>
      <p>
        {"The cheapest three in this group are Flux 3 Upscale at $0.08 per second. Price is not the whole decision: check the resolution, the clip length and whether the model takes the input you have. The "}
        <a href="https://docs.vidslab.ai/price-it-first">pricing guide</a>
        {" shows how to compare two models on the same request."}
      </p>
      <h2>Frequently asked questions</h2>
      <h3>How much does Video Upscaling cost on VidsLab?</h3>
      <p>
        Video Upscaling runs on 1 model here. The lowest rate is $0.08 per second, on Flux 3 Upscale. Every model's own page lists its options and what each option costs, and POST /v1/estimate prices a request with your exact settings before you submit it.
      </p>
      <h3>Which model should I use for video upscaling?</h3>
      <p>
        Pick the cheapest model whose limits cover your input. Across this group the catalogue accepts resolutions from 1080p to 4k, clips up to 20 seconds, no audio track. The table above lists every model with its starting rate, its maker and what it does; open a model's page for its full options and inputs.
      </p>
      <h3>What do I send to run video upscaling?</h3>
      <p>
        {"Send POST /v1/generations with the model id in the model field and the inputs in input. The response returns a job id immediately, and GET /v1/generations/{id} reports the status and, on success, the output URLs. One VidsLab key calls every model in the catalogue."}
      </p>
      <h3>Are failed generations billed?</h3>
      <p>
        A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails; you are charged once, on success. Retry with a new idempotency key after a job reaches a failed state, and keep the original key when you retry a request whose answer you never received.
      </p>
      <p>
        <a href="/models">Every model on VidsLab</a>
        {" · "}
        <a href="/pricing">All rates</a>
        {" · "}
        <a href="/create">Other jobs</a>
        {" · "}
        <a href="/api-keys">Get an API key</a>
      </p>
    </article>
    </PublicShell>
  );
}
