import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Monogram } from '@/components/brand/Monogram';
import { Wordmark } from '@/components/brand/Wordmark';
import { useLoader } from '@/context/LoaderContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { preloadHeroScene } from '@/three/preload';
import { BEZIER } from '@/animations/presets';
import styles from './Loader.module.css';

const FAILSAFE_MS = 4000; // the loader always starts leaving by this point, whatever happens

/**
 * Cinematic intro, first visit per session only.
 * The percentage reflects REAL work: fonts loaded, 3D code downloaded, first 3D frame drawn
 * (the last two only on the homepage). Nothing is delayed artificially; a 4s failsafe
 * guarantees it always finishes.
 */
export function Loader() {
  const { showLoader, introDone, finishIntro, sceneReady } = useLoader();
  const { pathname } = useLocation();
  const reduced = useReducedMotion();
  const [isHome] = useState(pathname === '/');
  const [checks, setChecks] = useState({ fonts: false, code: !isHome, scene: !isHome });
  const [shown, setShown] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const target = useRef(0);
  const shownRef = useRef(0);

  // Real checks
  useEffect(() => {
    if (!showLoader) return undefined;
    let alive = true;
    document.fonts?.ready.then(() => alive && setChecks((c) => ({ ...c, fonts: true })));
    if (isHome) {
      preloadHeroScene()
        .then(() => alive && setChecks((c) => ({ ...c, code: true })))
        .catch(() => alive && setChecks((c) => ({ ...c, code: true, scene: true })));
    }
    const failsafe = setTimeout(() => {
      if (!alive) return;
      setChecks({ fonts: true, code: true, scene: true });
      setShown(100);
      setLeaving(true);
    }, FAILSAFE_MS);
    return () => {
      alive = false;
      clearTimeout(failsafe);
    };
  }, [showLoader, isHome]);

  const status = { ...checks, scene: checks.scene || sceneReady };
  const percent = Math.round((Object.values(status).filter(Boolean).length / 3) * 100);
  useEffect(() => {
    target.current = percent;
  }, [percent]);

  // Counter eases toward the real progress — time-based, so slow devices don't slow it down
  useEffect(() => {
    if (!showLoader || introDone) return undefined;
    let raf;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      setShown((s) => {
        const gap = target.current - s;
        const next = reduced ? target.current : Math.min(target.current, s + Math.max(120 * dt, gap * 6 * dt));
        shownRef.current = next;
        return next;
      });
      if (target.current < 100 || shownRef.current < 100) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [showLoader, introDone, reduced]);

  // Leave once the counter reaches 100
  useEffect(() => {
    if (shown >= 100 && !leaving) {
      const t = setTimeout(() => setLeaving(true), reduced ? 0 : 250);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [shown, leaving, reduced]);

  if (!showLoader) return null;

  const value = Math.floor(shown);

  return (
    <AnimatePresence onExitComplete={finishIntro}>
      {!leaving && (
        <motion.div
          className={styles.loader}
          role="status"
          aria-live="polite"
          aria-label={`Loading FAWAD portfolio, ${value} percent`}
          initial={{ opacity: 1 }}
          exit={reduced ? { opacity: 0, transition: { duration: 0.2 } } : { y: '-100%', transition: { duration: 0.9, ease: BEZIER.inOut } }}
        >
          <div className={styles.atmosphere} aria-hidden="true" />

          <p className={`mono-label ${styles.top}`}>
            LOG 00 / <span className={styles.violet}>Pre-flight check</span>
          </p>

          <div className={styles.center}>
            <Monogram size={72} animate={!reduced} className={styles.mono} />
            <Wordmark height={26} animate={!reduced} delay={0.35} className={styles.word} />
          </div>

          <ul role="list" className={styles.checks} aria-hidden="true">
            <li className={status.fonts ? styles.ok : undefined}>Typography</li>
            <li className={status.code ? styles.ok : undefined}>Systems</li>
            <li className={status.scene ? styles.ok : undefined}>Orbit</li>
          </ul>

          <div className={styles.bottom} aria-hidden="true">
            <div className={styles.track}>
              <span className={styles.fill} style={{ transform: `scaleX(${shown / 100})` }} />
            </div>
            <p className={styles.count}>
              {String(value).padStart(3, '0')}
              <span>%</span>
            </p>
          </div>

          <span className={styles.edge} aria-hidden="true" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
