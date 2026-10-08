/* opensoftware.studio — kinetic engine.
   Shared by every design. Each page opts in through data attributes:
     data-lines        split into lines and mask-reveal them
     data-reveal       fade + rise into view
     data-scramble     decode text character by character on reveal
     data-cursor="x"   cursor state while hovered (link | view | drag | hide)
     data-magnetic     element drifts toward the pointer
     data-tilt         subtle 3D tilt following the pointer
     data-vel          marquee whose speed and direction follow scroll velocity
     data-clock        live local time
     data-progress     element whose --progress tracks scroll (0..1)
*/
import Lenis from "lenis";

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------------------------------------------------------------- smooth scroll */

let lenis: Lenis | null = null;
const scrollSubs: ((v: { velocity: number; scroll: number; limit: number }) => void)[] = [];

function smoothScroll() {
  if (reduced) return;
  lenis = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.95 });
  const raf = (t: number) => {
    lenis?.raf(t);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
  lenis.on("scroll", (e: any) => {
    scrollSubs.forEach((fn) => fn({ velocity: e.velocity ?? 0, scroll: e.scroll ?? 0, limit: e.limit ?? 0 }));
  });
}

/* ---------------------------------------------------------------- text splitting */

function splitIntoLines(el: HTMLElement) {
  const source = el.dataset.linesSource ?? el.textContent ?? "";
  el.dataset.linesSource = source;
  const words = source.trim().split(/\s+/);
  el.setAttribute("aria-label", source.trim());

  const probe = document.createElement("span");
  probe.style.cssText = "position:absolute;visibility:hidden;white-space:pre;";
  el.innerHTML = "";
  const spans: HTMLSpanElement[] = [];
  words.forEach((w, i) => {
    const s = document.createElement("span");
    s.textContent = w + (i < words.length - 1 ? " " : "");
    s.style.cssText = "display:inline-block;white-space:pre;";
    el.appendChild(s);
    spans.push(s);
  });

  const lines: HTMLSpanElement[][] = [];
  let current: HTMLSpanElement[] = [];
  let lastTop: number | null = null;
  spans.forEach((s) => {
    const top = s.offsetTop;
    if (lastTop === null || Math.abs(top - lastTop) < 2) {
      current.push(s);
    } else {
      lines.push(current);
      current = [s];
    }
    lastTop = top;
  });
  if (current.length) lines.push(current);

  el.innerHTML = "";
  lines.forEach((line, idx) => {
    const outer = document.createElement("span");
    outer.className = "ln";
    const inner = document.createElement("span");
    inner.className = "ln-i";
    inner.style.setProperty("--d", `${idx * 90}ms`);
    inner.textContent = line.map((s) => s.textContent).join("");
    outer.appendChild(inner);
    el.appendChild(outer);
  });
  el.setAttribute("aria-hidden", "false");
}

function setupLines() {
  document.querySelectorAll<HTMLElement>("[data-lines]").forEach(splitIntoLines);
  // one re-split after fonts settle, so the line breaks are the real ones
  document.fonts?.ready.then(() => {
    document.querySelectorAll<HTMLElement>("[data-lines]").forEach((el) => {
      const wasIn = el.classList.contains("is-in");
      splitIntoLines(el);
      if (wasIn) el.classList.add("is-in");
    });
  });
}

/* ---------------------------------------------------------------- reveal */

function reveals() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
  );
  document.querySelectorAll("[data-reveal], [data-lines]").forEach((el) => io.observe(el));
}

/* ---------------------------------------------------------------- scramble */

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\<>*#%$@";

function scramble(el: HTMLElement) {
  const target = el.dataset.scramble ?? el.textContent ?? "";
  el.dataset.scramble = target;
  const chars = target.split("");
  const total = chars.length;
  const start = performance.now();
  const dur = Math.min(1400, 420 + total * 22);
  let raf = 0;

  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / dur);
    const revealed = Math.floor(p * total * 1.15);
    let out = "";
    for (let i = 0; i < total; i++) {
      const c = chars[i];
      if (c === " " || c === "\n") { out += c; continue; }
      if (i < revealed) out += c;
      else out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
    el.textContent = out;
    if (p < 1) raf = requestAnimationFrame(tick);
    else { el.textContent = target; el.setAttribute("aria-label", target); }
  };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

function scrambles() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          scramble(e.target as HTMLElement);
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.35 },
  );
  document.querySelectorAll<HTMLElement>("[data-scramble]").forEach((el) => {
    el.dataset.scramble = el.textContent ?? "";
    if (reduced) return;
    el.textContent = "";
    io.observe(el);
  });
}

/* ---------------------------------------------------------------- cursor */

function cursor() {
  if (!fine || reduced) return;
  document.documentElement.classList.add("has-cursor");
  const root = document.createElement("div");
  root.className = "cursor";
  root.dataset.state = "hide";
  root.innerHTML = `
    <div class="cursor__ring"></div>
    <div class="cursor__dot"></div>
    <div class="cursor__pill">
      <span class="cursor__pill-text"></span>
      <svg class="arw" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M2.5 8h11M9.5 4l4 4-4 4" stroke="currentColor" stroke-width="1.5"
              stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>`;
  document.body.appendChild(root);

  const pillText = root.querySelector<HTMLElement>(".cursor__pill-text")!;
  const dot = root.querySelector<HTMLElement>(".cursor__dot")!;
  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my;
  let down = false;

  // the loop only runs while the cursor is catching up to the pointer, so an
  // idle page costs nothing
  let raf = 0;
  const loop = () => {
    const slow = root.dataset.state === "view" || root.dataset.state === "drag";
    rx += (mx - rx) * (slow ? 0.13 : 0.18);
    ry += (my - ry) * (slow ? 0.13 : 0.18);
    root.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    dot.style.transform = `translate3d(${mx - rx}px, ${my - ry}px, 0) scale(${down ? 0.6 : 1})`;
    if (Math.abs(mx - rx) < 0.1 && Math.abs(my - ry) < 0.1) { raf = 0; return; }
    raf = requestAnimationFrame(loop);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

  window.addEventListener("pointermove", (e) => {
    mx = e.clientX; my = e.clientY;
    if (root.dataset.state === "hide") root.dataset.state = "idle";
    kick();
  });
  window.addEventListener("pointerdown", () => { down = true; kick(); });
  window.addEventListener("pointerup", () => { down = false; kick(); });
  document.addEventListener("pointerleave", () => { root.dataset.state = "hide"; });
  document.addEventListener("pointerenter", () => {
    if (root.dataset.state === "hide") root.dataset.state = "idle";
  });

  document.querySelectorAll<HTMLElement>("[data-cursor]").forEach((el) => {
    const state = el.dataset.cursor || "link";
    el.addEventListener("pointerenter", () => {
      if (el.dataset.cursorLabel) pillText.textContent = el.dataset.cursorLabel;
      root.dataset.state = state;
    });
    el.addEventListener("pointerleave", () => {
      root.dataset.state = "idle";
    });
  });
}

/* ---------------------------------------------------------------- magnetic */

function magnetics() {
  if (!fine || reduced) return;
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const strength = Number(el.dataset.magnetic) || 0.3;
    let raf = 0, tx = 0, ty = 0;
    const apply = () => {
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      raf = 0;
    };
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      tx = (e.clientX - (r.left + r.width / 2)) * strength;
      ty = (e.clientY - (r.top + r.height / 2)) * strength;
      if (!raf) raf = requestAnimationFrame(apply);
    });
    el.addEventListener("pointerleave", () => {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    });
  });
}

/* ---------------------------------------------------------------- tilt */

function tilts() {
  if (!fine || reduced) return;
  document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
    const max = Number(el.dataset.tilt) || 8;
    el.style.transformStyle = "preserve-3d";
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(1100px) rotateY(${px * max * 2}deg) rotateX(${-py * max * 2}deg)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "perspective(1100px) rotateY(0deg) rotateX(0deg)";
    });
  });
}

/* ---------------------------------------------------------------- velocity marquees */

function velocityMarquees() {
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-vel]"));
  if (!els.length) return;
  const base = els.map((el) => Number(el.dataset.vel) || 26);
  let smooth = 0;

  scrollSubs.push(({ velocity }) => {
    smooth += (velocity - smooth) * 0.12;
  });

  const loop = () => {
    els.forEach((el, i) => {
      const speed = base[i] * (1 + Math.min(3.2, Math.abs(smooth) * 0.5));
      const track = el.querySelector<HTMLElement>(".marquee__track");
      if (!track) return;
      track.style.animationDuration = `${speed}s`;
      el.style.setProperty("--dir", smooth < -0.05 ? "reverse" : "normal");
    });
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ---------------------------------------------------------------- focus lines */

function focusLines() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        (e.target as HTMLElement).classList.toggle("is-focus", e.isIntersecting);
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
  );
  document.querySelectorAll("[data-focusline]").forEach((el) => io.observe(el));
}

/* ---------------------------------------------------------------- progress + clock */

function progress() {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-progress]"));
  scrollSubs.push(({ scroll, limit }) => {
    const p = limit > 0 ? Math.min(1, Math.max(0, scroll / limit)) : 0;
    document.documentElement.style.setProperty("--progress", String(p));
    if (!nodes.length) return;
    nodes.forEach((el) => {
      const r = el.getBoundingClientRect();
      const local = Math.min(1, Math.max(0, 1 - r.top / window.innerHeight));
      el.style.setProperty("--local", String(local));
    });
  });
}

function clock() {
  const nodes = document.querySelectorAll<HTMLElement>("[data-clock]");
  if (!nodes.length) return;
  const tick = () => {
    const t = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    nodes.forEach((n) => (n.textContent = t));
  };
  tick();
  setInterval(tick, 1000);
}

/* ---------------------------------------------------------------- sticky header state */

function headers() {
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-header]"));
  if (!els.length) return;
  const apply = () => {
    const on = window.scrollY > 24;
    els.forEach((el) => el.classList.toggle("is-scrolled", on));
  };
  scrollSubs.push(apply);
  window.addEventListener("scroll", apply, { passive: true });
  window.addEventListener("resize", apply);
  apply();
}

/* ---------------------------------------------------------------- spotlight */

function spotlight() {
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-spotlight]"));
  if (!els.length) return;
  const set = (x: number, y: number) => {
    els.forEach((el) => {
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    });
  };
  set(window.innerWidth / 2, window.innerHeight * 0.42);
  window.addEventListener("pointermove", (e) => set(e.clientX, e.clientY));
}

/* ---------------------------------------------------------------- depth: parallax + deck */

function parallax() {
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
  if (!els.length) return;
  const update = () => {
    const vh = window.innerHeight;
    els.forEach((el) => {
      const speed = Number(el.dataset.parallax) || 0.2;
      const r = el.getBoundingClientRect();
      const off = r.top + r.height / 2 - vh / 2;
      el.style.transform = `translate3d(0, ${(-off * speed).toFixed(2)}px, 0)`;
    });
  };
  scrollSubs.push(update);
  window.addEventListener("resize", update);
  update();
}

function decks() {
  document.querySelectorAll<HTMLElement>("[data-deck]").forEach((wrap) => {
    const items = Array.from(wrap.querySelectorAll<HTMLElement>(".deck__item"));
    if (!items.length) return;
    const steps = items.length;
    const update = () => {
      const r = wrap.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      const idx = Math.min(steps - 1, Math.floor(p * steps * 0.9999));
      items.forEach((it, i) => it.classList.toggle("is-active", i === idx));
      wrap.style.setProperty("--step", String(idx + 1));
    };
    scrollSubs.push(update);
    update();
  });
}

/* ---------------------------------------------------------------- horizontal rails + drag */

function rails() {
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-rail]"));
  if (!els.length) return;
  const update = () => {
    els.forEach((el) => {
      const track = el.querySelector<HTMLElement>(".rail__track");
      if (!track) return;
      const dist = Math.max(0, track.scrollWidth - el.clientWidth + 0);
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      track.style.transform = `translate3d(${-p * dist}px, 0, 0)`;
    });
  };
  document.querySelectorAll<HTMLElement>("[data-rail] .rail__track").forEach((t) => {
    t.style.willChange = "transform";
  });
  scrollSubs.push(update);
  window.addEventListener("resize", update);
  update();
}

function dragscroll() {
  document.querySelectorAll<HTMLElement>("[data-drag]").forEach((el) => {
    let down = false, sx = 0, sl = 0, moved = false;
    el.addEventListener("pointerdown", (e) => {
      down = true; moved = false; sx = e.clientX; sl = el.scrollLeft;
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 3) moved = true;
      el.scrollLeft = sl - dx;
    });
    const up = () => { down = false; };
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("click", (e) => { if (moved) e.preventDefault(); }, true);
  });
}

/* ---------------------------------------------------------------- boot */

export function initKinetic() {
  smoothScroll();
  setupLines();
  reveals();
  scrambles();
  cursor();
  magnetics();
  tilts();
  velocityMarquees();
  focusLines();
  headers();
  spotlight();
  parallax();
  decks();
  rails();
  dragscroll();
  progress();
  clock();
  document.documentElement.classList.add("js-ready");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initKinetic);
} else {
  initKinetic();
}
