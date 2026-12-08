import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Music Generation API — 2 models from $0.0018/s · VidsLab",
    "description": "Music Generation on the VidsLab API: 2 models, from $0.0018 per second. One key, one endpoint, and failed generations cost nothing.",
    "path": "/create/music",
    "ogTitle": "VidsLab: Music Generation API — 2 models from $0.0018/s",
    "ogDescription": "Music Generation on the VidsLab API: 2 models, from $0.0018 per second. One key, one endpoint, and failed generations cost nothing."
  }),
};

export default function CreateMusicPage() {
  return (
    <PublicShell path="/create/music">
    <article>
      <h1 className="vla-h1">Music Generation API</h1>
      <p>
        Generate a song or a piece of music from a prompt. On VidsLab, music generation runs on 2 models, from $0.0018 per second on Seed Audio 1.5 Audio Separation. One API key and one endpoint cover all of them, and a failed generation costs nothing.
      </p>
      <h2>Models for music generation</h2>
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
              <a href="/models/bytedance/seed-audio-1.5-audio-separation">Seed Audio 1.5 Audio Separation</a>
            </th>
            <td>ByteDance</td>
            <td>$0.0018 per second</td>
            <td>
              ByteDance's track splitter. Send one sound (2 seconds to 6 minutes) and say which tracks you want, for example the dialogue, the sound effects and the background music: you get each track as its own file, named and described. You pay per second of each track it returns (a 60 second clip split into 3 tracks is 180 seconds); a call is held for up to 6 tracks and charged only for the ones it returns.
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/suno/suno-v6">Suno V6</a>
            </th>
            <td>Suno</td>
            <td>$0.08 per job</td>
            <td>Suno's newest music model: a full song with vocals, or an instrumental, from an idea, your lyrics or a style.</td>
          </tr>
        </tbody>
      </table>
      <h2>What the catalogue accepts</h2>
      <p>
        Between them, these models accept clips up to 360 seconds, no audio track. Each model's page lists the exact values it takes and the rate for each option, so check the model you pick rather than the group.
      </p>
      <h2>How music generation works on VidsLab</h2>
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
        {"The cheapest three in this group are Seed Audio 1.5 Audio Separation at $0.0018 per second, Suno V6 at $0.08 per job. Price is not the whole decision: check the resolution, the clip length and whether the model takes the input you have. The "}
        <a href="https://docs.vidslab.ai/price-it-first">pricing guide</a>
        {" shows how to compare two models on the same request."}
      </p>
      <h2>Frequently asked questions</h2>
      <h3>How much does Music Generation cost on VidsLab?</h3>
      <p>
        Music Generation runs on 2 models here. The lowest rate is $0.0018 per second, on Seed Audio 1.5 Audio Separation. Every model's own page lists its options and what each option costs, and POST /v1/estimate prices a request with your exact settings before you submit it.
      </p>
      <h3>Which model should I use for music generation?</h3>
      <p>
        Pick the cheapest model whose limits cover your input. Across this group the catalogue accepts clips up to 360 seconds, no audio track. The table above lists every model with its starting rate, its maker and what it does; open a model's page for its full options and inputs.
      </p>
      <h3>What do I send to run music generation?</h3>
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
