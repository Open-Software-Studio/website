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
  const makeNoise = () => {
    noise = Array.from({ length: cols * rows }, () => CIPHER[(Math.random() * CIPHER.length) | 0]);
  };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / CW) + 1;
    rows = Math.ceil(h / CH) + 1;
    makeNoise();
  }
  resize();
  window.addEventListener("resize", resize);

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

  function draw() {
    ctx!.clearRect(0, 0, w, h);
    ctx!.font = `400 ${FS}px "JetBrains Mono Variable", ui-monospace, monospace`;
    ctx!.textBaseline = "middle";

    if (tick % 4 === 0) makeNoise();
    const t = tick / 100;

    for (let r = 0; r < rows; r++) {
      const y = r * CH + CH / 2;
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const x = c * CW;

        const h1 = ((i * 2654435761) % 1000) / 1000;
        const h2 = ((i * 40503 + 12345) % 997) / 997;

        // slow diagonal drift so the field breathes instead of sitting still
        const drift = Math.sin(t * 0.35 + (r + c) * 0.11) * 0.5 + 0.5;

        // brief, rare resolves
        const phase = (t * 0.11 + h1 * 7) % 1;
        const resolving = phase < 0.03;

        // pointer proximity
        const dx = x - mx, dy = y - my;
        const d2 = dx * dx + dy * dy;
        const near = d2 < NUDGE * NUDGE ? 1 - Math.sqrt(d2) / NUDGE : 0;
        const glow = near * near;

        let alpha = 0.032 + drift * 0.032 + glow * 0.34;
        let ch = noise[i] ?? ".";

        if (resolving) {
          ch = source[i % source.length];
          if (ch === " ") continue;
          alpha = 0.15 + h2 * 0.13 + glow * 0.34;
          ctx!.fillStyle = `rgba(232,235,255,${Math.min(0.72, alpha)})`;
        } else {
          if (alpha < 0.03) continue;
          ctx!.fillStyle = `rgba(150,158,190,${Math.min(0.34, alpha)})`;
        }
        ctx!.fillText(ch, x, y);
      }
    }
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
