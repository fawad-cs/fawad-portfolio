import styles from './ControlGrid.module.css';

/**
 * Mission-control backdrop (pure CSS, no WebGL): a perspective grid floor, a slow scan line
 * and a few readout labels. Used behind the Services hero.
 */
export function ControlGrid({ count }) {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <div className={styles.floor} />
      <div className={styles.scan} />
      <span className={`${styles.readout} ${styles.r1}`}>SYS · ONLINE</span>
      {typeof count === 'number' && (
        <span className={`${styles.readout} ${styles.r2}`}>CAPABILITIES · {String(count).padStart(2, '0')}</span>
      )}
      <span className={`${styles.readout} ${styles.r3}`}>CHANNEL · OPEN</span>
      <span className={styles.reticle} />
    </div>
  );
}
