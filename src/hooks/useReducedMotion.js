import { useMediaQuery } from './useMediaQuery';

/** True when the visitor asked the OS to reduce motion. Every animation must respect it. */
export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
