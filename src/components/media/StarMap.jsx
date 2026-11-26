import { useMemo } from 'react';
import styles from './StarMap.module.css';

function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const pct = (v) => `${v}%`;

/**
 * Lightweight SVG sky (no WebGL): a fine coordinate grid, scattered stars and constellation
 * lines. Coordinates are percentages, so stars stay perfectly round at any size.
 * The first `lit` constellation points glow violet; the rest are hollow (still to come).
 *
 * <StarMap seed={4} stars={90} constellations={[[[62,30],[70,44],[82,38]]]} lit={2} />
 */
export function StarMap({ seed = 3, stars = 80, constellations = [], lit = 0, grid = true, className }) {
  const field = useMemo(() => {
    const rand = seeded(seed);
    return Array.from({ length: stars }, (_, i) => ({
      id: i,
      x: +(rand() * 100).toFixed(2),
      y: +(rand() * 100).toFixed(2),
      r: rand() > 0.92 ? 1.5 : 0.6 + rand() * 0.5,
      o: +(0.25 + rand() * 0.6).toFixed(2),
      d: +(rand() * 6).toFixed(2),
    }));
  }, [seed, stars]);

  const nodes = useMemo(() => {
    let n = 0;
    return constellations.map((points) => points.map(([x, y]) => ({ x, y, lit: n++ < lit })));
  }, [constellations, lit]);

  return (
    <svg className={`${styles.map} ${className ?? ''}`} width="100%" height="100%" aria-hidden="true" focusable="false">
      {grid && (
        <g className={styles.grid}>
          {[10, 20, 30, 40, 50, 60, 70, 80, 90].map((v) => (
            <g key={v}>
              <line x1={pct(v)} y1="0" x2={pct(v)} y2="100%" />
              <line x1="0" y1={pct(v)} x2="100%" y2={pct(v)} />
            </g>
          ))}
        </g>
      )}
      {field.map((s) => (
        <circle
          key={s.id}
          cx={pct(s.x)}
          cy={pct(s.y)}
          r={s.r}
          className={styles.star}
          style={{ opacity: s.o, animationDelay: `${s.d}s` }}
        />
      ))}
      {nodes.map((points, ci) => (
        <g key={ci} className={styles.constellation}>
          {points.slice(1).map((p, i) => (
            <line key={i} x1={pct(points[i].x)} y1={pct(points[i].y)} x2={pct(p.x)} y2={pct(p.y)} />
          ))}
          {points.map((p, pi) => (
            <circle key={pi} cx={pct(p.x)} cy={pct(p.y)} r={p.lit ? 4 : 3.5} className={p.lit ? styles.lit : styles.node} />
          ))}
        </g>
      ))}
    </svg>
  );
}
