/* Hero field for design 01. A drifting grid of ciphertext where individual cells
   flash into real words from the studio's own copy, and the pointer brightens
   whatever it is near. Same language as the Work 001 panel, different mode:
   there the whole band resolves, here single characters surface out of noise. */

const CIPHER = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export function initHeroField(canvas: HTMLCanvasElement, text: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let w = 0, h = 0, dpr = 1, cols = 0, rows = 0;
  const CW = 17;    // cell advance — wider cells, sparser field
  const CH = 27;
  const FS = 13;

  const source = (text.replace(/\s+/g, " ") + "   ").repeat(24);
  let noise: string[] = [];
  let h1s: number[] = [];   // static per-cell hashes — never change, so compute once
  let h2s: number[] = [];
  let drift: number[] = []; // one value per (r + c) diagonal, filled each frame

  const makeNoise = () => {
    const n = cols * rows;
    if (noise.length !== n) noise = new Array(n);
    for (let i = 0; i < n; i++) noise[i] = CIPHER[(Math.random() * CIPHER.length) | 0];
  };
  const buildHashes = () => {
    const n = cols * rows;
    if (h1s.length !== n) { h1s = new Array(n); h2s = new Array(n); }
    for (let i = 0; i < n; i++) {
      h1s[i] = ((i * 2654435761) % 1000) / 1000;
      h2s[i] = ((i * 40503 + 12345) % 997) / 997;
    }
  };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / CW) + 1;
    rows = Math.ceil(h / CH) + 1;
    makeNoise();
    buildHashes();
  }
  resize();
  let resizeRaf = 0;
  window.addEventListener("resize", () => {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => { resizeRaf = 0; resize(); });
  });

  let mx = -9999, my = -9999, tx = -9999, ty = -9999;
  window.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    tx = e.clientX - r.left;
    ty = e.clientY - r.top;
  });

  // stop burning frames when the hero is off screen
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 }).observe(canvas);

  let tick = 0;
  let last = 0;
  const NUDGE = 340;   // pointer influence radius
  const BRIGHT = "rgb(232,235,255)";
  const DIM = "rgb(150,158,190)";

  function draw() {
    ctx!.clearRect(0, 0, w, h);
    ctx!.font = `400 ${FS}px "JetBrains Mono Variable", ui-monospace, monospace`;
    ctx!.textBaseline = "middle";

    if (tick % 4 === 0) makeNoise();
    const t = tick / 100;
    const tPhase = t * 0.11;

    // drift depends only on the diagonal (r + c), so evaluate the sine once per
    // diagonal instead of once per cell
    const diag = rows + cols - 1;
    if (drift.length !== diag) drift = new Array(diag);
    for (let d = 0; d < diag; d++) drift[d] = Math.sin(t * 0.35 + d * 0.11) * 0.5 + 0.5;

    // fillStyle / globalAlpha are only touched when the value actually changes
    let lastFill = "";
    let lastAlpha = -1;

    for (let r = 0; r < rows; r++) {
      const y = r * CH + CH / 2;
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const x = c * CW;
        const h1 = h1s[i], h2 = h2s[i];

        // brief, rare resolves
        const phase = (tPhase + h1 * 7) % 1;
        const resolving = phase < 0.03;

        // pointer proximity
        const dx = x - mx, dy = y - my;
        const d2 = dx * dx + dy * dy;
        const near = d2 < NUDGE * NUDGE ? 1 - Math.sqrt(d2) / NUDGE : 0;
        const glow = near * near;

        let alpha = 0.032 + drift[r + c] * 0.032 + glow * 0.34;
        let ch = noise[i] ?? ".";
        let fill: string, cap: number;

        if (resolving) {
          ch = source[i % source.length];
          if (ch === " ") continue;
          alpha = 0.15 + h2 * 0.13 + glow * 0.34;
          fill = BRIGHT; cap = 0.72;
        } else {
          if (alpha < 0.03) continue;
          fill = DIM; cap = 0.34;
        }

        const a = alpha > cap ? cap : alpha;
        const q = (a * 255 | 0) / 255;   // snap to 8-bit, matches rgba() precision
        if (fill !== lastFill) { ctx!.fillStyle = fill; lastFill = fill; }
        if (q !== lastAlpha) { ctx!.globalAlpha = q; lastAlpha = q; }
        ctx!.fillText(ch, x, y);
      }
    }
    ctx!.globalAlpha = 1;
  }

  function frame(now: number) {
    requestAnimationFrame(frame);
    if (!visible) return;
    if (now - last < 33) return;   // ~30fps is plenty for atmosphere
    last = now;
    mx += (tx - mx) * 0.12;
    my += (ty - my) * 0.12;
    if (!reduced) tick += 1;
    draw();
  }
  requestAnimationFrame(frame);
}
