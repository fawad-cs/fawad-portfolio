/**
 * Device capability checks used to choose the 3D quality tier.
 * The tier only controls rendering cost (particles, pixel ratio, effects) — never layout.
 */

export const isBrowser = typeof window !== 'undefined';

export function prefersReducedMotion() {
  return isBrowser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isTouchDevice() {
  return isBrowser && window.matchMedia('(hover: none), (pointer: coarse)').matches;
}

/**
 * 'high'   — large screen, 8+ cores, 8GB+ memory (when reported)
 * 'medium' — laptops and capable tablets
 * 'low'    — phones, low-memory devices, or reduced motion
 */
export function getQualityTier() {
  if (!isBrowser) return 'medium';
  if (prefersReducedMotion()) return 'low';

  const width = window.innerWidth;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4; // Chrome only; others fall back to 4
  const touch = isTouchDevice();

  if (width < 640 || memory <= 2 || cores <= 2) return 'low';
  if (touch && width < 1024) return 'low';
  if (width >= 1440 && cores >= 8 && memory >= 8 && !touch) return 'high';
  return 'medium';
}

/** Rendering budgets per tier, read by the 3D scenes. */
export const QUALITY = {
  high: { dpr: [1, 2], particles: 3000, stars: 2500, antialias: true },
  medium: { dpr: [1, 1.5], particles: 1500, stars: 1500, antialias: true },
  low: { dpr: [1, 1], particles: 400, stars: 600, antialias: false },
};
