/**
 * Magnetic Field engine (Canvas 2D, no dependencies).
 * A grid of points on springs. The pointer pushes (or pulls) nearby points; ripples push points
 * outward as a ring expands. The loop sleeps when everything is at rest.
 */
const LAV = [196, 181, 253];
const NEON = [168, 85, 247];

export function createMagneticField(canvas, initial = {}) {
  const ctx = canvas.getContext('2d');
  const settings = { radius: 150, strength: 1, spacing: 26, mode: 'repel', ...initial };
  const pointer = { x: -9999, y: -9999, active: false };
  let points = [];
  let ripples = [];
  let w = 0;
  let h = 0;
  let dpr = 1;
  let raf = 0;
  let running = false;
  let dirty = true;

  function build() {
    points = [];
    const s = settings.spacing;
    const cols = Math.floor(w / s);
    const rows = Math.floor(h / s);
    const ox = (w - (cols - 1) * s) / 2;
    const oy = (h - (rows - 1) * s) / 2;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const hx = ox + i * s;
        const hy = oy + j * s;
        points.push({ hx, hy, x: hx, y: hy, vx: 0, vy: 0 });
      }
    }
    dirty = true;
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
    draw();
  }

  function step() {
    const { radius, strength, mode } = settings;
    const r2 = radius * radius;
    const dir = mode === 'attract' ? -1 : 1;
    let moving = false;

    for (const r of ripples) r.r += 7;
    ripples = ripples.filter((r) => r.r < Math.hypot(w, h));

    for (const p of points) {
      let fx = (p.hx - p.x) * 0.055;
      let fy = (p.hy - p.y) * 0.055;

      if (pointer.active) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < r2 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const f = (1 - d / radius) ** 2 * strength * 3.2 * dir;
          fx += (dx / d) * f;
          fy += (dy / d) * f;
        }
      }

      for (const r of ripples) {
        const dx = p.hx - r.x;
        const dy = p.hy - r.y;
        const d = Math.hypot(dx, dy) || 1;
        const band = Math.abs(d - r.r);
        if (band < 34) {
          const f = (1 - band / 34) * r.power * (1 - r.r / Math.hypot(w, h));
          fx += (dx / d) * f;
          fy += (dy / d) * f;
        }
      }

      p.vx = (p.vx + fx) * 0.86;
      p.vy = (p.vy + fy) * 0.86;
      p.x += p.vx;
      p.y += p.vy;
      if (!moving && (Math.abs(p.vx) > 0.02 || Math.abs(p.vy) > 0.02 || Math.abs(p.x - p.hx) > 0.05)) moving = true;
    }
    return moving || ripples.length > 0 || pointer.active;
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const p of points) {
      const disp = Math.hypot(p.x - p.hx, p.y - p.hy);
      const t = Math.min(disp / 28, 1);
      const size = 1 + t * 2.2;
      const r = Math.round(LAV[0] + (NEON[0] - LAV[0]) * t);
      const g = Math.round(LAV[1] + (NEON[1] - LAV[1]) * t);
      const b = Math.round(LAV[2] + (NEON[2] - LAV[2]) * t);
      ctx.fillStyle = `rgba(${r},${g},${b},${0.28 + t * 0.72})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop() {
    if (!running) return;
    const active = step();
    if (active || dirty) {
      draw();
      dirty = false;
    }
    raf = requestAnimationFrame(loop);
  }

  return {
    resize,
    start() {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    setPointer(x, y) {
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
    },
    leave() {
      pointer.active = false;
    },
    ripple(x, y, power = 6) {
      ripples.push({ x, y, r: 0, power });
    },
    set(next) {
      const rebuild = next.spacing && next.spacing !== settings.spacing;
      Object.assign(settings, next);
      if (rebuild) build();
      dirty = true;
    },
    reset() {
      ripples = [];
      build();
    },
    get size() {
      return { w, h };
    },
  };
}
