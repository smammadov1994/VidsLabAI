"use client";

import { useEffect, useRef, useState } from "react";
import { AGENT_PROMPT } from "@/data/home";

const LABEL = "Copy a prompt that sets up your agent with VidsLab";

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {}
  // A browser that refuses the clipboard API gets the old select-and-copy.
  try {
    const t = document.createElement("textarea");
    t.value = text;
    t.setAttribute("readonly", "");
    t.style.setProperty("position", "fixed");
    t.style.setProperty("left", "-9999px");
    document.body.appendChild(t);
    t.select();
    const ok = document.execCommand("copy");
    t.remove();
    return !!ok;
  } catch {
    return false;
  }
}

/**
 * The Copy prompt pill and the line that replaces it (landing/copy-prompt.js). A press copies the prompt, shows the
 * tick (.is-done) and tells a screen reader; once copied, the pill is hidden and the line under it offers sign-up for
 * the key (signed out, which is the only state the public page has here), with focus moved to its link if the pill
 * had it. The tick and the label reset after 1.8 s.
 */
export function CopyPrompt() {
  const pill = useRef<HTMLButtonElement>(null);
  const link = useRef<HTMLAnchorElement>(null);
  const [done, setDone] = useState(false);
  const [label, setLabel] = useState(LABEL);
  const [swapped, setSwapped] = useState(false);
  const [focusLink, setFocusLink] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (swapped && focusLink) link.current?.focus({ preventScroll: true });
  }, [swapped, focusLink]);

  async function onClick(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    const ok = await copy(AGENT_PROMPT);
    setLabel(ok ? "Copied. Paste it into your agent." : "Copy did not work. Select the prompt and copy it.");
    if (ok) {
      setDone(true);
      setSwapped(true);
      setFocusLink(document.activeElement === pill.current);
    }
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setDone(false);
      setLabel(LABEL);
    }, 1800);
  }

  return (
    <>
      <button
        ref={pill}
        type="button"
        className={done ? "vlpr-cp lp-cp is-done" : "vlpr-cp lp-cp"}
        data-copy-prompt="add"
        aria-label={label}
        hidden={swapped}
        onClick={onClick}
      >
        <span className="vlpr-cp__icons" aria-hidden="true">
          {["claude", "cursor", "codex", "chatgpt"].map((a) => (
            <img key={a} src={`/landing/media/agent-${a}.png`} alt="" width="28" height="28" decoding="async" draggable="false" />
          ))}
        </span>
        <span className="vlpr-cp__text" aria-hidden="true">
          {AGENT_PROMPT}
        </span>
        <span className="vlpr-cp__go">
          <span className="vlpr-cp__label">Copy prompt</span>
          <span className="vlpr-cp__ico">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <rect x="5.5" y="5.5" width="8" height="8" rx="2" />
              <path d="M10.5 5.5V4a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 4v5A1.5 1.5 0 0 0 4 10.5h1.5" />
            </svg>
          </span>
          <span className="vlpr-cp__ok">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M4 8.5l2.5 2.5L12 5.5" />
            </svg>
          </span>
        </span>
      </button>
      <p
        className={swapped ? "lp-cp-hint is-swapped" : "lp-cp-hint"}
        data-copy-prompt-hint=""
        role="status"
        aria-live="polite"
        hidden={!swapped}
      >
        {swapped && (
          <>
            {"Copied. "}
            <a ref={link} href="/sign-in?mode=up&next=%2Fwelcome">
              Sign up
            </a>
            {" to get your API key for VIDSLAB_API_KEY."}
          </>
        )}
      </p>
    </>
  );
}
