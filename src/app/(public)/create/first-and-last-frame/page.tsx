import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "First and Last Frame API — 24 models from $0.019/s · VidsLab",
    "description": "First and Last Frame on the VidsLab API: 24 models, from $0.019 per second. One key, one endpoint, and failed generations cost nothing.",
    "path": "/create/first-and-last-frame",
    "ogTitle": "VidsLab: First and Last Frame API — 24 models from $0.019/s",
    "ogDescription": "First and Last Frame on the VidsLab API: 24 models, from $0.019 per second. One key, one endpoint, and failed generations cost nothing."
  }),
};

export default function CreateFirstAndLastFramePage() {
  return (
    <PublicShell path="/create/first-and-last-frame">
    <article>
      <h1 className="vla-h1">First and Last Frame API</h1>
      <p>
        Set the opening frame and the closing frame, and generate the motion between them. On VidsLab, first and last frame runs on 24 models, from $0.019 per second on Gemini Omni 1.2 Flash. One API key and one endpoint cover all of them, and a failed generation costs nothing.
      </p>
      <h2>Models for first and last frame</h2>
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
              <a href="/models/alibaba/wan-3.0-prime">Wan 3.0 Prime</a>
            </th>
            <td>Alibaba</td>
            <td>$0.07 per second</td>
            <td>
              Alibaba's Wan 3.0 Prime: text to video, image to video, first and last frames and reference to video, up to 1080p, with sound.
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
              <a href="/models/bytedance/seedance-2.0">Seedance 2.0</a>
            </th>
            <td>ByteDance</td>
            <td>$0.08 per second</td>
            <td>
              ByteDance's multi-shot video model. Holds characters and style across cuts, follows first and last frames, and accepts reference images.
            </td>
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
              <a href="/models/bytedance/seedance-2.0-face">Seedance 2.0 Face</a>
            </th>
            <td>ByteDance</td>
            <td>$0.13 per second</td>
            <td>
              ByteDance's Seedance 2.0 Face: text to video, image to video, first and last frames and reference to video, up to 1080p, with sound.
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/bytedance/seedance-2.0-fast">Seedance 2.0 Fast</a>
            </th>
            <td>ByteDance</td>
            <td>$0.05 per second</td>
            <td>
              ByteDance's Seedance 2.0 Fast: text to video, image to video, first and last frames and reference to video, up to 720p, with sound.
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/bytedance/seedance-2.0-fast-face">Seedance 2.0 Fast Face</a>
            </th>
            <td>ByteDance</td>
            <td>$0.10 per second</td>
            <td>
              ByteDance's Seedance 2.0 Fast Face: text to video, image to video, first and last frames and reference to video, up to 720p, with sound.
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/bytedance/seedance-2.0-mini">Seedance 2.0 Mini</a>
            </th>
            <td>ByteDance</td>
            <td>$0.03 per second</td>
            <td>
              ByteDance's Seedance 2.0 Mini: text to video, image to video, first and last frames and reference to video, up to 720p, with sound.
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/google/gemini-omni-1.2-flash">Gemini Omni 1.2 Flash</a>
            </th>
            <td>Google</td>
            <td>$0.019 per second</td>
            <td>
              Google's Gemini Omni 1.2 Flash: text to video, image to video, first and last frames and up to 10 reference images, 360p to 4K, 3 to 15 seconds, with native sound.
            </td>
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
              <a href="/models/shengshu/vidu-q3-pro">Vidu Q3 Pro</a>
            </th>
            <td>Shengshu</td>
            <td>$0.07 per second</td>
            <td>Shengshu's Vidu Q3 Pro: text to video, image to video and first and last frames, up to 1080p, with sound.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/shengshu/vidu-q3-turbo">Vidu Q3 Turbo</a>
            </th>
            <td>Shengshu</td>
            <td>$0.04 per second</td>
            <td>Shengshu's Vidu Q3 Turbo: text to video, image to video and first and last frames, up to 1080p, with sound.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/skywork/skyreels-v4-fast">SkyReels V4 Fast</a>
            </th>
            <td>Skywork</td>
            <td>$0.08 per second</td>
            <td>Skywork's SkyReels V4 Fast: text to video, image to video and first and last frames, up to 1080p.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/skywork/skyreels-v4-std">SkyReels V4 Standard</a>
            </th>
            <td>Skywork</td>
            <td>$0.11 per second</td>
            <td>Skywork's SkyReels V4 Standard: text to video, image to video and first and last frames, up to 1080p.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/xai/grok-imagine-video-1.5">Grok Imagine Video 1.5</a>
            </th>
            <td>xAI</td>
            <td>$0.04 per second</td>
            <td>
              xAI's Grok Imagine Video 1.5: text to video, image to video, first and last frames and reference to video, up to 1080p, with sound.
            </td>
          </tr>
        </tbody>
      </table>
      <h2>What the catalogue accepts</h2>
      <p>
        Between them, these models accept resolutions from 480p to 540p, clips up to 45 seconds, up to 50 reference images, native audio on the models that declare it. Each model's page lists the exact values it takes and the rate for each option, so check the model you pick rather than the group.
      </p>
      <h2>How first and last frame works on VidsLab</h2>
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
        {"The cheapest three in this group are Gemini Omni 1.2 Flash at $0.019 per second, PixVerse V6 at $0.02 per second, Wan 4 Preview at $0.025 per second. Price is not the whole decision: check the resolution, the clip length and whether the model takes the input you have. The "}
        <a href="https://docs.vidslab.ai/price-it-first">pricing guide</a>
        {" shows how to compare two models on the same request."}
      </p>
      <h2>Frequently asked questions</h2>
      <h3>How much does First and Last Frame cost on VidsLab?</h3>
      <p>
        First and Last Frame runs on 24 models here. The lowest rate is $0.019 per second, on Gemini Omni 1.2 Flash. Every model's own page lists its options and what each option costs, and POST /v1/estimate prices a request with your exact settings before you submit it.
      </p>
      <h3>Which model should I use for first and last frame?</h3>
      <p>
        Pick the cheapest model whose limits cover your input. Across this group the catalogue accepts resolutions from 480p to 540p, clips up to 45 seconds, up to 50 reference images, native audio on the models that declare it. The table above lists every model with its starting rate, its maker and what it does; open a model's page for its full options and inputs.
      </p>
      <h3>What do I send to run first and last frame?</h3>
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
