import { motion, useScroll, useSpring } from 'motion/react';
import styles from './ScrollProgress.module.css';

/** Thin violet line across the top of the screen showing how far down the page you are. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div className={styles.bar} style={{ scaleX }} aria-hidden="true" />;
}
