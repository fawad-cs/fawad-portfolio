import { siteConfig } from '@/config/site.config';
import { cn } from '@/utils/cn';
import styles from './StatusBadge.module.css';

/** "Available for Internships & Collaboration" pill with a slow success-green ping. */
export function StatusBadge({ label, className }) {
  const { isAvailable, label: defaultLabel } = siteConfig.availability;
  if (!isAvailable) return null;
  return (
    <p className={cn(styles.badge, className)}>
      <span className={styles.dot} aria-hidden="true" />
      {label ?? defaultLabel}
    </p>
  );
}
