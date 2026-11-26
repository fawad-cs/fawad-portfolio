import styles from './ExperimentPoster.module.css';

/**
 * Lightweight illustrated poster for an experiment card (SVG/CSS only — the live experiment
 * loads on its own page). Animates gently when the card is hovered.
 */
export function ExperimentPoster({ component, title, accent = '#8b5cf6' }) {
  const art = {
    MagneticField: <FieldArt />,
    OrbLab: <OrbArt />,
    TypeLab: <TypeArt />,
    WarpDrive: <WarpArt />,
    OrbitSandbox: <OrbitArt />,
  }[component] ?? <ExternalArt title={title} />;

  return (
    <div className={styles.poster} style={{ '--accent': accent }} aria-hidden="true">
      {art}
    </div>
  );
}

function buildDots() {
  const out = [];
  const cx = 250;
  const cy = 120;
  for (let j = 0; j < 11; j++) {
    for (let i = 0; i < 18; i++) {
      let x = 20 + i * 21.5;
      let y = 20 + j * 21;
      const dx = x - cx;
      const dy = y - cy;
      const d = Math.hypot(dx, dy);
      let t = 0;
      if (d < 90 && d > 0) {
        t = (1 - d / 90) ** 2;
        x += (dx / d) * t * 38;
        y += (dy / d) * t * 38;
      }
      out.push({ x, y, t, k: `${i}-${j}` });
    }
  }
  return out;
}
const DOTS = buildDots();

function buildLines() {
  let s = 9;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  return Array.from({ length: 70 }, (_, i) => {
    const a = rand() * Math.PI * 2;
    const r0 = 18 + rand() * 60;
    const len = 20 + rand() * 90;
    return {
      k: i,
      x1: 200 + Math.cos(a) * r0,
      y1: 125 + Math.sin(a) * r0 * 0.7,
      x2: 200 + Math.cos(a) * (r0 + len),
      y2: 125 + Math.sin(a) * (r0 + len) * 0.7,
      o: 0.3 + rand() * 0.7,
    };
  });
}
const LINES = buildLines();

function FieldArt() {
  const dots = DOTS;
  return (
    <svg viewBox="0 0 400 250" className={styles.svg}>
      {dots.map((d) => (
        <circle key={d.k} cx={d.x} cy={d.y} r={1.4 + d.t * 2.4} className={d.t > 0.05 ? styles.hot : styles.dot} />
      ))}
      <circle cx="250" cy="120" r="6" className={styles.cursor} />
      <circle cx="250" cy="120" r="40" className={styles.ripple} />
    </svg>
  );
}

function OrbArt() {
  return (
    <svg viewBox="0 0 400 250" className={styles.svg}>
      <defs>
        <radialGradient id="orb-core" cx="45%" cy="40%" r="60%">
          <stop offset="0" stopColor="#0b0716" />
          <stop offset="0.7" stopColor="#3b1d8f" />
          <stop offset="1" stopColor="#a855f7" />
        </radialGradient>
      </defs>
      <g className={styles.spinSlow}>
        <polygon points="200,40 278,85 278,165 200,210 122,165 122,85" className={styles.wire} />
        <path d="M122 85 L200 125 L278 85 M200 125 L200 210" className={styles.wire} />
      </g>
      <circle cx="200" cy="125" r="62" fill="url(#orb-core)" className={styles.orb} />
      <ellipse cx="200" cy="125" rx="120" ry="28" className={styles.ring} />
    </svg>
  );
}

function TypeArt() {
  return (
    <div className={styles.type}>
      <span className={styles.typeA}>Aa</span>
      <span className={styles.axes}>
        wght 100–900 · wdth 62–125
      </span>
    </div>
  );
}

function WarpArt() {
  const lines = LINES;
  return (
    <svg viewBox="0 0 400 250" className={`${styles.svg} ${styles.warp}`}>
      {lines.map((l) => (
        <line key={l.k} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} style={{ opacity: l.o }} className={styles.streak} />
      ))}
      <circle cx="200" cy="125" r="10" className={styles.core} />
    </svg>
  );
}

function OrbitArt() {
  return (
    <svg viewBox="0 0 400 250" className={styles.svg}>
      <defs>
        <radialGradient id="sun-glow">
          <stop offset="0" stopColor="#f4f2fa" />
          <stop offset="0.25" stopColor="#c4b5fd" />
          <stop offset="0.6" stopColor="rgba(124,58,237,0.35)" />
          <stop offset="1" stopColor="rgba(124,58,237,0)" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="125" rx="70" ry="34" className={styles.orbitPath} />
      <ellipse cx="200" cy="125" rx="120" ry="58" className={styles.orbitPath} />
      <ellipse cx="200" cy="125" rx="170" ry="84" className={styles.orbitPath} />
      <circle cx="200" cy="125" r="42" fill="url(#sun-glow)" />
      <g className={styles.spin}>
        <circle cx="270" cy="125" r="5" className={styles.planet} />
        <circle cx="80" cy="125" r="7" className={styles.planetAlt} />
        <circle cx="200" cy="41" r="4" className={styles.planet} />
      </g>
    </svg>
  );
}

function ExternalArt({ title }) {
  return (
    <div className={styles.type}>
      <span className={styles.brackets}>{'{ }'}</span>
      <span className={styles.axes}>{title}</span>
    </div>
  );
}
