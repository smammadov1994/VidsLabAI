import catalog from "@/data/system-runs-catalog.json";

/*
 * /systems (live: api-platform/pages/systems.js) while the catalogue says `coming_soon: true`: the title with its
 * "Coming soon" badge and every system as a greyed-out card that opens nothing and plays nothing.
 *
 * The saved catalogue (src/data/system-runs-catalog.json) answers `coming_soon: true`, so this is the only mode drawn.
 * The live page's other mode (cards as buttons opening a pop-up with the curl call) only runs once the server switches
 * systems back on; it is not drawn today, so it is not ported here.
 */

type System = { id: string; name: string; description?: string; thumbnail_url?: string };

const SOON = "Coming soon";

// Example pictures are left blank (media rule): a transparent SVG of the photo's natural size, the original path kept.
// Every example picture is 540 x 960 (out/dom/systems.json imgs).
const PHOTO_W = 540;
const PHOTO_H = 960;
const blank = (w: number, h: number) => `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'/%3E`;
const httpsOnly = (u: unknown) => (typeof u === "string" && /^https:\/\/\S+$/i.test(u) ? u : "");
const slotOf = (u: string) => u.replace(/^https:\/\/vidslab\.ai(?=\/)/, "");

// A system with no example picture yet: the quiet mark in its place.
function NoPicture() {
  return (
    <span className="vlsy-card__none" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" focusable="false">
        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
        <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
      </svg>
    </span>
  );
}

function SoonCard({ s }: { s: System }) {
  const pic = httpsOnly(s.thumbnail_url);
  return (
    <li>
      <div className="vlsy-card is-soon" aria-disabled="true">
        <span className="vlsy-card__media">
          {pic ? <img src={blank(PHOTO_W, PHOTO_H)} alt="" loading="lazy" decoding="async" data-media-slot={slotOf(pic)} /> : <NoPicture />}
          <span className="vlsy-card__soon">{SOON}</span>
        </span>
        <span className="vlsy-card__body">
          <span className="vlsy-card__t">{s.name}</span>
          {s.description ? <span className="vlsy-card__d">{s.description}</span> : null}
        </span>
      </div>
    </li>
  );
}

export function SystemsView() {
  const list = ((catalog.data as System[]) || []).filter((s) => s && s.id && s.name);
  return (
    <div className="vlsy">
      <header className="vlsy-top">
        <h1 className="vla-h1">
          {"Systems "}
          <span className="vlsy-soon">{SOON}</span>
        </h1>
        <p className="vla-sub">Custom systems made by the VidsLab AI team.</p>
      </header>
      <div data-list="">
        {!list.length ? (
          <p className="vlsy-note">The systems are not reachable right now. Try again in a moment.</p>
        ) : (
          <ul className="vlsy-grid is-soon" aria-label="Systems, coming soon">
            {list.map((s) => (
              <SoonCard key={s.id} s={s} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
