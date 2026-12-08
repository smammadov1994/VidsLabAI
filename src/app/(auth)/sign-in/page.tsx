import { pageMetadata } from "@/lib/site-metadata";
import { SignInCard } from "@/components/auth/sign-in-card";

export const metadata = pageMetadata({
  title: "Sign in · VidsLab",
  path: "/sign-in",
  ogTitle: "VidsLab: one API key for every image, video and audio model",
  ogDescription: "One API for every top video, image and audio model, each at the lowest price. Failed calls cost nothing.",
  robots: "noindex",
});

/*
 * /sign-in and /sign-in?mode=up (live: auth/sign-in.html + auth/sign-in.js). A look-alike only: no sign-in happens from
 * this page; see src/components/auth/auth-handlers.ts for where real auth plugs in.
 */
export default function SignInPage() {
  return (
    <div className="page">
      <header className="top">
        {/* A plain link on purpose: / is another root layout, so it is a full page load either way, as on the live site. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="brand" href="/" data-testid="sign-in-home-brand">
          <img src="/logo/vidslab-mark-32.png" srcSet="/logo/vidslab-mark-32.png 1x, /logo/vidslab-mark-64.png 2x, /logo/vidslab-mark-96.png 3x" width="22" height="22" alt="" aria-hidden="true" draggable="false" />
          <span className="word">VidsLab</span>
        </a>
        {/* Always empty and hidden on the live page (sign-in.css: .toggle { display: none }). */}
        <div className="toggle hidden" id="toggle" role="group" aria-label="Sign in" />
      </header>
      <main className="center">
        <SignInCard />
      </main>
    </div>
  );
}
