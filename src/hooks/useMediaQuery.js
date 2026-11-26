import { useCallback, useSyncExternalStore } from 'react';

/**
 * Subscribes to a CSS media query. Returns true/false and updates live.
 * Example: const isMobile = useMediaQuery('(max-width: 639px)');
 */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    [query],
  );

  const getSnapshot = () => window.matchMedia(query).matches;
  const getServerSnapshot = () => false;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Breakpoints from the design system. */
export const MEDIA = {
  mobile: '(max-width: 639px)',
  tablet: '(min-width: 640px) and (max-width: 1023px)',
  laptopUp: '(min-width: 1024px)',
  desktop: '(min-width: 1440px)',
  finePointer: '(hover: hover) and (pointer: fine)',
};
