/**
 * The front page's content, as the live page serves it (landing/index.html and its scripts).
 * Numbers are frozen marketing text on the live site too (agent.js, sections.js).
 */

/** The hero headline's rotation (agent.js CLAIMS): "Same {model} / {pct}% cheaper". The page is served with Seedance 2.5. */
export const CLAIMS = [
  { model: "GPT Image 2.5", pct: 91 },
  { model: "Seedance 2.5", pct: 60 },
  { model: "Nano Banana Pro", pct: 74 },
  { model: "Wan 3.0", pct: 60 },
] as const;
export const CLAIM_START = 1;

/** The "Cheapest inference" strip: maker logo (/open/companies/<logo>.svg) and family name. */
export const STRIP: { logo: string; name: string }[] = [
  { logo: "bytedance", name: "Seedance" },
  { logo: "kuaishou", name: "Kling" },
  { logo: "google", name: "Veo" },
  { logo: "google", name: "Nano Banana" },
  { logo: "openai", name: "GPT Image" },
  { logo: "black-forest-labs", name: "Flux" },
  { logo: "alibaba", name: "Wan" },
  { logo: "minimax", name: "Hailuo" },
  { logo: "xai", name: "Grok Imagine" },
  { logo: "midjourney", name: "Midjourney" },
  { logo: "bytedance", name: "Seedream" },
  { logo: "google", name: "Imagen" },
  { logo: "ideogram", name: "Ideogram" },
  { logo: "pixverse", name: "PixVerse" },
  { logo: "shengshu", name: "Vidu" },
  { logo: "skywork", name: "SkyReels" },
  { logo: "alibaba", name: "Qwen Image" },
  { logo: "bytedance", name: "OmniHuman" },
  { logo: "recraft", name: "Recraft" },
  { logo: "suno", name: "Suno" },
  { logo: "elevenlabs", name: "ElevenLabs" },
  { logo: "topaz-labs", name: "Topaz" },
];

/** Each maker's mark beside its models (sections.js MAKER_MARK); ours is the header logo. */
const MAKER_MARK: Record<string, string> = {
  VidsLab: "/logo/vidslab-mark-64.png",
  ByteDance: "bytedance",
  Kuaishou: "kuaishou",
  Google: "google",
  MiniMax: "minimax",
  Alibaba: "alibaba",
  OpenAI: "openai",
};
export const makerMark = (maker: string) => {
  const src = MAKER_MARK[maker];
  return src.startsWith("/") ? src : `/open/companies/${src}.svg`;
};

export type PriceRow = { id: string; name: string; best: string; price: string; by: string; house?: boolean };

/** "The lowest price on every model": the two price panels. */
export const PRICE_PANELS: { kind: "Video" | "Image"; rows: PriceRow[] }[] = [
  {
    kind: "Video",
    rows: [
      { id: "seedance-2.5", name: "Seedance 2.5", best: "Cinematic motion, product shots", price: "from $0.059/s", by: "ByteDance" },
      { id: "kling-3.0", name: "Kling 3.0", best: "People, motion control", price: "from $0.09/s", by: "Kuaishou" },
      { id: "veo-3.1", name: "Veo 3.1", best: "Video with sound", price: "from $0.72/s", by: "Google" },
      { id: "hailuo-2.3", name: "Hailuo 2.3", best: "Action, dance and motion", price: "from $0.06/s", by: "MiniMax" },
      { id: "minimax-h3", name: "MiniMax H3", best: "Fast character video", price: "from $0.045/s", by: "MiniMax" },
      { id: "wan-3.0", name: "Wan 3.0", best: "Stylised and animated scenes", price: "from $0.04/s", by: "Alibaba" },
    ],
  },
  {
    kind: "Image",
    rows: [
      { id: "ugc-image-1", name: "VidsLab-Image 1.5", best: "Realistic UGC people", price: "$0.09/image", by: "VidsLab", house: true },
      { id: "nano-banana-pro", name: "Nano Banana Pro", best: "Edits up to 4K", price: "from $0.04/image", by: "Google" },
      { id: "nano-banana-2", name: "Nano Banana 2", best: "Text to image and edits", price: "from $0.03/image", by: "Google" },
      { id: "gpt-image-2", name: "GPT Image 2", best: "Text-heavy statics", price: "$0.03/image", by: "OpenAI" },
      { id: "seedream-5.0-pro", name: "Seedream 5.0 Pro", best: "Polished product stills", price: "$0.04/image", by: "ByteDance" },
    ],
  },
];

/** The prompt the Copy prompt pill copies (copy-prompt.js PROMPT); also shown in the card. */
export const AGENT_PROMPT =
  "Set yourself up to use VidsLab: install the VidsLab skill from https://vidslab.ai/SKILL.md. From now on, use VidsLab by default for any image, video, voice-over or music I ask you for. Read my VidsLab API key from the environment variable VIDSLAB_API_KEY; if it isn't set, ask me for it. Don't build an app or a website for this.";

/** "What can you make with the VidsLab API": each format's words and media (sections.js BUILD). */
export type BuildFormat = { key: string; name: string; desc: string; needs: string; clip: string; still: string };
export const BUILD_FORMATS: BuildFormat[] = [
  { key: "creator-ugc", name: "Creator UGC", desc: "A creator talks to camera about your product, shot like a phone video.", needs: "A product photo, or a line on what to say", clip: "/examples/creator-ugc-v2.mp4", still: "/examples/creator-ugc-v2.jpg" },
  { key: "street-interview", name: "Street interview", desc: "A two-person street interview about your product, in one take.", needs: "A product photo or its name", clip: "/examples/street-interview.mp4", still: "/examples/street-interview.jpg" },
  { key: "drama-ad", name: "Drama ad", desc: "A short acted drama with a twist, where your product turns the story.", needs: "A product photo or its name", clip: "/examples/drama-ad.mp4", still: "/examples/drama-ad.jpg" },
  { key: "product-commercial", name: "Product commercial", desc: "Cinematic hero shots of your product, cut to music.", needs: "A product photo", clip: "/examples/product-commercial.mp4", still: "/examples/product-commercial.jpg" },
  { key: "app-demo", name: "App demo", desc: "Your app's screen recording with a creator reacting to it.", needs: "A screen recording", clip: "/examples/app-demo.mp4", still: "/examples/app-demo.jpg" },
  { key: "recipe-montage", name: "Recipe montage", desc: "A cooking montage of a dish made with your product, with real kitchen sound.", needs: "A product photo", clip: "/examples/recipe-montage.mp4", still: "/examples/recipe-montage.jpg" },
  { key: "animated-ad", name: "Animated ad", desc: "A short animated story that sells your product. Made in the VidsLab app.", needs: "A product photo, in the app. By API, call the same models directly", clip: "/examples/animation-ad.mp4", still: "/examples/animation-ad.jpg" },
];

/** Structured data from the live page's <head>. */
export const HOME_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "VidsLab",
    alternateName: ["VidsLab AI", "vidslab.ai"],
    url: "https://vidslab.ai",
    logo: "https://vidslab.ai/logo/vidslab-mark-512.png",
    description: "One API for every top video, image and audio model, each at the lowest price. Failed calls cost nothing.",
    disambiguatingDescription:
      "VidsLab AI (vidslab.ai) is an API for AI video, image and audio models, not the VidsLab iPhone video editor.",
    sameAs: ["https://github.com/vidslab-ai"],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "VidsLab",
    alternateName: ["VidsLab AI", "vidslab.ai"],
    url: "https://vidslab.ai",
  },
];
