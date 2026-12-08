import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Video with Audio API — 16 models from $0.02/s · VidsLab",
    "description": "Video with Audio on the VidsLab API: 16 models, from $0.02 per second. One key, one endpoint, and failed generations cost nothing.",
    "path": "/create/video-with-audio",
    "ogTitle": "VidsLab: Video with Audio API — 16 models from $0.02/s",
    "ogDescription": "Video with Audio on the VidsLab API: 16 models, from $0.02 per second. One key, one endpoint, and failed generations cost nothing."
  }),
};

export default function CreateVideoWithAudioPage() {
  return (
    <PublicShell path="/create/video-with-audio">
    <article>
      <h1 className="vla-h1">Video with Audio API</h1>
      <p>
        Generate the picture and the sound in the same pass. On VidsLab, video with audio runs on 16 models, from $0.02 per second on PixVerse V6. One API key and one endpoint cover all of them, and a failed generation costs nothing.
      </p>
      <h2>Models for video with audio</h2>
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
              <a href="/models/alibaba/wan-4-preview">Wan 4 Preview</a>
            </th>
            <td>Alibaba</td>
            <td>$0.025 per second</td>
            <td>
              Alibaba's Wan 4.0 (HappyWan / Black Falcon) in preview: 2 to 45 seconds up to 1080p with sound, from text, a first and last frame, or up to 50 reference images, and video edits. Capacity is limited while in preview.
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/bytedance/seedance-2.5">Seedance 2.5</a>
            </th>
            <td>ByteDance</td>
            <td>$0.059 per second</td>
            <td>
              Generates video from a prompt and up to 30 reference images, 10 reference videos and 10 reference sounds. 480p to 1080p. 4 to 30 s. native audio
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/vidslab/seedance-2.5-boost">Seedance 2.5 Boost</a>
            </th>
            <td>VidsLab</td>
            <td>$0.16 per second</td>
            <td>Seedance 2.5, rendered and enhanced to 1080p by VidsLab, at about half the price of native 1080p.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/bytedance/seedance-2.5-flash">Seedance 2.5 Flash</a>
            </th>
            <td>ByteDance</td>
            <td>$0.053 per second</td>
            <td>
              Generates video from a prompt and up to 10 reference images, 5 reference videos and 5 reference sounds. 480p or 720p. 4 to 30 s. native audio
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/alibaba/wan-4-prime">Wan 4 Prime</a>
            </th>
            <td>Alibaba</td>
            <td>$0.046 per second</td>
            <td>
              Faster tier of Alibaba's Wan 4.0 (HappyWan Prime): 2 to 45 seconds up to 1080p with sound, from text, a first and last frame, or up to 50 reference images, reference videos and audio, and video edits.
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/sand-ai/magi-2">MAGI-2</a>
            </th>
            <td>Sand AI</td>
            <td>$0.075 per second</td>
            <td>
              Generates 1080p video from a prompt, alone or with up to 10 reference images, 5 reference videos and 5 reference sounds. 4 to 30 s. native audio
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/vidslab/vidra-3.0">Vidra 3.0</a>
            </th>
            <td>VidsLab</td>
            <td>$0.07 per second</td>
            <td>
              Our own video model: a prompt with up to 30 reference images, 10 reference videos and 10 reference sounds, or a first and last frame. 480p to 4K. 4 to 30 s. native audio
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/vidslab/vidslab-video-2">VidsLab 2</a>
            </th>
            <td>VidsLab</td>
            <td>$0.221 per second</td>
            <td>
              Our own fast video model: a prompt, or a start picture with an optional last frame. 720p or 1080p. 5 to 15 s. native audio
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/google/veo-3.1-fast">Veo 3.1 Fast</a>
            </th>
            <td>Google</td>
            <td>$0.08 per second</td>
            <td>
              The quicker, cheaper tier of Veo 3.1. Cinematic motion with synchronized sound, built for iterating on shots before you commit to a final render.
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/google/veo-3.1">Veo 3.1</a>
            </th>
            <td>Google</td>
            <td>$0.72 per second</td>
            <td>
              Google's flagship video model. Strong prompt adherence, realistic physics and native dialogue, ambience and music in the same pass.
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/kuaishou/kling-3.0">Kling 3.0</a>
            </th>
            <td>Kuaishou</td>
            <td>$0.09 per second</td>
            <td>Kuaishou's Kling 3.0: text to video, image to video and first and last frames, up to 4K, with sound.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/alibaba/wan-2.6-flash">Wan 2.6 Flash</a>
            </th>
            <td>Alibaba</td>
            <td>$0.03 per second</td>
            <td>Alibaba's Wan 2.6 Flash: image to video, up to 1080p, with sound.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/alibaba/wan-2.6-i2v-flash">Wan 2.6 I2V Flash</a>
            </th>
            <td>Alibaba</td>
            <td>$0.03 per second</td>
            <td>Alibaba's Wan 2.6 I2V Flash: image to video, up to 1080p, with sound.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/kuaishou/kling-3.0-omni">Kling 3.0 Omni</a>
            </th>
            <td>Kuaishou</td>
            <td>$0.09 per second</td>
            <td>
              Kuaishou's Kling 3.0 Omni: text to video, image to video, first and last frames, reference to video and video to video, up to 1080p, with sound.
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/pixverse/pixverse-v6">PixVerse V6</a>
            </th>
            <td>PixVerse</td>
            <td>$0.02 per second</td>
            <td>PixVerse's PixVerse V6: text to video, image to video and first and last frames, up to 1080p, with sound.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/pixverse/pixverse-v6-max">PixVerse V6 Max</a>
            </th>
            <td>PixVerse</td>
            <td>$0.03 per second</td>
            <td>PixVerse's PixVerse V6 Max: text to video and image to video, up to 1080p, with sound.</td>
          </tr>
        </tbody>
      </table>
      <h2>What the catalogue accepts</h2>
      <p>
        Between them, these models accept resolutions from 480p to 540p, clips up to 45 seconds, up to 50 reference images, native audio on the models that declare it. Each model's page lists the exact values it takes and the rate for each option, so check the model you pick rather than the group.
      </p>
      <h2>How video with audio works on VidsLab</h2>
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
        {"The cheapest three in this group are PixVerse V6 at $0.02 per second, Wan 4 Preview at $0.025 per second, Wan 2.6 Flash at $0.03 per second. Price is not the whole decision: check the resolution, the clip length and whether the model takes the input you have. The "}
        <a href="https://docs.vidslab.ai/price-it-first">pricing guide</a>
        {" shows how to compare two models on the same request."}
      </p>
      <h2>Frequently asked questions</h2>
      <h3>How much does Video with Audio cost on VidsLab?</h3>
      <p>
        Video with Audio runs on 16 models here. The lowest rate is $0.02 per second, on PixVerse V6. Every model's own page lists its options and what each option costs, and POST /v1/estimate prices a request with your exact settings before you submit it.
      </p>
      <h3>Which model should I use for video with audio?</h3>
      <p>
        Pick the cheapest model whose limits cover your input. Across this group the catalogue accepts resolutions from 480p to 540p, clips up to 45 seconds, up to 50 reference images, native audio on the models that declare it. The table above lists every model with its starting rate, its maker and what it does; open a model's page for its full options and inputs.
      </p>
      <h3>What do I send to run video with audio?</h3>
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
