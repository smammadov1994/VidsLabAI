import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Text to Speech API — 3 models from $0.005/s · VidsLab",
    "description": "Text to Speech on the VidsLab API: 3 models, from $0.005 per second. One key, one endpoint, and failed generations cost nothing.",
    "path": "/create/text-to-speech",
    "ogTitle": "VidsLab: Text to Speech API — 3 models from $0.005/s",
    "ogDescription": "Text to Speech on the VidsLab API: 3 models, from $0.005 per second. One key, one endpoint, and failed generations cost nothing."
  }),
};

export default function CreateTextToSpeechPage() {
  return (
    <PublicShell path="/create/text-to-speech">
    <article>
      <h1 className="vla-h1">Text to Speech API</h1>
      <p>
        Turn written text into spoken audio you can direct. On VidsLab, text to speech runs on 3 models, from $0.005 per second on Seed Audio 1.5. One API key and one endpoint cover all of them, and a failed generation costs nothing.
      </p>
      <h2>Models for text to speech</h2>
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
              <a href="/models/bytedance/seed-audio-1.5">Seed Audio 1.5</a>
            </th>
            <td>ByteDance</td>
            <td>$0.005 per second</td>
            <td>
              ByteDance's speech model. Describe the voices, the mood and the scene, and write the exact words to say in quotes: it speaks them, with sound effects, room sound and quiet music under the words if you ask (every prompt needs spoken words). Add up to 6 reference sounds to keep voices (two or more people talking in one track), or one picture of the character to give them a voice. Up to 6 minutes per call. You pay per second of the audio it makes.
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/bytedance/seed-audio-1.5-video-to-audio">Seed Audio 1.5 Video to Audio</a>
            </th>
            <td>ByteDance</td>
            <td>$0.03 per second</td>
            <td>
              ByteDance's sound for a video. Send a video (4 seconds to 6 minutes) and describe the sound you want with the exact words to say in quotes: it makes a voice line, sound effects and room sound that follow the picture, as long as the video, and gives you the video with its new sound too. Add up to 6 reference sounds to keep voices. You pay per second of video.
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/minimax/minimax-speech-2.8">MiniMax Speech 2.8</a>
            </th>
            <td>MiniMax</td>
            <td>$0.09 per 1,000 characters</td>
            <td>
              {"Text to speech you can direct. Pick one of over 300 voices, or send a recording of 10 seconds or more and it speaks in that voice. Set the emotion, speed, pitch and volume; write (laughs) or (sighs) in the words, and <#0.5#> for a pause. A new voice from a recording carries a one-time fee: the same recording sent again pays for its words alone."}
            </td>
          </tr>
        </tbody>
      </table>
      <h2>What the catalogue accepts</h2>
      <p>
        Between them, these models accept clips up to 360 seconds, up to 1 reference images, no audio track. Each model's page lists the exact values it takes and the rate for each option, so check the model you pick rather than the group.
      </p>
      <h2>How text to speech works on VidsLab</h2>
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
        {"The cheapest three in this group are Seed Audio 1.5 at $0.005 per second, Seed Audio 1.5 Video to Audio at $0.03 per second, MiniMax Speech 2.8 at $0.09 per 1,000 characters. Price is not the whole decision: check the resolution, the clip length and whether the model takes the input you have. The "}
        <a href="https://docs.vidslab.ai/price-it-first">pricing guide</a>
        {" shows how to compare two models on the same request."}
      </p>
      <h2>Frequently asked questions</h2>
      <h3>How much does Text to Speech cost on VidsLab?</h3>
      <p>
        Text to Speech runs on 3 models here. The lowest rate is $0.005 per second, on Seed Audio 1.5. Every model's own page lists its options and what each option costs, and POST /v1/estimate prices a request with your exact settings before you submit it.
      </p>
      <h3>Which model should I use for text to speech?</h3>
      <p>
        Pick the cheapest model whose limits cover your input. Across this group the catalogue accepts clips up to 360 seconds, up to 1 reference images, no audio track. The table above lists every model with its starting rate, its maker and what it does; open a model's page for its full options and inputs.
      </p>
      <h3>What do I send to run text to speech?</h3>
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
