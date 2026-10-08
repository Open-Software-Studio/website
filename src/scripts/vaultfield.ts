/* Work 001 case visual.
   A field of ciphertext that a travelling band resolves into readable note text.
   Periodically the field also spells the myne mark, using the real mark geometry
   (`M8 22 V10 L16 18 L24 10 V22` in a 32x32 box) rather than a pasted bitmap.

   The mark is drawn in a SECOND PASS, on top of the field. The field itself —
   its flicker, its sweep, its band — is identical whether the mark is up or not,
   so the mark never interrupts the flow. */

const CIPHER = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=#$%&*";

/* the myne mark, normalised into a 0..32 box */
const SEGS: [number, number, number, number][] = [
  [8, 22, 8, 10],
  [8, 10, 16, 18],
  [16, 18, 24, 10],
  [24, 10, 24, 22],
];
const STROKE = 2.15;   // half-width in box units (the real stroke is 2 wide: ±1, plus caps)

const CYCLE = 20;      // seconds between mark reveals
const IN = 2.0, HOLD = 1.5, OUT = 2.5;

const smooth = (x: number) => {
  const c = Math.min(1, Math.max(0, x));
  return c * c * (3 - 2 * c);
};

function segDistance(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax, dy = by - ay;
  const len2 = dx * dx + dy * dy;
  let t = len2 === 0 ? 0 : ((px - ax) * dx + (py - ay) * dy) / len2;
  t = Math.min(1, Math.max(0, t));
  const cx = ax + t * dx, cy = ay + t * dy;
  return Math.hypot(px - cx, py - cy);
}

export function initVaultField(canvas: HTMLCanvasElement, text: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let w = 0, h = 0, dpr = 1, cols = 0, rows = 0;
  const CW = 9.6;
  const CH = 21;
  const FS = 14;

  const source = (text + "  ·  ").repeat(40);
  let noise: string[] = [];
  let targets: string[] = [];   // source[i % len] — static per cell
  let jitters: number[] = [];   // static per cell
  let marks: number[] = [];     // static per cell (40503 hash)

  const makeNoise = () => {
    const n = cols * rows;
    if (noise.length !== n) noise = new Array(n);
    for (let i = 0; i < n; i++) noise[i] = CIPHER[(Math.random() * CIPHER.length) | 0];
  };
  const buildCells = () => {
    const n = cols * rows;
    if (targets.length !== n) { targets = new Array(n); jitters = new Array(n); marks = new Array(n); }
    for (let i = 0; i < n; i++) {
      targets[i] = source[i % source.length];
      jitters[i] = ((i * 2654435761) % 1000) / 1000;
      marks[i] = ((i * 40503 + 12345) % 997) / 997;
    }
  };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / CW);
    rows = Math.ceil(h / CH);
    makeNoise();
    buildCells();
  }
  resize();
  let resizeRaf = 0;
  window.addEventListener("resize", () => {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => { resizeRaf = 0; resize(); });
  });

  let t = 0;
  let open = true;
  let paused = reduced;

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 }).observe(canvas);

  const BAND = 235;
  const SPEED = 1.05;

  function markReveal(seconds: number) {
    const p = seconds % CYCLE;
    if (p < IN) return smooth(p / IN);
    if (p < IN + HOLD) return 1;
    if (p < IN + HOLD + OUT) return 1 - smooth((p - IN - HOLD) / OUT);
    return 0;
  }

  function draw() {
    ctx!.clearRect(0, 0, w, h);
    ctx!.font = `400 ${FS}px "JetBrains Mono Variable", ui-monospace, monospace`;
    ctx!.textBaseline = "middle";

    const reveal = open ? markReveal(t / 60) : 0;
    const bandY = ((t * SPEED) % (h + BAND * 2)) - BAND;

    /* ---- pass 1: the field. Identical with or without the mark. ---------- */
    for (let r = 0; r < rows; r++) {
      const y = r * CH + CH / 2;
      const dist = Math.abs(y - bandY);
      const k = Math.max(0, 1 - dist / BAND);
      const bandEase = k * k * (3 - 2 * k);

      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const target = targets[i];
        if (target === " ") continue;
        const x = c * CW;

        const resolved = open && bandEase > 0.25 + jitters[i] * 0.55;
        if (resolved) {
          ctx!.fillStyle = `rgba(246,246,244,${0.42 + bandEase * 0.58})`;
          ctx!.fillText(target, x, y);
        } else {
          const a = 0.16 + bandEase * 0.34;
          if (a < 0.08) continue;
          ctx!.fillStyle = `rgba(78,78,88,${a.toFixed(3)})`;
          ctx!.fillText(noise[i] ?? ".", x, y);
        }
      }
    }

    /* ---- the band's own light ------------------------------------------- */
    if (open) {
      const g = ctx!.createLinearGradient(0, bandY - BAND, 0, bandY + BAND);
      g.addColorStop(0, "rgba(124,156,255,0)");
      g.addColorStop(0.5, "rgba(124,156,255,0.07)");
      g.addColorStop(1, "rgba(124,156,255,0)");
      ctx!.fillStyle = g;
      ctx!.fillRect(0, bandY - BAND, w, BAND * 2);
    }

    /* ---- pass 2: the mark, on top. The field is not touched. ------------- */
    if (reveal > 0.005) {
      const S = h * 1.12;
      const boxX = w / 2 - S / 2;
      const boxY = h * 0.46 - S / 2;

      // only walk the cells the mark can possibly occupy
      const px = (S / 32) * STROKE;
      const c0 = Math.max(0, Math.floor((boxX + (8 / 32) * S - px) / CW));
      const c1 = Math.min(cols - 1, Math.ceil((boxX + (24 / 32) * S + px) / CW));
      const r0 = Math.max(0, Math.floor((boxY + (10 / 32) * S - px) / CH));
      const r1 = Math.min(rows - 1, Math.ceil((boxY + (22 / 32) * S + px) / CH));

      for (let r = r0; r <= r1; r++) {
        const y = r * CH + CH / 2;
        for (let c = c0; c <= c1; c++) {
          const x = c * CW;
          const i = r * cols + c;
          const bx = ((x - boxX) / S) * 32;
          const by = ((y - boxY) / S) * 32;

          let d = Infinity;
          for (const [ax, ay, ex, ey] of SEGS) {
            const dd = segDistance(bx, by, ax, ay, ex, ey);
            if (dd < d) d = dd;
          }
          const inside = 1 - smooth((d - STROKE * 0.55) / STROKE);
          if (inside <= 0.03) continue;

          // each cell arrives on its own beat, so the mark assembles out of the
          // field rather than switching on as a shape
          const local = smooth(reveal * 1.75 - marks[i] * 0.75);
          const markA = inside * local;
          if (markA <= 0.03) continue;

          const target = targets[i];
          const a = 0.24 + markA * 0.68;
          ctx!.fillStyle = `rgba(240,243,255,${Math.min(0.94, a)})`;
          ctx!.fillText(target === " " ? "." : target, x, y);
        }
      }
    }
  }

  let lastDraw = 0;
  function frame(now: number) {
    requestAnimationFrame(frame);
    if (!visible) { lastDraw = now; return; }
    if (!paused) {
      t += 1;
      // the field's own flicker — never frozen, whatever the mark is doing
      if (t % 5 === 0) makeNoise();
    }
    if (now - lastDraw < 33) return;   // 30fps; t still advances at the old rate
    lastDraw = now;
    draw();
  }
  requestAnimationFrame(frame);

  return {
    toggle() {
      open = !open;
      if (!open) { paused = true; draw(); }
      else { paused = reduced; }
      return open;
    },
    get open() { return open; },
  };
}
