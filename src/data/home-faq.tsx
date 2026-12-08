import Link from "next/link";
import type { ReactNode } from "react";

/** The front page FAQ, as served. The first item is open on load. */
export const HOME_FAQ: { q: string; a: ReactNode; open?: boolean }[] = [
  {
    q: "What is VidsLab?",
    open: true,
    a: "One API key for every top video, image and audio model. Each model is at the lowest price. You pay the listed price per second or per image; a run a backup has to finish can cost more, never more than was held when it started. Your agent can also call our ready-made ad formats.",
  },
  {
    q: "Which models can I use?",
    a: (
      <>
        {"More than 130, from 21 makers, including Seedance 2.5, Kling 3.0, Veo 3.1 and Wan 3.0 for video, Nano Banana Pro and GPT Image 2 for images, and ElevenLabs for voice. See "}
        <Link href="/models">all models</Link>.
      </>
    ),
  },
  {
    q: "How does billing work?",
    a: (
      <>
        {"Add credit with a card, "}
        <span data-price="">from $10</span>
        {". "}
        <span data-price="">100 credits are $1</span>
        {". A request holds its quoted price while it runs, a success is charged and a failure costs nothing. Turn on auto top-up so you never run dry."}
      </>
    ),
  },
  {
    q: "Can my agent use VidsLab?",
    a: (
      <>
        {"Yes. Give Claude Code, Cursor, Codex or any agent your API key and the VidsLab agent skill: it calls the API for you. See the "}
        <a href="https://docs.vidslab.ai/agent-skill" target="_blank" rel="noopener" data-docs-site="">
          agent docs
        </a>
        .
      </>
    ),
  },
  {
    q: "What are formats?",
    a: "Proven ad formats, like a talking head or a street interview, that you call by API. Our agent makes the video in the background and returns it when it is done.",
  },
  {
    q: "Who owns what I make?",
    a: (
      <>
        {"You do. You keep the rights in what you bring, and any rights we have in what you make are yours, as our "}
        <a href="/terms">Terms</a>
        {" say."}
      </>
    ),
  },
];
