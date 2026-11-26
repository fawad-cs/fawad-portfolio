import { motion } from 'motion/react';
import { WORDMARK } from './paths';
import { BEZIER } from '@/animations/presets';

/**
 * FΛWΛD wordmark. `animate` draws each letter's strokes in sequence, then drops the dot.
 * Ink = currentColor; dot = --mark-accent (default neon).
 */
export function Wordmark({ height = 18, animate = false, delay = 0, className, title }) {
  const { viewBox, strokeWidth, letters, dot } = WORDMARK;
  const width = (height * 336) / 64;

  return (
    <svg
      viewBox={viewBox}
      width={width}
      height={height}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeMiterlimit="10">
        {letters.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            {...(animate && {
              initial: { pathLength: 0, opacity: 0 },
              animate: { pathLength: 1, opacity: 1 },
              transition: {
                pathLength: { duration: 0.9, delay: delay + i * 0.09, ease: BEZIER.outExpo },
                opacity: { duration: 0.01, delay: delay + i * 0.09 },
              },
            })}
          />
        ))}
      </g>
      <motion.circle
        cx={dot.cx}
        cy={dot.cy}
        r={dot.r}
        fill="var(--mark-accent, var(--neon))"
        style={{ transformOrigin: `${dot.cx}px ${dot.cy}px` }}
        {...(animate && {
          initial: { scale: 0 },
          animate: { scale: 1 },
          transition: { duration: 0.5, delay: delay + letters.length * 0.09 + 0.5, ease: BEZIER.outExpo },
        })}
      />
    </svg>
  );
}
