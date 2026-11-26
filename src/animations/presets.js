/**
 * Motion presets — the "zero gravity" feel from the design system.
 * Slow out, soft settle, no bounce. Shared by GSAP and Motion for React.
 */

/** GSAP ease names */
export const EASE = {
  outExpo: 'expo.out',
  inOut: 'power3.inOut',
  out: 'power3.out',
};

/** Cubic-bezier arrays for Motion for React (same curves as tokens.css) */
export const BEZIER = {
  outExpo: [0.16, 1, 0.3, 1],
  inOut: [0.65, 0, 0.35, 1],
};

/** Seconds */
export const DURATION = {
  fast: 0.35,
  base: 0.7,
  reveal: 1.0,
  slow: 1.2,
};

export const STAGGER = {
  lines: 0.06,
  items: 0.08,
};

/** Reusable Motion for React variants */
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION.reveal, ease: BEZIER.outExpo } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DURATION.base, ease: BEZIER.outExpo } },
};
