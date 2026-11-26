import { cn } from '@/utils/cn';
import styles from './Tag.module.css';

/** Mono tech tag. `upcoming` = dashed "next chapter" style (PHP, Laravel). */
export function Tag({ children, upcoming = false, className }) {
  return <span className={cn('mono-tag', styles.tag, upcoming && styles.upcoming, className)}>{children}</span>;
}
