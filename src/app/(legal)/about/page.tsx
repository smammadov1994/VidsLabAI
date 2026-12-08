import { pageMetadata } from "@/lib/site-metadata";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata = pageMetadata({
  "title": "About · VidsLab",
  "description": "VidsLab is one API for every top image, video and audio model.",
  "path": "/about",
  "ogTitle": "VidsLab: About",
  "ogDescription": "VidsLab is one API for every top image, video and audio model.",
  "robots": "index, follow"
});

export default function AboutPage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="lg-main">
        <article className="lg-doc">
          <h1 id="about">About</h1>
          <p>
            VidsLab is one API and one key for every top image, video and audio model. Each request runs on the cheapest provider that can run it, and you pay only when it succeeds.
          </p>
          <p>
            <a href="/models">See the models</a>
            {" or "}
            <a href="https://docs.vidslab.ai" rel="noopener noreferrer" target="_blank">read the docs</a>
            .
          </p>
          <h2 id="models-and-authentication">Models and authentication</h2>
          <p>
            {"Every model, its options and its prices, as JSON. "}
            <code>GET /v1/models</code>
            {" needs no key. The price you see is the listed price. You pay the listed price; if a backup route has to finish a call it can cost more, but never more than was held on your balance when it started, and a failed run costs nothing. See "}
            <a href="https://docs.vidslab.ai/billing" rel="noopener noreferrer" target="_blank">Billing</a>
            .
          </p>
          <p>
            Generations need an API key, sent as a bearer token. Keep it on your server. The model list, status and price estimate need no key.
          </p>
          <h2 id="submit-a-generation">Submit a generation</h2>
          <p>
            {"Every model runs on the same endpoint, "}
            <code>POST /v1/generations</code>
            . Send the model's id and its inputs.
          </p>
          <p>
            <code>POST /v1/generations</code>
            {" answers at once with an id and the status "}
            <code>queued</code>
            . The work runs in the background: poll the id, then download the file. This is the whole flow.
          </p>
          <p>
            <code>{"GET /v1/generations/{id}"}</code>
            {" returns the generation. Add "}
            <code>?wait=60</code>
            {" and the call waits for up to 60 seconds, answering as soon as "}
            <code>status</code>
            {" is "}
            <code>succeeded</code>
            {" or "}
            <code>failed</code>
            ; call it again in a loop until it is. That one call is all you need to check a job: no other status endpoint, no sleep between calls. It is free and never counts against a rate limit.
          </p>
          <h2 id="price-it-first">Price it first</h2>
          <p>
            <code>POST /v1/generations/quote</code>
            {" takes the same body as a submit and answers with what it would cost. It is free: nothing is created and nothing is held. Quote the exact request, then pass the quote as "}
            <code>max_cost_usd</code>
            .
          </p>
          <p>
            The API is prepaid. You add credit, each generation reserves its price while it runs, and only a success is charged. Nothing is ever billed after the fact. Credits are shown in the dashboard, 100 credits to the dollar; the API speaks dollars.
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
