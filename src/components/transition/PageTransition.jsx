import { useEffect, useRef, useState } from 'react';
import { useLocation, useOutlet } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { useLenis } from 'lenis/react';
import { Footer } from '@/components/footer/Footer';
import { ScrollTrigger } from '@/animations/gsap';
import { BEZIER } from '@/animations/presets';
import { navigation, extraLogs } from '@/config/navigation.config';
import { useSound } from '@/context/SoundContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './PageTransition.module.css';

/** Mission Log label for the curtain, e.g. "LOG 03 / WORK". */
function logLabel(pathname) {
  const exact = navigation.find((n) => n.path === pathname);
  if (exact) return `LOG ${exact.log} / ${exact.label}`;
  if (pathname.startsWith('/projects/')) return `LOG ${extraLogs.projectDetail} / Project`;
  if (pathname.startsWith('/journal/')) return 'LOG 09 / Journal';
  if (pathname.startsWith('/playground/')) return `LOG ${extraLogs.experiment} / Experiment`;
  return 'LOG 404 / Signal lost';
}

/** Keeps the page that is leaving on screen while its exit animation runs. */
function FrozenOutlet({ outlet }) {
  const [frozen] = useState(outlet);
  return frozen;
}

function scrollToTarget(lenis, hash) {
  const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
  if (target) {
    if (lenis) lenis.scrollTo(target, { offset: -96, immediate: true, force: true });
    else target.scrollIntoView();
  } else if (lenis) {
    lenis.scrollTo(0, { immediate: true, force: true });
  } else {
    window.scrollTo(0, 0);
  }
}

/**
 * Page transitions. Old page: content fades while a curtain rises from the bottom.
 * New page: the curtain lifts away, showing the destination's log label.
 * After the swap: scroll to top (or #hash), move focus to <main>, refresh ScrollTrigger.
 * Reduced motion: a short cross-fade only.
 */
export function PageTransition() {
  const location = useLocation();
  const outlet = useOutlet();
  const lenis = useLenis();
  const { play } = useSound();
  const reduced = useReducedMotion();
  const firstPath = useRef(location.pathname);

  // Sound on navigation (not on first load)
  useEffect(() => {
    if (location.pathname !== firstPath.current) play('whoosh');
  }, [location.pathname, play]);

  // Same-page hash links (e.g. /about#education)
  useEffect(() => {
    if (location.hash) scrollToTarget(lenis, location.hash);
  }, [location.hash, lenis]);

  const onExitComplete = () => {
    scrollToTarget(lenis, location.hash);
    document.getElementById('main')?.focus({ preventScroll: true });
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  const fade = reduced
    ? { duration: 0.2 }
    : { duration: 0.5, ease: BEZIER.inOut };

  return (
    <AnimatePresence mode="wait" initial={false} onExitComplete={onExitComplete}>
      {/* Outer wrapper has no opacity of its own, so the fixed curtains stay solid and above the page. */}
      <motion.div key={location.pathname} className={styles.page}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { ...fade, delay: reduced ? 0 : 0.1 } }}
          exit={{ opacity: reduced ? 0 : 0.4, transition: fade }}
        >
          <FrozenOutlet outlet={outlet} />
          <Footer />
        </motion.div>

        {!reduced && (
          <>
            {/* rises over the leaving page */}
            <motion.div
              className={styles.curtain}
              style={{ originY: 1 }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 0 }}
              exit={{ scaleY: 1, transition: { duration: 0.55, ease: BEZIER.inOut } }}
              aria-hidden="true"
            >
              <span className={styles.edge} />
            </motion.div>

            {/* lifts off the arriving page */}
            <motion.div
              className={styles.curtain}
              style={{ originY: 0 }}
              initial={{ scaleY: 1 }}
              animate={{ scaleY: 0, transition: { duration: 0.75, ease: BEZIER.outExpo, delay: 0.15 } }}
              exit={{ scaleY: 0 }}
              aria-hidden="true"
            >
              <motion.span
                className={styles.label}
                initial={{ opacity: 1, y: 0 }}
                animate={{ opacity: 0, y: -12, transition: { duration: 0.3, delay: 0.05 } }}
              >
                {logLabel(location.pathname)}
              </motion.span>
            </motion.div>
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
