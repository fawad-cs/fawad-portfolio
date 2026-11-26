import { useEffect } from 'react';
import { useLenis } from 'lenis/react';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Accessible overlay behaviour for the menus:
 * - Escape closes · Tab/Shift+Tab stay inside · first link focused on open
 * - focus returns to the toggle button on close
 * - page scrolling paused while open (Lenis or native)
 */
export function useMenuBehavior({ open, onClose, containerRef, returnFocusRef }) {
  const lenis = useLenis();

  useEffect(() => {
    if (!open) return undefined;
    const container = containerRef.current;
    const returnTo = returnFocusRef?.current;

    // pause page scroll
    lenis?.stop();
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    // focus first link after the entrance starts
    const focusTimer = setTimeout(() => {
      const first = container?.querySelector('[data-menu-first]') ?? container?.querySelector(FOCUSABLE);
      first?.focus({ preventScroll: true });
    }, 60);

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !container) return;
      const items = [...container.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);

    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = prevOverflow;
      lenis?.start();
      // Return focus to the toggle only if nothing else claimed it
      // (after choosing a page, the page transition has already focused <main>).
      const active = document.activeElement;
      if (!active || active === document.body || container?.contains(active)) {
        returnTo?.focus({ preventScroll: true });
      }
    };
  }, [open, onClose, containerRef, returnFocusRef, lenis]);
}
