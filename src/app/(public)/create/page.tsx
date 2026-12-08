import { pageMetadata } from "@/lib/site-metadata";
import { PublicShell } from "@/components/site/public-shell";

export const metadata = pageMetadata({
  "title": "AI Video, Image and Audio APIs by Job — 100 models · VidsLab",
  "description": "Every job the VidsLab API does, and the models behind each one: text to video, image to video, video to video, first and last frame, video with audio, text to image, image editing, text to speech, music generation, video upscaling. One key, one endpoint, failed generations free.",
  "path": "/create",
  "ogTitle": "VidsLab: AI Video, Image and Audio APIs by Job — 100 models",
  "ogDescription": "Every job the VidsLab API does, and the models behind each one: text to video, image to video, video to video, first and last frame, video with audio, text to image, image editing, text to speech, music generation, video upscaling. One key, one endpoint, failed generations free."
});

export default function CreatePage() {
  return (
    <PublicShell path="/create">
    <article>
      <h1 className="vla-h1">What you can make with one VidsLab key</h1>
      <p>
        The VidsLab API covers 10 jobs across 100 models: text to video, image to video, video editing, video with sound, stills, image editing, speech, music and upscaling. One key, one request shape, and every model priced per option.
      </p>
      <h2>Jobs</h2>
      <table className="vla-table">
        <thead>
          <tr>
            <th scope="col">Job</th>
            <th scope="col">Models</th>
            <th scope="col">From (USD)</th>
            <th scope="col">What it does</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">
              <a href="/create/text-to-video">Text to Video</a>
            </th>
            <td>41</td>
            <td>$0.015 per second</td>
            <td>Turn a written prompt into a clip.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/create/image-to-video">Image to Video</a>
            </th>
            <td>54</td>
            <td>$0.015 per second</td>
            <td>Animate a still image into video.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/create/video-to-video">Video to Video</a>
            </th>
            <td>16</td>
            <td>$0.01334 per second</td>
            <td>Restyle or transform a clip you already have.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/create/first-and-last-frame">First and Last Frame</a>
            </th>
            <td>24</td>
            <td>$0.019 per second</td>
            <td>Set the opening frame and the closing frame, and generate the motion between them.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/create/video-with-audio">Video with Audio</a>
            </th>
            <td>16</td>
            <td>$0.02 per second</td>
            <td>Generate the picture and the sound in the same pass.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/create/text-to-image">Text to Image</a>
            </th>
            <td>37</td>
            <td>$0.01 per image</td>
            <td>Generate a still image from a prompt.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/create/image-editing">Image Editing</a>
            </th>
            <td>36</td>
            <td>$0.01 per image</td>
            <td>Edit an image you supply, with reference images for the subject, the product or the style.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/create/text-to-speech">Text to Speech</a>
            </th>
            <td>3</td>
            <td>$0.005 per second</td>
            <td>Turn written text into spoken audio you can direct.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/create/music">Music Generation</a>
            </th>
            <td>2</td>
            <td>$0.0018 per second</td>
            <td>Generate a song or a piece of music from a prompt.</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="/create/upscaling">Video Upscaling</a>
            </th>
            <td>1</td>
            <td>$0.08 per second</td>
            <td>Raise the resolution of a clip you already have.</td>
          </tr>
        </tbody>
      </table>
      <h2>One endpoint for all of them</h2>
      <p>
        {"Every job runs through "}
        <code>POST /v1/generations</code>
        {". Send the model id and the inputs, then read "}
        <code>{"GET /v1/generations/{id}"}</code>
        {" for the status and the output links. The same key and the same shape work for a clip, a still, a voice-over or a song, so moving from one job to another does not mean a second integration."}
      </p>
      <p>
        {"Prepay a balance and spend it on whichever models you like; a failed generation costs nothing. To see what a specific request would cost, use "}
        <code>POST /v1/estimate</code>
        , which is free and needs no key.
      </p>
      <h2>How each job is priced</h2>
      <p>
        Every rate in the table above is the cheapest priced option for the model it names, in US dollars, in the model's own billing unit. A video job is usually billed per second of output, an image job per image, and a music job per completed track. The full option list for a model, including higher resolutions and audio variants, is on that model's own page.
      </p>
      <h2>One balance, every job</h2>
      <p>
        Credit is a single prepaid balance, not a separate allowance per job. Spend it on a clip, a still, a voice-over and a song in the same week. Moving between jobs needs no new integration, key or price list, which is what makes a short experiment cheap: quote a request, run one generation, look at the result, and only then decide on a volume.
      </p>
      <p>
        <a href="/models">Every model</a>
        {" · "}
        <a href="/pricing">All rates</a>
        {" · "}
        <a href="/alternatives">Compare with other providers</a>
        {" · "}
        <a href="/api-keys">Get an API key</a>
      </p>
    </article>
    </PublicShell>
  );
}
