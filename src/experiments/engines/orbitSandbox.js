/**
 * Orbit Sandbox engine (Canvas 2D). A star at the centre pulls every planet toward it.
 * Fixed small physics steps keep orbits stable. Planets falling into the star are absorbed;
 * planets flying far away are removed.
 */
const COLORS = ['#c4b5fd', '#a855f7', '#f4f2fa', '#8b5cf6', '#e9d5ff'];
const MAX_BODIES = 40;
const STAR_R = 18;

export function createOrbitSandbox(canvas, { onCount } = {}) {
  const ctx = canvas.getContext('2d');
  const settings = { gravity: 1, trails: true, paused: false };
  let bodies = [];
  let w = 0;
  let h = 0;
  let dpr = 1;
  let raf = 0;
  let running = false;
  let aim = null; // { x0, y0, x1, y1 } while dragging
  let colorIndex = 0;
  let starPulse = 0;

  // G·M of the star in px³/s². At gravity 1, a planet 150px out completes an orbit in about 8 s.
  const mu = () => 2.0e6 * settings.gravity;
  const center = () => ({ x: w / 2, y: h / 2 });

  function report() {
    onCount?.(bodies.length);
  }

  function addBody(x, y, vx, vy) {
    bodies.push({
      x,
      y,
      vx,
      vy,
      r: 3 + Math.random() * 4,
      color: COLORS[colorIndex++ % COLORS.length],
      trail: [],
    });
    if (bodies.length > MAX_BODIES) bodies.shift();
    report();
  }

  /** Adds a planet at (x, y) on a circular orbit (counter-clockwise). */
  function addOrbiting(x, y, factor = 1) {
    const c = center();
    const dx = x - c.x;
    const dy = y - c.y;
    const d = Math.max(Math.hypot(dx, dy), STAR_R * 2.5);
    const v = Math.sqrt(mu() / d) * factor; // circular-orbit speed
    addBody(x, y, (-dy / d) * v, (dx / d) * v);
  }

  function seed() {
    bodies = [];
    const c = center();
    const base = Math.min(w, h);
    [0.18, 0.28, 0.4].forEach((k, i) => {
      const a = i * 2.1;
      addOrbiting(c.x + Math.cos(a) * base * k, c.y + Math.sin(a) * base * k);
    });
  }

  function resize() {
    const oldW = w;
    const oldH = h;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!oldW) seed();
    else {
      // keep planets around the (moved) star
      const ox = (w - oldW) / 2;
      const oy = (h - oldH) / 2;
      bodies.forEach((b) => {
        b.x += ox;
        b.y += oy;
        b.trail = [];
      });
    }
    draw();
  }

  function physics(dt) {
    const c = center();
    const m = mu();
    const steps = 6;
    const h2 = dt / steps;
    for (let s = 0; s < steps; s++) {
      for (const b of bodies) {
        const dx = c.x - b.x;
        const dy = c.y - b.y;
        const d2 = dx * dx + dy * dy;
        const d = Math.sqrt(d2);
        const a = m / Math.max(d2, 400);
        b.vx += (dx / d) * a * h2;
        b.vy += (dy / d) * a * h2;
        b.x += b.vx * h2;
        b.y += b.vy * h2;
      }
    }
    const before = bodies.length;
    const far = Math.max(w, h) * 1.6;
    bodies = bodies.filter((b) => {
      const d = Math.hypot(b.x - c.x, b.y - c.y);
      if (d < STAR_R + b.r * 0.5) {
        starPulse = 1;
        return false;
      }
      return d < far;
    });
    if (bodies.length !== before) report();

    for (const b of bodies) {
      if (settings.trails) {
        b.trail.push(b.x, b.y);
        if (b.trail.length > 140) b.trail.splice(0, 2);
      } else if (b.trail.length) b.trail = [];
    }
  }

  function draw() {
    const c = center();
    ctx.clearRect(0, 0, w, h);

    // faint orbit guides
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.08)';
    ctx.lineWidth = 1;
    for (let r = 80; r < Math.max(w, h); r += 80) {
      ctx.beginPath();
      ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // trails
    for (const b of bodies) {
      const t = b.trail;
      if (t.length < 4) continue;
      for (let i = 2; i < t.length; i += 2) {
        ctx.strokeStyle = b.color;
        ctx.globalAlpha = (i / t.length) * 0.5;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(t[i - 2], t[i - 1]);
        ctx.lineTo(t[i], t[i + 1]);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    // star
    const glow = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, STAR_R * (5 + starPulse * 3));
    glow.addColorStop(0, 'rgba(244, 242, 250, 0.95)');
    glow.addColorStop(0.18, 'rgba(196, 181, 253, 0.8)');
    glow.addColorStop(0.45, 'rgba(124, 58, 237, 0.35)');
    glow.addColorStop(1, 'rgba(124, 58, 237, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(c.x, c.y, STAR_R * (5 + starPulse * 3), 0, Math.PI * 2);
    ctx.fill();
    starPulse *= 0.92;

    // planets
    for (const b of bodies) {
      ctx.shadowColor = b.color;
      ctx.shadowBlur = 12;
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;

    // aim line while dragging
    if (aim) {
      ctx.strokeStyle = 'rgba(196, 181, 253, 0.9)';
      ctx.setLineDash([5, 6]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(aim.x0, aim.y0);
      ctx.lineTo(aim.x1, aim.y1);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#f4f2fa';
      ctx.beginPath();
      ctx.arc(aim.x0, aim.y0, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  let last = 0;
  function loop(now) {
    if (!running) return;
    const dt = Math.min((now - last) / 1000 || 0, 1 / 30);
    last = now;
    if (!settings.paused) physics(dt);
    draw();
    raf = requestAnimationFrame(loop);
  }

  return {
    resize,
    start() {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    set(next) {
      Object.assign(settings, next);
      if (!running) draw();
    },
    beginAim(x, y) {
      aim = { x0: x, y0: y, x1: x, y1: y };
    },
    moveAim(x, y) {
      if (aim) {
        aim.x1 = x;
        aim.y1 = y;
      }
    },
    endAim() {
      if (!aim) return;
      const dx = aim.x1 - aim.x0;
      const dy = aim.y1 - aim.y0;
      if (Math.hypot(dx, dy) < 10) addOrbiting(aim.x0, aim.y0);
      else addBody(aim.x0, aim.y0, dx * 2.2, dy * 2.2);
      aim = null;
    },
    cancelAim() {
      aim = null;
    },
    addRandom() {
      const c = center();
      const a = Math.random() * Math.PI * 2;
      const d = Math.min(w, h) * (0.15 + Math.random() * 0.3);
      addOrbiting(c.x + Math.cos(a) * d, c.y + Math.sin(a) * d, 0.85 + Math.random() * 0.3);
    },
    clear() {
      bodies = [];
      report();
    },
    reseed() {
      seed();
    },
  };
}
