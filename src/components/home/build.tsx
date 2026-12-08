"use client";

import { useEffect, useRef, useState } from "react";
import { Tabs } from "radix-ui";
import { BUILD_FORMATS } from "@/data/home";
import { reducedMotion } from "./motion";

const blank = (w: number, h: number) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'/%3E`;
const tabId = (key: string) => `lp-build-t-${key}`;

/**
 * The format's clip (sections.js autoplayGroup): made when the stage comes near the screen (80px margin), playing
 * muted while it is there and the tab is visible, paused otherwise; never under reduced motion. Switching formats
 * drops the old clip. The clip is a media slot: no src yet, the original path is in data-media-slot.
 */
function useClip(host: React.RefObject<HTMLElement | null>, key: string) {
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(true);
  const [madeKey, setMadeKey] = useState<string | null>(null);

  useEffect(() => {
    const el = host.current;
    if (reducedMotion() || !el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => setNear(e.isIntersecting));
        setVisible(!document.hidden);
      },
      { rootMargin: "80px 0px" },
    );
    io.observe(el);
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [host]);

  const playing = near && visible;
  // Once it has played, the clip element stays (paused) until the format changes.
  if (playing && madeKey !== key) setMadeKey(key);
  return { playing, made: madeKey === key, drop: () => setMadeKey(null) };
}

/** "What can you make with the VidsLab API": the format tabs, the clip and the words for the selected format. */
export function BuildTabs() {
  const [value, setValue] = useState(BUILD_FORMATS[0].key);
  const f = BUILD_FORMATS.find((x) => x.key === value) ?? BUILD_FORMATS[0];
  const clipRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoOn, setVideoOn] = useState(false);
  const clip = useClip(clipRef, f.key);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (clip.playing) v.play()?.catch(() => {});
    else if (!v.paused) v.pause();
  }, [clip.playing, clip.made]);

  const select = (key: string) => {
    if (key === value) return;
    clip.drop();
    setVideoOn(false);
    setValue(key);
  };

  // Radix selects on mousedown with a script focus(), which Chrome then draws as :focus-visible (a white ring the
  // live page never shows on click). Take over the plain left click: select, and focus without the ring.
  const onTabMouseDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (e.button !== 0 || e.ctrlKey) return;
    e.preventDefault(); // also skips Radix's own mousedown handler
    const key = e.currentTarget.dataset.build;
    if (key) select(key);
    e.currentTarget.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
  };

  // Radix moves focus with Up/Down (vertical list); the live tabs also take Left/Right.
  const onListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const tabs = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    e.preventDefault();
    tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length].focus();
  };

  return (
    <Tabs.Root className="lp-panel lp-build__card" data-reveal="" orientation="vertical" value={value} onValueChange={select}>
      <Tabs.List className="lp-build__list" aria-label="Ad formats" onKeyDown={onListKeyDown}>
        {BUILD_FORMATS.map((t) => {
          const on = t.key === value;
          return (
            <Tabs.Trigger
              key={t.key}
              value={t.key}
              className={on ? "lp-build__tab is-on" : "lp-build__tab"}
              id={tabId(t.key)}
              aria-controls="lp-build-p"
              tabIndex={on ? 0 : -1}
              data-build={t.key}
              onMouseDown={onTabMouseDown}
            >
              <span>{t.name}</span>
            </Tabs.Trigger>
          );
        })}
      </Tabs.List>
      <Tabs.Content value={value} className="lp-build__stage" id="lp-build-p" aria-labelledby={tabId(value)}>
        <div className="lp-build__clip" data-clip={f.clip} data-build-clip="" ref={clipRef}>
          <img
            src={blank(540, 960)}
            alt=""
            width="540"
            height="960"
            loading="lazy"
            decoding="async"
            data-build-still=""
            data-media-slot={f.still}
          />
          {clip.made && (
            <video
              key={f.key}
              ref={videoRef}
              className={videoOn ? "lp-s-vid on" : "lp-s-vid"}
              muted
              loop
              playsInline
              aria-hidden="true"
              disablePictureInPicture
              preload="auto"
              data-media-slot={f.clip}
              onPlaying={() => setVideoOn(true)}
            />
          )}
        </div>
        <div className="lp-build__info">
          <h3 className="lp-build__name" data-build-name="">
            {f.name}
          </h3>
          <p className="lp-build__desc" data-build-desc="">
            {f.desc}
          </p>
          <p className="lp-build__needs">
            <span className="lp-build__k">Your agent sends</span>
            <span data-build-needs="">{f.needs}</span>
          </p>
          <div className="lp-build__does">
            <span className="lp-build__k">VidsLab does the rest</span>
            <ul>
              <li>Picks the highest-quality model for each shot</li>
              <li>Runs every call at the lowest price</li>
              <li>Sends the finished video back to your agent</li>
            </ul>
          </div>
          <div className="lp-build__acts">
            <a className="lp-btn lp-btn--primary" href="https://docs.vidslab.ai/agent-skill" target="_blank" rel="noopener" data-docs-site="">
              Read the agent docs
            </a>
          </div>
        </div>
      </Tabs.Content>
    </Tabs.Root>
  );
}

/** The section around the tabs. */
export function Build() {
  return (
    <section className="lp-sec lp-build lp-api" id="build" aria-labelledby="lp-build-h">
      <div className="lp-wrap">
        <div className="lp-intro lp-intro--center" data-reveal="">
          <p className="lp-k">
            <span>04</span>
            Developers
          </p>
          <h2 className="lp-intro__h lp-build__h" id="lp-build-h">
            What can you make with the VidsLab API
          </h2>
          <p className="lp-intro__p">Any video, any UGC ad, from one prompt in your agent.</p>
        </div>
        <BuildTabs />
      </div>
    </section>
  );
}
