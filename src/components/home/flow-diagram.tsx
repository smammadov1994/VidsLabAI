"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { reducedMotion } from "./motion";

const NS = "http://www.w3.org/2000/svg";
const PULSE = 54; // length of the light along a wire, px
const TRAVEL = 1050; // ms along one side
const STEP = 170; // ms between gateway steps
const HOLD = 1300; // how long a reached maker stays lit
const GAP = 700; // ms of calm between requests

type Parts = {
  inWire: SVGPathElement[];
  inPort: SVGCircleElement[];
  inPulse: SVGPathElement[];
  outWire: SVGPathElement[];
  outPort: SVGCircleElement[];
  outPulse: SVGPathElement[];
  trunkIn: SVGPathElement | null;
  trunkOut: SVGPathElement | null;
  joints: SVGCircleElement[];
};
const emptyParts = (): Parts => ({ inWire: [], inPort: [], inPulse: [], outWire: [], outPort: [], outPulse: [], trunkIn: null, trunkOut: null, joints: [] });

function svgEl<K extends "g" | "path" | "circle">(name: K, attrs: Record<string, string | number>) {
  const n = document.createElementNS(NS, name);
  for (const k in attrs) n.setAttribute(k, String(attrs[k]));
  return n;
}
const f = (n: number) => n.toFixed(1);
const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const m = (x1 + x2) / 2;
  return `M${f(x1)} ${f(y1)} C${f(m)} ${f(y1)} ${f(m)} ${f(y2)} ${f(x2)} ${f(y2)}`;
};

/**
 * The gateway diagram (landing/routing.js). Wide screens: the wiring is drawn as SVG from the measured layout
 * (each source to a meeting point, one trunk into the gateway, one out, then to each maker group, with rings where a
 * wire meets a card) and redrawn when the layout changes. Then one request at a time lights up: a light leaves a
 * source, the gateway's four steps light top to bottom, a light runs out to one group and one maker in it lights.
 * Stacked layouts (the SVG is display:none) skip the wires but light the same parts.
 * Runs only while on screen and the tab is visible; under reduced motion the wiring is drawn and stays still.
 *
 * The SVG and the .is-lit classes are driven imperatively: the geometry comes from layout measurement and the
 * lights are timed Web Animations, so React only renders the static parts.
 */
export function FlowDiagram({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    if (!root || !svg) return;
    const hub = root.querySelector<HTMLElement>("[data-flow-hub]");
    const srcs = [...root.querySelectorAll<HTMLElement>("[data-flow-src]")];
    const steps = [...root.querySelectorAll<HTMLElement>("[data-flow-step]")];
    const groups = [...root.querySelectorAll<HTMLElement>("[data-flow-group]")];
    if (!hub || !srcs.length || !steps.length || !groups.length) return;

    const still = reducedMotion();
    let parts = emptyParts();
    let stacked = false;
    let running = false;
    let onScreen = false;
    const timers = new Set<number>();
    let lastSrc = -1;
    let lastGroup = -1;
    const later = (fn: () => void, ms: number) => {
      const t = window.setTimeout(() => {
        timers.delete(t);
        fn();
      }, ms);
      timers.add(t);
    };

    function draw() {
      stacked = getComputedStyle(svg!).display === "none";
      while (svg!.firstChild) svg!.removeChild(svg!.firstChild);
      parts = emptyParts();
      if (stacked) return;
      const box = root!.getBoundingClientRect();
      if (!box.width) return;
      svg!.setAttribute("viewBox", `0 0 ${f(box.width)} ${f(box.height)}`);
      const h = hub!.getBoundingClientRect();
      const hy = h.top + h.height / 2 - box.top;
      const hl = h.left - box.left;
      const hr = h.right - box.left;

      const sRects = srcs.map((s) => s.getBoundingClientRect());
      const gRects = groups.map((g) => g.getBoundingClientRect());
      const sx = Math.max(...sRects.map((r) => r.right)) - box.left;
      const gx = Math.min(...gRects.map((r) => r.left)) - box.left;
      const jIn = sx + (hl - sx) * 0.5; // meeting point between the sources and the gateway
      const jOut = hr + (gx - hr) * 0.5; // and between the gateway and the groups

      const wireG = svgEl("g", {});
      const pulseG = svgEl("g", {});
      const portG = svgEl("g", {});

      for (const r of sRects) {
        const y = r.top + r.height / 2 - box.top;
        const wire = svgEl("path", { d: curve(sx, y, jIn, hy), class: "lp-flow__wire" });
        const pulse = svgEl("path", { d: `${curve(sx, y, jIn, hy)} L${f(hl)} ${f(hy)}`, class: "lp-flow__pulse" });
        const port = svgEl("circle", { cx: f(sx), cy: f(y), r: 4.5, class: "lp-flow__port" });
        wireG.appendChild(wire);
        pulseG.appendChild(pulse);
        portG.appendChild(port);
        parts.inWire.push(wire);
        parts.inPulse.push(pulse);
        parts.inPort.push(port);
      }
      for (const r of gRects) {
        const y = r.top + r.height / 2 - box.top;
        const wire = svgEl("path", { d: curve(jOut, hy, gx, y), class: "lp-flow__wire" });
        const pulse = svgEl("path", {
          d: `M${f(hr)} ${f(hy)} L${f(jOut)} ${f(hy)} ${curve(jOut, hy, gx, y).replace(/^M[^C]+/, "")}`,
          class: "lp-flow__pulse",
        });
        const port = svgEl("circle", { cx: f(gx), cy: f(y), r: 4.5, class: "lp-flow__port" });
        wireG.appendChild(wire);
        pulseG.appendChild(pulse);
        portG.appendChild(port);
        parts.outWire.push(wire);
        parts.outPulse.push(pulse);
        parts.outPort.push(port);
      }
      parts.trunkIn = svgEl("path", { d: `M${f(jIn)} ${f(hy)} L${f(hl)} ${f(hy)}`, class: "lp-flow__wire" });
      parts.trunkOut = svgEl("path", { d: `M${f(hr)} ${f(hy)} L${f(jOut)} ${f(hy)}`, class: "lp-flow__wire" });
      wireG.append(parts.trunkIn, parts.trunkOut);
      for (const x of [jIn, hl, hr, jOut]) {
        const c = svgEl("circle", { cx: f(x), cy: f(hy), r: 4.5, class: "lp-flow__port" });
        portG.appendChild(c);
        parts.joints.push(c);
      }
      svg!.append(wireG, pulseG, portG);
      for (const p of [...parts.inPulse, ...parts.outPulse]) {
        const len = p.getTotalLength();
        p.dataset.len = String(len);
        p.setAttribute("stroke-dasharray", `${PULSE} ${f(len + PULSE)}`);
        p.setAttribute("stroke-dashoffset", String(PULSE));
      }
    }

    function lit(nodes: (Element | null | undefined)[], ms: number) {
      const list = nodes.filter((n): n is Element => !!n);
      for (const n of list) n.classList.add("is-lit");
      later(() => list.forEach((n) => n.classList.remove("is-lit")), ms);
    }

    function run(pulse: SVGPathElement | undefined) {
      if (!pulse || !pulse.animate) return;
      const len = Number(pulse.dataset.len) || 0;
      const a = pulse.animate(
        [
          { strokeDashoffset: PULSE, opacity: 0 },
          { opacity: 1, offset: 0.1 },
          { opacity: 1, offset: 0.88 },
          { strokeDashoffset: -len, opacity: 0 },
        ],
        { duration: TRAVEL, easing: "cubic-bezier(.45,.05,.35,1)" },
      );
      a.onfinish = () => a.cancel();
    }

    const pick = (n: number, last: number) => {
      if (n < 2) return 0;
      let i = Math.floor(Math.random() * n);
      if (i === last) i = (i + 1 + Math.floor(Math.random() * (n - 1))) % n;
      return i;
    };

    // One request: source -> gateway steps -> one group -> one maker.
    function request() {
      if (!running) return;
      const s = (lastSrc = pick(srcs.length, lastSrc));
      const g = (lastGroup = pick(groups.length, lastGroup));
      const tiles = [...groups[g].querySelectorAll("[data-flow-tile]")];
      const tile = tiles[Math.floor(Math.random() * tiles.length)];
      const travel = stacked ? 420 : TRAVEL;

      lit([srcs[s], parts.inPort[s]], travel + 200);
      lit([parts.inWire[s], parts.trunkIn, parts.joints[0]], travel);
      run(parts.inPulse[s]);

      later(() => {
        lit([parts.joints[1]], 4 * STEP + 300);
        steps.forEach((st, i) => later(() => lit([st], 520), i * STEP));
      }, travel * 0.9);

      const out = travel * 0.9 + steps.length * STEP + 60;
      later(() => {
        lit([parts.joints[2], parts.trunkOut, parts.joints[3], parts.outWire[g]], travel);
        run(parts.outPulse[g]);
      }, out);
      later(() => lit([groups[g], parts.outPort[g], tile], HOLD), out + travel * 0.88);

      later(request, out + travel + GAP + Math.random() * 300);
    }

    function clearLights() {
      for (const t of timers) clearTimeout(t);
      timers.clear();
      for (const n of root!.querySelectorAll(".is-lit")) n.classList.remove("is-lit");
    }

    function update() {
      const should = onScreen && !document.hidden && !still;
      if (should === running) return;
      running = should;
      if (running) later(request, 400);
      else clearLights();
    }

    let raf = 0;
    const redraw = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };
    draw();
    let alive = true;
    document.fonts?.ready.then(() => alive && redraw());
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver === "function") {
      ro = new ResizeObserver(redraw);
      ro.observe(root);
    } else window.addEventListener("resize", redraw);

    let io: IntersectionObserver | null = null;
    if (!still) {
      if ("IntersectionObserver" in window) {
        io = new IntersectionObserver(
          (entries) => {
            for (const e of entries) onScreen = e.isIntersecting;
            update();
          },
          { threshold: 0.15 },
        );
        io.observe(root);
      } else {
        onScreen = true;
        update();
      }
      document.addEventListener("visibilitychange", update);
    }

    return () => {
      alive = false;
      running = false;
      cancelAnimationFrame(raf);
      ro?.disconnect();
      io?.disconnect();
      window.removeEventListener("resize", redraw);
      document.removeEventListener("visibilitychange", update);
      clearLights();
      while (svg.firstChild) svg.removeChild(svg.firstChild);
    };
  }, []);

  return (
    <div className="lp-flow" data-flow="" ref={rootRef}>
      <svg className="lp-flow__wires" aria-hidden="true" focusable="false" ref={svgRef} />
      {children}
    </div>
  );
}
