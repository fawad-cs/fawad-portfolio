import { cn } from '@/utils/cn';
import styles from './EmptyState.module.css';

/**
 * Designed "empty slot" — used where real content will appear later (achievements, journal…).
 * It never pretends there is content.
 */
export function EmptyState({ label = 'Empty slot', title, text, children, compact = false, className }) {
  return (
    <div className={cn(styles.empty, compact && styles.compact, className)}>
      <span className={styles.star} aria-hidden="true" />
      <p className="mono-label">{label}</p>
      {title && <p className={styles.title}>{title}</p>}
      {text && <p className={styles.text}>{text}</p>}
      {children}
    </div>
  );
}
