/* Work 002 (Open Training Protocol) case visual.
   A transparency report that assembles itself: the spec's sections write
   their evidence lines while, on the right, an ASCII earth lights up from
   north to south, one report row per band. Runs on a loop. */

import { createGlobeRenderer } from "./globe";

const BUILD = 7.4;    // seconds to fill the report
const HOLD = 5.2;     // seconds with the report complete
const GAP = 1.6;      // seconds empty before it starts again
const CYCLE = BUILD + HOLD + GAP;

const smooth = (x: number) => {
  const c = Math.min(1, Math.max(0, x));
  return c * c * (3 - 2 * c);
};

export function initProtocolReport(root: HTMLElement) {
  const rows = Array.from(root.querySelectorAll<HTMLElement>("[data-report-row]"));
  if (!rows.length) return;

  const canvas = root.querySelector<HTMLCanvasElement>("[data-globe]");
  const figure = canvas ? createGlobeRenderer(canvas) : undefined;
  figure?.resize();

  const ROW_DUR = 1.4;
  const ROW_START = 0.25;
  const rowStagger = rows.length > 1
    ? Math.max(0, (BUILD - ROW_DUR - ROW_START) / (rows.length - 1))
    : 0;

  const strengths = new Array(rows.length).fill(0);
  const rowProgress = (t: number, i: number) =>
    smooth((t - (ROW_START + i * rowStagger)) / ROW_DUR);

  function apply(t: number, clock: number) {
    const inGap = t >= BUILD + HOLD;
    const gapT = inGap ? t - (BUILD + HOLD) : 0;
    const fade = inGap ? Math.max(0, 1 - gapT / 0.8) : 1;
    const base = Math.min(t, BUILD);

    for (let i = 0; i < rows.length; i++) {
      const p = rowProgress(base, i);
      const shown = inGap ? 0 : p;
      const row = rows[i];
      row.style.setProperty("--fill", shown.toFixed(3));
      row.classList.toggle("is-on", shown > 0.02);
      strengths[i] = inGap ? p * fade : p;
    }

    figure?.draw(strengths, clock);
    root.classList.toggle("is-full", t >= BUILD && !inGap);
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const still = new Array(rows.length).fill(1);
    for (const row of rows) {
      row.style.setProperty("--fill", "1");
      row.classList.add("is-on");
    }
    figure?.draw(still, 0);
    window.addEventListener("resize", () => {
      figure?.resize();
      figure?.draw(still, 0);
    });
    return;
  }

  let t = 0;
  let last = 0;
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 }).observe(root);
  window.addEventListener("resize", () => figure?.resize());

  function frame(now: number) {
    requestAnimationFrame(frame);
    if (!visible) { last = now; return; }
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
    last = now;
    t += dt;
    if (t >= CYCLE) t -= CYCLE;
    apply(t, now / 1000);
  }

  apply(0, 0);
  requestAnimationFrame(frame);
}
