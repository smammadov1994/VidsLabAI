import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = pageMetadata({
  "title": "VidsLab alternatives — compared with 9 AI model APIs · VidsLab",
  "description": "VidsLab is one prepaid API key for 100 video, image, audio and 3D models. Compare it with APIMart, Kie.ai, fal.ai, Replicate, OpenRouter, AIMLAPI, CometAPI, WaveSpeedAI, PiAPI.",
  "path": "/alternatives",
  "ogTitle": "VidsLab alternatives — compared with 9 AI model APIs · VidsLab",
  "ogDescription": "VidsLab is one prepaid API key for 100 video, image, audio and 3D models. Compare it with APIMart, Kie.ai, fal.ai, Replicate, OpenRouter, AIMLAPI, CometAPI, WaveSpeedAI, PiAPI."
});

export default function AlternativesPage() {
  return (
    <PublicShell path="/alternatives">
    <article>
      <h1 className="vla-h1">VidsLab alternatives</h1>
      <p>
        Buyers comparing AI model APIs usually end up on one of these pages. Each one lists what VidsLab carries, what to check before switching, and the cases where the other provider may fit better. No competitor's price or model list is repeated here, because both change without notice. Start with the provider you would be leaving; if it is not in the list below, the same checks still apply, and the model catalogue answers most of them.
      </p>
      <h2>Compare</h2>
      <table className="vla-table">
        <thead>
          <tr>
            <th scope="col">Provider</th>
            <th scope="col">What VidsLab offers instead</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">
              <a href="/alternatives/apimart">APIMart alternative</a>
            </th>
            <td>100 models, one key, lowest listed price, failed generations free</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/alternatives/kie">Kie.ai alternative</a>
            </th>
            <td>100 models, one key, lowest listed price, failed generations free</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/alternatives/fal">fal.ai alternative</a>
            </th>
            <td>100 models, one key, lowest listed price, failed generations free</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/alternatives/replicate">Replicate alternative</a>
            </th>
            <td>100 models, one key, lowest listed price, failed generations free</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/alternatives/openrouter">OpenRouter alternative</a>
            </th>
            <td>100 models, one key, lowest listed price, failed generations free</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/alternatives/aimlapi">AIMLAPI alternative</a>
            </th>
            <td>100 models, one key, lowest listed price, failed generations free</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/alternatives/cometapi">CometAPI alternative</a>
            </th>
            <td>100 models, one key, lowest listed price, failed generations free</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/alternatives/wavespeed">WaveSpeedAI alternative</a>
            </th>
            <td>100 models, one key, lowest listed price, failed generations free</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/alternatives/piapi">PiAPI alternative</a>
            </th>
            <td>100 models, one key, lowest listed price, failed generations free</td>
          </tr>
        </tbody>
      </table>
      <h2>What to compare before you move</h2>
      <table className="vla-table">
        <thead>
          <tr>
            <th scope="col">Check</th>
            <th scope="col">Where VidsLab answers it</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Rate per option</th>
            <td>Every priced option of every model is listed on that model's page and on /pricing, in US dollars.</td>
          </tr>
          <tr>
            <th scope="row">Billing unit</th>
            <td>Seconds, images, jobs and 1,000-character blocks are labelled beside each rate.</td>
          </tr>
          <tr>
            <th scope="row">Failed calls</th>
            <td>A failed generation releases its hold; nothing is charged after the fact.</td>
          </tr>
          <tr>
            <th scope="row">Keys</th>
            <td>One prepaid balance and one key cover the whole catalogue, subject to the key's own model and spending limits.</td>
          </tr>
          <tr>
            <th scope="row">A ceiling on the charge</th>
            <td>Quote the request, then send the approved amount as max_cost_usd.</td>
          </tr>
        </tbody>
      </table>
      <h2>If you only read one thing</h2>
      <p>
        {"Compare two providers on the same request, not on the headline price of a model. The billed unit, the resolution and whether audio is included move the total more than the per-unit rate does. Price the clip you actually need on VidsLab with "}
        <code>POST /v1/estimate</code>
        , price the same clip with the other provider, and compare the two totals in dollars.
      </p>
      <h2>What stays the same whichever provider you leave</h2>
      <p>
        {"VidsLab takes one request shape for every model, prices each option in US dollars with the billing unit named, and charges only for successes. Moving a call over means changing the base URL, the key and the model id; the "}
        <a href="https://docs.vidslab.ai/quickstart">quickstart</a>
        {" walks through it with a working request."}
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
      <nav aria-label="More providers">
        <a href="/alternatives/sume">Sume alternative</a>
        {" · "}
        <a href="/alternatives/sunra">Sunra alternative</a>
        {" · "}
        <a href="/alternatives/runway-api">Runway alternative</a>
      </nav>
      <nav aria-label="Guides">
        <a href="/cheap">Cheap APIs</a>
        {" · "}
        <a href="/ai-ugc">AI UGC</a>
        {" · "}
        <a href="/compare">Compare models</a>
        {" · "}
        <a href="/ai-video-api-price-index">Price index</a>
      </nav>
    </article>
    </PublicShell>
  );
}
