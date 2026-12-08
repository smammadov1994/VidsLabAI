import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Image to Video API — 54 models from $0.015/s · VidsLab",
    "description": "Image to Video on the VidsLab API: 54 models, from $0.015 per second. One key, one endpoint, and failed generations cost nothing.",
    "path": "/create/image-to-video",
    "ogTitle": "VidsLab: Image to Video API — 54 models from $0.015/s",
    "ogDescription": "Image to Video on the VidsLab API: 54 models, from $0.015 per second. One key, one endpoint, and failed generations cost nothing."
  }),
};

export default function CreateImageToVideoPage() {
  return (
    <PublicShell path="/create/image-to-video">
    <article>
      <h1 className="vla-h1">Image to Video API</h1>
      <p>
        Animate a still image into video. On VidsLab, image to video runs on 54 models, from $0.015 per second on Seedance 1.0 Pro Fast. One API key and one endpoint cover all of them, and a failed generation costs nothing.
      </p>
      <h2>Models for image to video</h2>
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
              <a href="/models/vidslab/vidslab-video-flash">VidsLab 1.5</a>
            </th>
            <td>VidsLab</td>
            <td>$0.04 per second</td>
            <td>
              Fast video generation from a prompt or start frame. Choose Talking Video for a spoken script and optional voice reference from any playable audio or video. One 10-second video in 16:9 or 9:16.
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
              <a href="/models/kuaishou/kling-4.0">Kling 4.0</a>
            </th>
            <td>Kuaishou</td>
            <td>$0.08 per second</td>
            <td>Generates video from text, an image. 720p to 1080p. 3 to 30 s. native audio</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/alibaba/wan-3.0">Wan 3.0</a>
            </th>
            <td>Alibaba</td>
            <td>$0.04 per second</td>
            <td>{"Generates video from text, an image, references. 480p to 1080p. 3 to 15 s. native audio & camera control"}</td>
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
              <a href="/models/alibaba/wan-2.6">Wan 2.6</a>
            </th>
            <td>Alibaba</td>
            <td>$0.07 per second</td>
            <td>Alibaba's video family. Solid motion at a low price, with optional audio and multi-shot prompts.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/minimax/hailuo-2.3">Hailuo 2.3</a>
            </th>
            <td>MiniMax</td>
            <td>$0.06 per second</td>
            <td>MiniMax's video model, known for dynamic action, dance and physical motion.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/alibaba/happyhorse-1.0">HappyHorse 1.0</a>
            </th>
            <td>Alibaba</td>
            <td>$0.17 per second</td>
            <td>Alibaba's HappyHorse 1.0: text to video, image to video, reference to video and video to video, up to 1080p.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/alibaba/happyhorse-1.1">HappyHorse 1.1</a>
            </th>
            <td>Alibaba</td>
            <td>$0.15 per second</td>
            <td>Alibaba's HappyHorse 1.1: text to video, image to video and reference to video, at 720p.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/alibaba/wan-2.5">Wan 2.5</a>
            </th>
            <td>Alibaba</td>
            <td>$0.05 per second</td>
            <td>Alibaba's Wan 2.5: text to video and image to video, up to 1080p, with sound.</td>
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
              <a href="/models/alibaba/wan-2.6-i2v">Wan 2.6 I2V</a>
            </th>
            <td>Alibaba</td>
            <td>$0.09 per second</td>
            <td>Alibaba's Wan 2.6 I2V: image to video, up to 1080p.</td>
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
              <a href="/models/alibaba/wan-2.7-r2v">Wan 2.7 R2V</a>
            </th>
            <td>Alibaba</td>
            <td>$0.09 per second</td>
            <td>Alibaba's Wan 2.7 R2V: reference to video, up to 1080p.</td>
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
              <a href="/models/google/gemini-omni-1.1-flash">Gemini Omni 1.1 Flash</a>
            </th>
            <td>Google</td>
            <td>$0.043 per second</td>
            <td>
              Google's Gemini Omni 1.1 Flash: text to video, image to video, first and last frames and reference to video, up to 1080p, with sound.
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
              <a href="/models/google/gemini-omni-flash-preview">Gemini Omni Flash Preview</a>
            </th>
            <td>Google</td>
            <td>$0.11 per second</td>
            <td>
              Google's Gemini Omni Flash Preview: text to video, image to video and reference to video, up to 720p. The model picks each clip's length (3 to 10 seconds); you pay per second of the clip it makes.
            </td>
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
              <a href="/models/kuaishou/kling-2.6-std">Kling 2.6 Standard</a>
            </th>
            <td>Kuaishou</td>
            <td>$0.05 per second</td>
            <td>Kuaishou's Kling 2.6 Standard: text to video and image to video, up to 720p.</td>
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
              <a href="/models/kuaishou/kling-o1">Kling O1</a>
            </th>
            <td>Kuaishou</td>
            <td>$0.09 per second</td>
            <td>Kuaishou's Kling O1: text to video, image to video and reference to video.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/minimax/hailuo-2.3-fast">Hailuo 2.3 Fast</a>
            </th>
            <td>MiniMax</td>
            <td>$0.04 per second</td>
            <td>MiniMax's Hailuo 2.3 Fast: image to video, up to 1080p.</td>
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
              <a href="/models/minimax/minimax-h3-max">MiniMax H3 Max</a>
            </th>
            <td>MiniMax</td>
            <td>$0.05 per second</td>
            <td>MiniMax's MiniMax H3 Max: text to video, image to video and reference to video, up to 1080p.</td>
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
          <tr>
            <th scope="row">
              <a href="/models/shengshu/vidu-q3">Vidu Q3</a>
            </th>
            <td>Shengshu</td>
            <td>$0.05 per second</td>
            <td>Shengshu's Vidu Q3: reference to video, up to 1080p.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/shengshu/vidu-q3-mix">Vidu Q3 Mix</a>
            </th>
            <td>Shengshu</td>
            <td>$0.13 per second</td>
            <td>Shengshu's Vidu Q3 Mix: reference to video, up to 1080p.</td>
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
              <a href="/models/shengshu/vidu-q4-preview">Vidu Q4 Preview</a>
            </th>
            <td>Shengshu</td>
            <td>$0.06 per second</td>
            <td>Shengshu's Vidu Q4 Preview: image to video and reference to video, up to 4K, with sound.</td>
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
          <tr>
            <th scope="row">
              <a href="/models/bytedance/seedance-1.5-pro">Seedance 1.5 Pro</a>
            </th>
            <td>ByteDance</td>
            <td>$0.03 per second</td>
            <td>High-motion cinematic video generation with synchronized sound effects and dialogue. 480p to 1080p</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/bytedance/seedance-1.0-pro-fast">Seedance 1.0 Pro Fast</a>
            </th>
            <td>ByteDance</td>
            <td>$0.015 per second</td>
            <td>Rapid storyboard and ad-hook video generation at high frame consistency. 480p to 1080p</td>
          </tr>
        </tbody>
      </table>
      <h2>What the catalogue accepts</h2>
      <p>
        Between them, these models accept resolutions from 480p to 540p, clips up to 45 seconds, up to 50 reference images, native audio on the models that declare it. Each model's page lists the exact values it takes and the rate for each option, so check the model you pick rather than the group.
      </p>
      <h2>How image to video works on VidsLab</h2>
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
        {"The cheapest three in this group are Seedance 1.0 Pro Fast at $0.015 per second, Gemini Omni 1.2 Flash at $0.019 per second, PixVerse V6 at $0.02 per second. Price is not the whole decision: check the resolution, the clip length and whether the model takes the input you have. The "}
        <a href="https://docs.vidslab.ai/price-it-first">pricing guide</a>
        {" shows how to compare two models on the same request."}
      </p>
      <h2>Frequently asked questions</h2>
      <h3>How much does Image to Video cost on VidsLab?</h3>
      <p>
        Image to Video runs on 54 models here. The lowest rate is $0.015 per second, on Seedance 1.0 Pro Fast. Every model's own page lists its options and what each option costs, and POST /v1/estimate prices a request with your exact settings before you submit it.
      </p>
      <h3>Which model should I use for image to video?</h3>
      <p>
        Pick the cheapest model whose limits cover your input. Across this group the catalogue accepts resolutions from 480p to 540p, clips up to 45 seconds, up to 50 reference images, native audio on the models that declare it. The table above lists every model with its starting rate, its maker and what it does; open a model's page for its full options and inputs.
      </p>
      <h3>What do I send to run image to video?</h3>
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
