import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Video to Video API — 16 models from $0.01334/s · VidsLab",
    "description": "Video to Video on the VidsLab API: 16 models, from $0.01334 per second. One key, one endpoint, and failed generations cost nothing.",
    "path": "/create/video-to-video",
    "ogTitle": "VidsLab: Video to Video API — 16 models from $0.01334/s",
    "ogDescription": "Video to Video on the VidsLab API: 16 models, from $0.01334 per second. One key, one endpoint, and failed generations cost nothing."
  }),
};

export default function CreateVideoToVideoPage() {
  return (
    <PublicShell path="/create/video-to-video">
    <article>
      <h1 className="vla-h1">Video to Video API</h1>
      <p>
        Restyle or transform a clip you already have. On VidsLab, video to video runs on 16 models, from $0.01334 per second on Seed Audio 1.5 Translate. One API key and one endpoint cover all of them, and a failed generation costs nothing.
      </p>
      <h2>Models for video to video</h2>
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
              <a href="/models/bytedance/seed-audio-1.5-translate">Seed Audio 1.5 Translate</a>
            </th>
            <td>ByteDance</td>
            <td>$0.01334 per second</td>
            <td>
              ByteDance's video dubbing. Send a video where people speak English or Chinese and pick one of 30 languages: you get the same video back spoken in that language, in the speakers' own voices and timed to the original, plus the new sound on its own. The picture is not changed. You pay per second of video.
            </td>
          </tr>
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
              <a href="/models/kuaishou/kling-4.0">Kling 4.0</a>
            </th>
            <td>Kuaishou</td>
            <td>$0.08 per second</td>
            <td>Generates video from text, an image. 720p to 1080p. 3 to 30 s. native audio</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/alibaba/wan-2.7">Wan 2.7</a>
            </th>
            <td>Alibaba</td>
            <td>$0.09 per second</td>
            <td>
              Alibaba's Wan 2.7: text to video, image to video, first and last frames, video to video and reference to video, up to 1080p.
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/alibaba/wan-2.7-videoedit">Wan 2.7 Video Edit</a>
            </th>
            <td>Alibaba</td>
            <td>$0.09 per second</td>
            <td>Alibaba's Wan 2.7 Video Edit: video to video, up to 1080p.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/black-forest-labs/flux-3-video">Flux 3 Video</a>
            </th>
            <td>Black Forest Labs</td>
            <td>$0.06 per second</td>
            <td>Black Forest Labs's Flux 3 Video: text to video and image to video, up to fhd, with sound.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/kuaishou/kling-2.6-motion-control">Kling 2.6 Motion Control</a>
            </th>
            <td>Kuaishou</td>
            <td>$0.07 per second</td>
            <td>Kuaishou's Kling 2.6 Motion Control: video to video, up to 1080p.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/kuaishou/kling-3.0-motion-control">Kling 3.0 Motion Control</a>
            </th>
            <td>Kuaishou</td>
            <td>$0.13 per second</td>
            <td>Kuaishou's Kling 3.0 Motion Control: video to video, up to 1080p.</td>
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
              <a href="/models/minimax/minimax-h3">MiniMax H3</a>
            </th>
            <td>MiniMax</td>
            <td>$0.045 per second</td>
            <td>
              MiniMax's MiniMax H3: text to video, image to video, first and last frames and reference to video, up to 2K, with sound.
            </td>
          </tr>
        </tbody>
      </table>
      <h2>What the catalogue accepts</h2>
      <p>
        Between them, these models accept resolutions from 480p to 768p, clips up to 360 seconds, up to 50 reference images, native audio on the models that declare it. Each model's page lists the exact values it takes and the rate for each option, so check the model you pick rather than the group.
      </p>
      <h2>How video to video works on VidsLab</h2>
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
        {"The cheapest three in this group are Seed Audio 1.5 Translate at $0.01334 per second, Wan 4 Preview at $0.025 per second, MiniMax H3 at $0.045 per second. Price is not the whole decision: check the resolution, the clip length and whether the model takes the input you have. The "}
        <a href="https://docs.vidslab.ai/price-it-first">pricing guide</a>
        {" shows how to compare two models on the same request."}
      </p>
      <h2>Frequently asked questions</h2>
      <h3>How much does Video to Video cost on VidsLab?</h3>
      <p>
        Video to Video runs on 16 models here. The lowest rate is $0.01334 per second, on Seed Audio 1.5 Translate. Every model's own page lists its options and what each option costs, and POST /v1/estimate prices a request with your exact settings before you submit it.
      </p>
      <h3>Which model should I use for video to video?</h3>
      <p>
        Pick the cheapest model whose limits cover your input. Across this group the catalogue accepts resolutions from 480p to 768p, clips up to 360 seconds, up to 50 reference images, native audio on the models that declare it. The table above lists every model with its starting rate, its maker and what it does; open a model's page for its full options and inputs.
      </p>
      <h3>What do I send to run video to video?</h3>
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
