"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { PILL_PROMPT } from "@/lib/pricing";
import { IconCopy, IconTick } from "./icons";

const AGENTS = ["claude", "cursor", "codex", "chatgpt"];
// Signed out, the copied line offers sign-up and comes back to /welcome, then /pricing (agent-step.js VLAGENT.hint).
const SIGN_UP = `/sign-in?mode=up&next=${encodeURIComponent(`/welcome?next=${encodeURIComponent("/pricing")}`)}`;

let toastTimer: ReturnType<typeof setTimeout> | undefined;
/** The shell's plain toast (shell.js toast): one .vla-toast on <body>, gone after 2.6s. */
function toast(msg: string) {
  let el = document.querySelector<HTMLElement>(".vla-toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "vla-toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.removeAttribute("data-tone");
  el.hidden = false;
  clearTimeout(toastTimer);
  const shown = el;
  toastTimer = setTimeout(() => (shown.hidden = true), 2600);
}

/**
 * The Copy prompt pill: hovered or focused it shows the prompt; pressed it copies it, and the pill turns into the
 * copied line ("Copied. Sign up to get your API key ..."), in its place. Focus moves to that line's link.
 */
export function CopyPrompt() {
  const [copied, setCopied] = useState(false);
  const link = useRef<HTMLAnchorElement>(null);
  const focusLink = useRef(false);

  // A keyboard keeps its place: when the pill had focus, the copied line's link takes it.
  useLayoutEffect(() => {
    if (copied && focusLink.current) {
      focusLink.current = false;
      link.current?.focus({ preventScroll: true });
    }
  }, [copied]);

  async function copy(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    const hadFocus = document.activeElement === e.currentTarget;
    try {
      await navigator.clipboard.writeText(PILL_PROMPT);
    } catch {
      toast("Copy did not work. Select the text and copy it.");
      return;
    }
    focusLink.current = hadFocus;
    setCopied(true);
  }

  return (
    <>
      <button type="button" className="vlpr-cp" data-copy-prompt="add" aria-label="Copy a prompt that sets up your agent with VidsLab" hidden={copied} onClick={copy}>
        <span className="vlpr-cp__icons" aria-hidden="true">
          {AGENTS.map((a) => (
            <img key={a} src={`/landing/media/agent-${a}.png`} alt="" width="28" height="28" decoding="async" draggable={false} />
          ))}
        </span>
        <span className="vlpr-cp__text" aria-hidden="true">
          {PILL_PROMPT}
        </span>
        <span className="vlpr-cp__go">
          <span className="vlpr-cp__label">Copy prompt</span>
          <span className="vlpr-cp__ico">
            <IconCopy />
          </span>
          <span className="vlpr-cp__ok">
            <IconTick />
          </span>
        </span>
      </button>
      <p className={`vlpr-cp-hint${copied ? " is-swapped" : ""}`} data-copy-prompt-hint="" role="status" aria-live="polite" hidden={!copied}>
        {copied ? (
          <>
            {"Copied. "}
            <a ref={link} className="vla-link" href={SIGN_UP}>
              Sign up
            </a>
            {" to get your API key for VIDSLAB_API_KEY."}
          </>
        ) : null}
      </p>
    </>
  );
}
