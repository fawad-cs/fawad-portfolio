import { cn } from '@/utils/cn';
import styles from './MenuToggle.module.css';

/** Two-line menu button. Lines become an × when `open`. */
export function MenuToggle({ open, onClick, controls, className, ref }) {
  return (
    <button
      ref={ref}
      type="button"
      className={cn(styles.toggle, open && styles.open, className)}
      onClick={onClick}
      aria-expanded={open}
      aria-controls={controls}
      aria-label={open ? 'Close menu' : 'Open menu'}
      data-cursor="hover"
    >
      <span className={styles.lines} aria-hidden="true">
        <span />
        <span />
      </span>
    </button>
  );
}
