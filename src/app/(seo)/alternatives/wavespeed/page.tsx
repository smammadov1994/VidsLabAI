import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "WaveSpeedAI alternative — 100 models, one key, lowest price · VidsLab",
    "description": "Comparing WaveSpeedAI? VidsLab is one prepaid API key for 100 video, image, audio and 3D models at the lowest listed price, and failed generations cost nothing.",
    "path": "/alternatives/wavespeed",
    "ogTitle": "VidsLab: WaveSpeedAI alternative — 100 models, one key, lowest price",
    "ogDescription": "Comparing WaveSpeedAI? VidsLab is one prepaid API key for 100 video, image, audio and 3D models at the lowest listed price, and failed generations cost nothing."
  }),
};

export default function AlternativesWavespeedPage() {
  return (
    <PublicShell path="/alternatives/wavespeed">
    <article>
      <h1 className="vla-h1">WaveSpeedAI alternative: one key for 100 models</h1>
      <p>
        If you are comparing WaveSpeedAI, this is what VidsLab carries and what to check before you move a call. VidsLab is one prepaid API key for 100 models (37 image, 57 video, 5 audio, 1 upscale), from $0.0018 per second, and a failed generation costs nothing.
      </p>
      <h2>What VidsLab covers, by maker</h2>
      <table className="vla-table">
        <thead>
          <tr>
            <th scope="col">Maker</th>
            <th scope="col">Models on VidsLab</th>
            <th scope="col">From (USD)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Alibaba</th>
            <td>21</td>
            <td>$0.02 per image</td>
          </tr>
          <tr>
            <th scope="row">ByteDance</th>
            <td>19</td>
            <td>$0.0018 per second</td>
          </tr>
          <tr>
            <th scope="row">Google</th>
            <td>11</td>
            <td>$0.019 per second</td>
          </tr>
          <tr>
            <th scope="row">Black Forest Labs</th>
            <td>8</td>
            <td>$0.01 per image</td>
          </tr>
          <tr>
            <th scope="row">Kuaishou</th>
            <td>7</td>
            <td>$0.05 per second</td>
          </tr>
          <tr>
            <th scope="row">VidsLab</th>
            <td>5</td>
            <td>$0.04 per second</td>
          </tr>
          <tr>
            <th scope="row">MiniMax</th>
            <td>5</td>
            <td>$0.04 per second</td>
          </tr>
          <tr>
            <th scope="row">Shengshu</th>
            <td>5</td>
            <td>$0.04 per second</td>
          </tr>
          <tr>
            <th scope="row">xAI</th>
            <td>5</td>
            <td>$0.02 per image</td>
          </tr>
          <tr>
            <th scope="row">OpenAI</th>
            <td>4</td>
            <td>$0.02 per image</td>
          </tr>
          <tr>
            <th scope="row">PixVerse</th>
            <td>2</td>
            <td>$0.02 per second</td>
          </tr>
          <tr>
            <th scope="row">Skywork</th>
            <td>2</td>
            <td>$0.08 per second</td>
          </tr>
          <tr>
            <th scope="row">Microsoft</th>
            <td>2</td>
            <td>$0.02 per image</td>
          </tr>
          <tr>
            <th scope="row">Sand AI</th>
            <td>1</td>
            <td>$0.075 per second</td>
          </tr>
          <tr>
            <th scope="row">Midjourney</th>
            <td>1</td>
            <td>$0.06 per image</td>
          </tr>
          <tr>
            <th scope="row">Tencent</th>
            <td>1</td>
            <td>$0.03 per image</td>
          </tr>
          <tr>
            <th scope="row">Suno</th>
            <td>1</td>
            <td>$0.08 per job</td>
          </tr>
        </tbody>
      </table>
      <p>
        {"Each maker's models are listed with their own rates on "}
        <a href="/models">the model catalogue</a>
        . A model's page names its inputs, its options and the exact charge for each option.
      </p>
      <h2>What to check before you switch</h2>
      <table className="vla-table">
        <thead>
          <tr>
            <th scope="col">Check</th>
            <th scope="col">What VidsLab does</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Rate per option, not per model</th>
            <td>
              Every option a model offers has its own row on its model page and on /pricing, in US dollars, with the billing unit named.
            </td>
          </tr>
          <tr>
            <th scope="row">The billing unit</th>
            <td>
              Seconds, images, jobs and 1,000-character blocks are all labelled, so a per-second model and a per-image model can be compared on one request.
            </td>
          </tr>
          <tr>
            <th scope="row">Failed calls</th>
            <td>A failed generation releases its hold. Nothing is charged after the fact and nothing is billed on a retry.</td>
          </tr>
          <tr>
            <th scope="row">One key, every model</th>
            <td>
              A single prepaid balance and one key cover all the models in the catalogue, subject to the key's own model and spending limits.
            </td>
          </tr>
          <tr>
            <th scope="row">A ceiling on the charge</th>
            <td>Quote the request first, then send the approved amount as max_cost_usd so a call cannot cost more than you agreed.</td>
          </tr>
        </tbody>
      </table>
      <h2>Moving a call over</h2>
      <p>
        {"Send "}
        <code>POST /v1/generations</code>
        {" with a VidsLab model id in the "}
        <code>model</code>
        {" field and your settings in "}
        <code>input</code>
        {". The response returns a job id at once; read "}
        <code>{"GET /v1/generations/{id}"}</code>
        {", or add "}
        <code>?wait=60</code>
        {" to hold the call until the job finishes. Only the base URL, the key and the model id change. The "}
        <a href="https://docs.vidslab.ai/quickstart">quickstart</a>
        {" shows the whole flow, and "}
        <code>GET /v1/models</code>
        {" returns the current catalogue without a key."}
      </p>
      <h2>When WaveSpeedAI may fit better</h2>
      <ul>
        <li>
          {"You need a specific model that VidsLab does not carry yet. The catalogue on "}
          <a href="/models">/models</a>
          {" is the complete list."}
        </li>
        <li>You need a deployment shape VidsLab does not offer, such as running a model on your own infrastructure.</li>
        <li>You already have committed spend or a contract with WaveSpeedAI that you would rather use up first.</li>
      </ul>
      <h2>Frequently asked questions</h2>
      <h3>How does VidsLab compare with WaveSpeedAI on price?</h3>
      <p>
        VidsLab lists a rate for every model option on /pricing, and POST /v1/estimate prices one request with your exact settings without a key. WaveSpeedAI sets its own prices and changes them on its own schedule, so check their current page before you compare two figures.
      </p>
      <h3>How much work is it to move a call over?</h3>
      <p>
        {"One request shape covers every model: POST /v1/generations with a VidsLab model id and the inputs, then GET /v1/generations/{id} for the result. Each model's own page shows its id, its options and a code sample, so the change is the base URL, the key and the model id."}
      </p>
      <h3>Are failed generations billed?</h3>
      <p>
        A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails; you are charged once, on success. Retry with a new idempotency key after a job reaches a failed state, and keep the original key when you retry a request whose answer you never received.
      </p>
      <p>
        <a href="/models">Every model</a>
        {" · "}
        <a href="/pricing">All rates</a>
        {" · "}
        <a href="/create">What you can make</a>
        {" · "}
        <a href="/api-keys">Get an API key</a>
      </p>
    </article>
    </PublicShell>
  );
}
