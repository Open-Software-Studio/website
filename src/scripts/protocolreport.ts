/* Work 002 (Open Training Protocol) case visual.
   A transparency report that assembles itself: the spec's sections write
   their evidence lines while the ledger fills with recorded claims, one
   check at a time. Runs on a loop; the button in the chrome replays it. */

const BUILD = 7.4;    // seconds to fill the report
const HOLD = 5.2;     // seconds with the report complete
const GAP = 1.6;      // seconds empty before it starts again
const CYCLE = BUILD + HOLD + GAP;

const smooth = (x: number) => {
  const c = Math.min(1, Math.max(0, x));
  return c * c * (3 - 2 * c);
};

export type ReportController = { replay(): void };

export function initProtocolReport(root: HTMLElement): ReportController | undefined {
  const rows = Array.from(root.querySelectorAll<HTMLElement>("[data-report-row]"));
  const entries = Array.from(root.querySelectorAll<HTMLElement>("[data-report-entry]"));
  if (!rows.length) return;

  const ROW_DUR = 1.4;
  const ROW_START = 0.25;
  const rowStagger = rows.length > 1
    ? Math.max(0, (BUILD - ROW_DUR - ROW_START) / (rows.length - 1))
    : 0;

  const ENT_START = 0.45;
  const ENT_STEP = entries.length > 1
    ? Math.max(0, (BUILD - 0.9 - ENT_START) / (entries.length - 1))
    : 0;

  function paint(t: number) {
    for (let i = 0; i < rows.length; i++) {
      const p = smooth((t - (ROW_START + i * rowStagger)) / ROW_DUR);
      const row = rows[i];
      row.style.setProperty("--fill", p.toFixed(3));
      row.classList.toggle("is-on", p > 0.02);
    }

    for (let i = 0; i < entries.length; i++) {
      const on = t >= ENT_START + i * ENT_STEP;
      entries[i].classList.toggle("is-on", on);
    }
  }

  paint(0);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    paint(BUILD);
    root.classList.add("is-full");
    return { replay() { paint(BUILD); root.classList.add("is-full"); } };
  }

  let t = 0;
  let last = 0;
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 }).observe(root);

  function frame(now: number) {
    requestAnimationFrame(frame);
    if (!visible) { last = now; return; }
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
    last = now;

    if (t < BUILD) {
      t = Math.min(BUILD, t + dt);
      paint(t);
      root.classList.add("is-full");
    } else if (t < BUILD + HOLD) {
      t += dt;
    } else {
      t += dt;
      root.classList.remove("is-full");
      paint(0);
      if (t >= CYCLE) t = 0;
    }
  }
  requestAnimationFrame(frame);

  return {
    replay() {
      t = 0;
      last = 0;
      paint(0);
      root.classList.remove("is-full");
    },
  };
}
