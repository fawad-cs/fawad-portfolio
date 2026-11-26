import { useId } from 'react';
import { motion } from 'motion/react';
import { MONOGRAM } from './paths';
import { BEZIER } from '@/animations/presets';

/**
 * The F monogram crossed by a launch trajectory.
 * - `animate`: draws the trajectory and drops the satellite in (used by the loader and first load).
 * - Colours come from CSS: `color` = letter ink, `--mark-accent` = trajectory/satellite (default neon).
 */
export function Monogram({ size = 32, animate = false, delay = 0, className, title }) {
  const maskId = `mono-mask-${useId().replace(/:/g, '')}`;
  const { viewBox, letter, trajectory, satellite } = MONOGRAM;
  const draw = animate
    ? { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 1.1, delay: delay + 0.2, ease: BEZIER.outExpo } }
    : {};
  const pop = animate
    ? { initial: { scale: 0, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { duration: 0.5, delay: delay + 1.05, ease: BEZIER.outExpo } }
    : {};
  const rise = animate
    ? { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: BEZIER.outExpo } }
    : {};

  return (
    <svg
      viewBox={viewBox}
      width={size}
      height={size}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          <rect width="64" height="64" fill="#fff" />
          <path d={trajectory} fill="none" stroke="#000" strokeWidth="7" />
        </mask>
      </defs>
      <motion.path d={letter} fill="currentColor" mask={`url(#${maskId})`} {...rise} />
      <motion.path
        d={trajectory}
        fill="none"
        stroke="var(--mark-accent, var(--neon))"
        strokeWidth="2.8"
        strokeLinecap="round"
        {...draw}
      />
      <motion.circle
        cx={satellite.cx}
        cy={satellite.cy}
        r={satellite.r}
        fill="var(--mark-accent, var(--neon))"
        style={{ transformOrigin: `${satellite.cx}px ${satellite.cy}px` }}
        {...pop}
      />
    </svg>
  );
}
