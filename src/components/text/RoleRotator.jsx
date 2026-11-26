import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { BEZIER } from '@/animations/presets';
import styles from './RoleRotator.module.css';

/**
 * Cycles through roles like a terminal line: "> Aspiring Full Stack Developer▍".
 * Screen readers get all roles at once (the animated text is hidden from them).
 * Reduced motion: shows the first role, no cycling.
 */
export function RoleRotator({ roles, interval = 2800, className }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced || roles.length < 2) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), interval);
    return () => clearInterval(id);
  }, [reduced, roles.length, interval]);

  return (
    <p className={`${styles.line} ${className ?? ''}`}>
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden="true" className={styles.visual}>
        <span className={styles.caret}>&gt;</span>
        <span className={styles.window}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={roles[index]}
              className={styles.role}
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ duration: 0.55, ease: BEZIER.outExpo }}
            >
              {roles[index]}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className={styles.cursor} />
      </span>
    </p>
  );
}
