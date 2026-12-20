/* Work 002 — an ASCII earth.
   A rotating globe drawn in monospace characters: ocean as dots, land lit by
   a sun from the upper left, an orbit around it. The report rows light the
   globe from north to south, with a scan line at the front. Every glyph is
   ASCII; the land mask is a 72x36 equirectangular raster (Natural Earth 1:110m). */

export type GlobeRenderer = {
  resize(): void;
  draw(strengths: number[], clock: number): void;
};

/* 72 x 36 land mask (5 degree cells), row 0 = 90..85N, col 0 = 180..175W */
const WORLD: string[] = [
  "........................................................................",
  "...................#####...#####........................................",
  "............#.....##..##########.......##...............................",
  "...........####.#.###....#######..............#...#.##########..#.......",
  "#..###############.#.##..####..........#####..##########################",
  "...###############.##.#...#..........##################################.",
  "....##...########....###...........#..#.########################...##...",
  "..........###############.........##.############################..#....",
  "............###########............##############################.......",
  "...........###########............###.#.##..##.###############..#.......",
  "...........##########.............##....######.#############.#..........",
  ".............#######..............#####.#..#################............",
  ".............####..#.............#############.#############............",
  "...............#.................##########.####..#########.............",
  "................##...............##############....##..##...............",
  ".................................############......#....##..............",
  "....................####.........#############..............#...........",
  "....................######............#######...........#.##............",
  "....................#######...........######............#.#....#........",
  "....................#########..........#####.............##.....#.......",
  ".....................#######...........#####..................#.#.......",
  "......................######..........######.#..............#####.......",
  "......................######...........####..#.............#######......",
  "......................####.............####................########.....",
  "......................####..............##.................##..###......",
  ".....................####.......................................##......",
  ".....................##..........................................#....#.",
  ".....................##.................................................",
  ".....................#..................................................",
  "........................................................................",
  "........................................................................",
  "......................#.......................##....#############.......",
  ".......................#.........#####################################..",
  "....#################.........#######################################...",
  ".....###################.############################################...",
  "########################################################################",
];

const RAMP = " .:-=+*#%@";

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const CW = 9;    // cell width
const CH = 15;   // cell height
const FS = 12;   // glyph size

const TILT = 0.30;   // axial tilt
const SPIN = 0.24;   // radians per second
const ORBIT_TILT = -0.34;

export function createGlobeRenderer(canvas: HTMLCanvasElement): GlobeRenderer {
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;

  function resize() {
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(strengths: number[], clock: number) {
    if (!ctx || w <= 0 || h <= 0) return;
    ctx.clearRect(0, 0, w, h);

    const n = strengths.length;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const R = Math.min(w * 0.40, h * 0.44);

    const total = strengths.reduce((a, b) => a + b, 0) / Math.max(1, n);
    const glow = 0.35 + 0.65 * clamp01(total);
    const rowS = (i: number) => clamp01(strengths[Math.min(i, n - 1)] ?? 0);

    const spin = clock * SPIN;
    const cs = Math.cos(spin);
    const ss = Math.sin(spin);
    const ct = Math.cos(TILT);
    const st = Math.sin(TILT);

    /* light from the upper left, slightly in front */
    const Lx = -0.46, Ly = 0.52, Lz = 0.72;

    /* orbit ellipse points */
    const orbRx = R * 1.18;
    const orbRy = R * 0.36;
    const oca = Math.cos(ORBIT_TILT);
    const osa = Math.sin(ORBIT_TILT);
    const orbAngle = clock * 0.55;
    const orbPoint = (a: number) => {
      const ex = orbRx * Math.cos(a);
      const ey = orbRy * Math.sin(a);
      return { x: cx + ex * oca - ey * osa, y: cy + ex * osa + ey * oca };
    };
    const orbDots = [0, Math.PI].map((off) => orbPoint(orbAngle + off));
    const orbPts = Array.from({ length: 128 }, (_, k) => orbPoint((k / 128) * Math.PI * 2));

    ctx.font = `500 ${FS}px "JetBrains Mono Variable", ui-monospace, monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const cols = Math.ceil(w / CW);
    const rowsN = Math.ceil(h / CH);

    for (let r = 0; r < rowsN; r++) {
      const y = (r + 0.5) * CH;
      for (let c = 0; c < cols; c++) {
        const x = (c + 0.5) * CW;

        /* ambient glow behind the planet */
        const ddx = x - cx;
        const ddy = y - cy;
        const dcenter = Math.hypot(ddx, ddy);
        let b = 0.085 * Math.exp(-(dcenter * dcenter) / (2 * (R * 1.2) * (R * 1.2))) * glow;
        let acc = 0;

        const dx = ddx / R;
        const dy = ddy / R;
        const r2 = dx * dx + dy * dy;

        if (r2 <= 1) {
          const z = Math.sqrt(1 - r2);

          /* undo tilt, then spin, to get the world-space direction */
          const vy = -dy;
          const y1 = ct * vy + st * z;
          const z1 = -st * vy + ct * z;
          const xw = cs * dx - ss * z1;
          const zw = ss * dx + cs * z1;
          const yw = y1;

          const lat = Math.asin(Math.min(1, Math.max(-1, yw)));
          const lon = Math.atan2(xw, zw);
          const mr = Math.min(35, Math.max(0, Math.floor((90 - (lat * 180) / Math.PI) / 5)));
          const mc = ((Math.floor(((lon * 180) / Math.PI + 180) / 5) % 72) + 72) % 72;
          const land = WORLD[mr].charCodeAt(mc) === 35;

          const diff = Math.max(0, dx * Lx + vy * Ly + z * Lz);
          const light = 0.42 + 0.72 * diff;
          const rim = Math.pow(1 - z, 2.6);

          /* north-to-south illumination follows the report rows */
          const gy = (dy + 1) * 0.5;
          const rowIdx = Math.min(n - 1, Math.floor(gy * n));
          const act = rowS(rowIdx);

          let v = (land ? 0.82 : 0.13) * light * (0.12 + 0.88 * act);
          v += rim * (0.26 + 0.14 * act) * (0.45 + 0.55 * clamp01(diff + 0.4));
          acc += rim * 0.3 * act;

          /* a soft scan line at the leading edge of the row being written */
          if (act > 0.03 && act < 0.97) {
            const band = (rowIdx + act) / n;
            const edge = ((gy - band) * 2 * R) / 6;
            const scan = Math.exp(-(edge * edge)) * 0.45;
            v += scan;
            acc += scan;
          }

          b += v;
        } else {
          /* orbit ring, only outside the globe */
          let od2 = 1e9;
          for (const pt of orbPts) {
            const qx = x - pt.x;
            const qy = y - pt.y;
            const qd = qx * qx + qy * qy;
            if (qd < od2) od2 = qd;
          }
          if (od2 < 144) {
            const line = Math.exp(-od2 / (2 * 3.0 * 3.0)) * 0.42 * (0.45 + 0.55 * glow);
            b += line;
            acc += line * 0.8;
          }

          for (const dot of orbDots) {
            const d2 = (x - dot.x) ** 2 + (y - dot.y) ** 2;
            const g = Math.exp(-d2 / (2 * 5.5 * 5.5)) * 0.9 * (0.4 + 0.6 * glow);
            if (g > 0.02) { b += g; acc += g; }
          }

          /* sparse stars */
          const hh = rnd(c * 131 + r * 17 + 3);
          if (hh < 0.035) {
            const tw = 0.5 + 0.5 * Math.sin(clock * (0.6 + hh * 35) + hh * 80);
            const star = 0.17 * tw * (0.35 + 0.65 * clamp01(total));
            if (star > b) { b = star; acc = 0; }
          }
        }

        b = Math.min(1, b);
        if (b < 0.055) continue;
        const idx = Math.min(RAMP.length - 1, Math.round(b * (RAMP.length - 1)));
        if (idx <= 0) continue;

        /* cool white base, periwinkle for rim, scan and orbit */
        let cr = 190;
        let cg = 207;
        let cb = 246;
        const k = clamp01(acc / Math.max(0.0001, b)) * 0.9;
        cr = cr * (1 - k) + 124 * k;
        cg = cg * (1 - k) + 156 * k;
        cb = cb * (1 - k) + 255 * k;
        const wh = clamp01((b - 0.62) * 1.5);
        cr = cr * (1 - wh) + 255 * wh;
        cg = cg * (1 - wh) + 255 * wh;
        cb = cb * (1 - wh) + 255 * wh;

        const alpha = clamp01(0.35 + b * 0.9);
        ctx.fillStyle = `rgba(${cr | 0},${cg | 0},${cb | 0},${alpha.toFixed(3)})`;
        ctx.fillText(RAMP[idx], x, y);
      }
    }
  }

  resize();
  return { resize, draw };
}
