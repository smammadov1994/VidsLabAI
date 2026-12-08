import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = {
  ...pageMetadata({
    "title": "Text to Image API — 37 models from $0.01/image · VidsLab",
    "description": "Text to Image on the VidsLab API: 37 models, from $0.01 per image. One key, one endpoint, and failed generations cost nothing.",
    "path": "/create/text-to-image",
    "ogTitle": "VidsLab: Text to Image API — 37 models from $0.01/image",
    "ogDescription": "Text to Image on the VidsLab API: 37 models, from $0.01 per image. One key, one endpoint, and failed generations cost nothing."
  }),
};

export default function CreateTextToImagePage() {
  return (
    <PublicShell path="/create/text-to-image">
    <article>
      <h1 className="vla-h1">Text to Image API</h1>
      <p>
        Generate a still image from a prompt. On VidsLab, text to image runs on 37 models, from $0.01 per image on Flux 3 Klein. One API key and one endpoint cover all of them, and a failed generation costs nothing.
      </p>
      <h2>Models for text to image</h2>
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
              <a href="/models/vidslab/ugc-image-1">VidsLab-Image 1.5</a>
            </th>
            <td>VidsLab</td>
            <td>$0.09 per image</td>
            <td>Our own model for realistic phone-shot UGC people.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/bytedance/seedream-5.5">Seedream 5.5</a>
            </th>
            <td>ByteDance</td>
            <td>$0.0192 per image</td>
            <td>
              ByteDance's Seedream 5.5: cartoons, animation and 3D-animated characters, and editing a picture you send, with up to 10 input pictures, up to 2K.
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/google/nano-banana-pro">Nano Banana Pro</a>
            </th>
            <td>Google</td>
            <td>$0.04 per image</td>
            <td>Generates and edits images. up to 4K. up to 4 per request</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/google/nano-banana-2">Nano Banana 2</a>
            </th>
            <td>Google</td>
            <td>$0.03 per image</td>
            <td>Google's Nano Banana 2: text to image and image editing, up to 4K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/openai/gpt-image-2">GPT Image 2</a>
            </th>
            <td>OpenAI</td>
            <td>$0.03 per image</td>
            <td>OpenAI's GPT Image 2: text to image and image editing, up to 4K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/google/nano-banana">Nano Banana</a>
            </th>
            <td>Google</td>
            <td>$0.03 per image</td>
            <td>Fast, low-cost image generation and conversational editing. Keeps a subject consistent across a series of edits.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/bytedance/seedream-4.5">Seedream 4.5</a>
            </th>
            <td>ByteDance</td>
            <td>$0.04 per image</td>
            <td>ByteDance's image model. Sharp 2K and 4K output, strong typography and reference-guided edits.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/bytedance/seedream-5.0-pro">Seedream 5.0 Pro</a>
            </th>
            <td>ByteDance</td>
            <td>$0.04 per image</td>
            <td>ByteDance's Seedream 5.0 Pro: text to image and image editing, up to 2K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/black-forest-labs/flux-2-pro">Flux 2 Pro</a>
            </th>
            <td>Black Forest Labs</td>
            <td>$0.03 per image</td>
            <td>Black Forest Labs' production model. Photoreal detail, reliable hands and faces, and multi-reference editing.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/midjourney/midjourney-v7">Midjourney V7</a>
            </th>
            <td>Midjourney</td>
            <td>$0.06 per image</td>
            <td>Midjourney's distinctive aesthetic, from a prompt or a reference image.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/alibaba/qwen-image-2.0">Qwen Image 2.0</a>
            </th>
            <td>Alibaba</td>
            <td>$0.03 per image</td>
            <td>Alibaba's Qwen Image 2.0: text to image and image editing, up to 2K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/alibaba/qwen-image-2.0-pro">Qwen Image 2.0 Pro</a>
            </th>
            <td>Alibaba</td>
            <td>$0.07 per image</td>
            <td>Alibaba's Qwen Image 2.0 Pro: text to image and image editing, up to 2K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/alibaba/qwen-image-3.0">Qwen Image 3.0</a>
            </th>
            <td>Alibaba</td>
            <td>$0.03 per image</td>
            <td>Alibaba's Qwen Image 3.0: text to image and image editing, up to 2K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/alibaba/qwen-image-3.0-pro">Qwen Image 3.0 Pro</a>
            </th>
            <td>Alibaba</td>
            <td>$0.04 per image</td>
            <td>Alibaba's Qwen Image 3.0 Pro: text to image and image editing, up to 2K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/alibaba/wan-2.7-image">Wan 2.7 Image</a>
            </th>
            <td>Alibaba</td>
            <td>$0.03 per image</td>
            <td>Alibaba's Wan 2.7 Image: text to image and image editing.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/alibaba/wan-2.7-image-pro">Wan 2.7 Image Pro</a>
            </th>
            <td>Alibaba</td>
            <td>$0.07 per image</td>
            <td>Alibaba's Wan 2.7 Image Pro: text to image and image editing, up to 4K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/alibaba/z-image-turbo">Z Image Turbo</a>
            </th>
            <td>Alibaba</td>
            <td>$0.02 per image</td>
            <td>Alibaba's Z Image Turbo: text to image, up to 2K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/black-forest-labs/flux-2-flex">Flux 2 Flex</a>
            </th>
            <td>Black Forest Labs</td>
            <td>$0.05 per image</td>
            <td>Black Forest Labs's Flux 2 Flex: text to image and image editing, up to 4MP.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/black-forest-labs/flux-2-max">Flux 2 Max</a>
            </th>
            <td>Black Forest Labs</td>
            <td>$0.07 per image</td>
            <td>Black Forest Labs's Flux 2 Max: text to image and image editing, up to 4MP.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/black-forest-labs/flux-3">Flux 3</a>
            </th>
            <td>Black Forest Labs</td>
            <td>$0.05 per image</td>
            <td>Black Forest Labs's Flux 3: text to image and image editing, up to 4K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/black-forest-labs/flux-3-klein">Flux 3 Klein</a>
            </th>
            <td>Black Forest Labs</td>
            <td>$0.01 per image</td>
            <td>Black Forest Labs's Flux 3 Klein: text to image and image editing, up to 4K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/black-forest-labs/flux-kontext-pro">Flux Kontext Pro</a>
            </th>
            <td>Black Forest Labs</td>
            <td>$0.04 per image</td>
            <td>Black Forest Labs's Flux Kontext Pro: text to image and image editing.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/bytedance/seedream-4.0">Seedream 4.0</a>
            </th>
            <td>ByteDance</td>
            <td>$0.029 per image</td>
            <td>ByteDance's Seedream 4.0: text to image and image editing, up to 4K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/bytedance/seedream-5.0-flash">Seedream 5.0 Flash</a>
            </th>
            <td>ByteDance</td>
            <td>$0.02 per image</td>
            <td>ByteDance's Seedream 5.0 Flash: text to image and image editing, up to 2K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/bytedance/seedream-5.0-lite">Seedream 5.0 Lite</a>
            </th>
            <td>ByteDance</td>
            <td>$0.04 per image</td>
            <td>ByteDance's Seedream 5.0 Lite: text to image and image editing, at 4K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/google/nano-banana-2-lite">Nano Banana 2 Lite</a>
            </th>
            <td>Google</td>
            <td>$0.02 per image</td>
            <td>Google's Nano Banana 2 Lite: text to image and image editing, up to 1K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/google/nano-banana-2.1">Nano Banana 2.1</a>
            </th>
            <td>Google</td>
            <td>$0.03 per image</td>
            <td>Google's Nano Banana 2.1: text to image and image editing, up to 4K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/microsoft/mai-image-2.6">MAI Image 2.6</a>
            </th>
            <td>Microsoft</td>
            <td>$0.04 per image</td>
            <td>Microsoft's MAI Image 2.6: text to image and image editing, up to 2K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/microsoft/mai-image-2.6-flash">MAI Image 2.6 Flash</a>
            </th>
            <td>Microsoft</td>
            <td>$0.02 per image</td>
            <td>Microsoft's MAI Image 2.6 Flash: text to image and image editing, up to 2K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/openai/gpt-image-1">GPT Image 1</a>
            </th>
            <td>OpenAI</td>
            <td>$0.02 per image</td>
            <td>OpenAI's GPT Image 1: text to image and image editing.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/openai/gpt-image-2.5-flare">GPT Image 2.5 Flare</a>
            </th>
            <td>OpenAI</td>
            <td>$0.02 per image</td>
            <td>
              OpenAI's GPT Image 2.5 Flare, the fast everyday variant: text to image and image editing with up to 16 reference images, at 1K, 2K or 4K in seven aspect ratios.
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/openai/gpt-image-2.5-sunburst">GPT Image 2.5 Sunburst</a>
            </th>
            <td>OpenAI</td>
            <td>$0.02 per image</td>
            <td>
              OpenAI's GPT Image 2.5 Sunburst, the detail-first variant: text to image and image editing with up to 16 reference images, at 1K, 2K or 4K in seven aspect ratios.
            </td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/tencent/hunyuan-image-3.5-preview">Hunyuan Image 3.5 Preview</a>
            </th>
            <td>Tencent</td>
            <td>$0.03 per image</td>
            <td>Tencent's Hunyuan Image 3.5 Preview: text to image and image editing, up to 4K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/xai/grok-imagine-image">Grok Imagine Image</a>
            </th>
            <td>xAI</td>
            <td>$0.02 per image</td>
            <td>xAI's Grok Imagine Image: text to image and image editing, up to 2K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/xai/grok-imagine-image-2.0">Grok Imagine Image 2.0</a>
            </th>
            <td>xAI</td>
            <td>$0.02 per image</td>
            <td>xAI's Grok Imagine Image 2.0: text to image and image editing, up to 2K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/xai/grok-imagine-image-2.0-quality">Grok Imagine Image 2.0 Quality</a>
            </th>
            <td>xAI</td>
            <td>$0.05 per image</td>
            <td>xAI's Grok Imagine Image Quality: text to image and image editing, up to 2K.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/models/xai/grok-imagine-1.5-edit">Grok Imagine 1.5 Edit</a>
            </th>
            <td>xAI</td>
            <td>$0.02 per image</td>
            <td>xAI's Grok Imagine 1.5 Edit: instruction-based image editing.</td>
          </tr>
        </tbody>
      </table>
      <h2>What the catalogue accepts</h2>
      <p>
        Between them, these models accept resolutions from 1k to 768sq, up to 16 reference images, no audio track. Each model's page lists the exact values it takes and the rate for each option, so check the model you pick rather than the group.
      </p>
      <h2>How text to image works on VidsLab</h2>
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
        {"The cheapest three in this group are Flux 3 Klein at $0.01 per image, Seedream 5.5 at $0.0192 per image, Z Image Turbo at $0.02 per image. Price is not the whole decision: check the resolution, the clip length and whether the model takes the input you have. The "}
        <a href="https://docs.vidslab.ai/price-it-first">pricing guide</a>
        {" shows how to compare two models on the same request."}
      </p>
      <h2>Frequently asked questions</h2>
      <h3>How much does Text to Image cost on VidsLab?</h3>
      <p>
        Text to Image runs on 37 models here. The lowest rate is $0.01 per image, on Flux 3 Klein. Every model's own page lists its options and what each option costs, and POST /v1/estimate prices a request with your exact settings before you submit it.
      </p>
      <h3>Which model should I use for text to image?</h3>
      <p>
        Pick the cheapest model whose limits cover your input. Across this group the catalogue accepts resolutions from 1k to 768sq, up to 16 reference images, no audio track. The table above lists every model with its starting rate, its maker and what it does; open a model's page for its full options and inputs.
      </p>
      <h3>What do I send to run text to image?</h3>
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
