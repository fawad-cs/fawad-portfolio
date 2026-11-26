import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useLenis } from 'lenis/react';
import { ArrowUp } from 'lucide-react';
import { useSound } from '@/context/SoundContext';
import { BEZIER } from '@/animations/presets';
import styles from './BackToTop.module.css';

const RADIUS = 21;

/**
 * Floating back-to-top button. Appears after scrolling ~1.5 screens and hides again near the
 * footer (which has its own back-to-top control). Its ring fills with page progress.
 */
export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const lenis = useLenis();
  const { play } = useSound();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const remaining = document.documentElement.scrollHeight - (y + window.innerHeight);
    setVisible(y > window.innerHeight * 1.5 && remaining > 360);
  });

  const toTop = () => {
    play('whoosh');
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className={styles.button}
          onClick={toTop}
          aria-label="Back to top"
          data-cursor="hover"
          initial={{ opacity: 0, scale: 0.6, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 16 }}
          transition={{ duration: 0.5, ease: BEZIER.outExpo }}
        >
          <svg className={styles.ring} viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r={RADIUS} className={styles.track} />
            <motion.circle
              cx="24"
              cy="24"
              r={RADIUS}
              className={styles.progress}
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp size={18} strokeWidth={1.9} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
