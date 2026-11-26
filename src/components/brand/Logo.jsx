import { Link } from 'react-router';
import { Monogram } from './Monogram';
import { Wordmark } from './Wordmark';
import { cn } from '@/utils/cn';
import styles from './Logo.module.css';

/**
 * Home link with monogram + wordmark. `compact` shows the monogram only.
 * `animate` plays the logo reveal (first load).
 */
export function Logo({ compact = false, animate = false, onClick, className }) {
  return (
    <Link to="/" className={cn(styles.logo, className)} aria-label="FAWAD — home" onClick={onClick} data-cursor="hover">
      <Monogram size={30} animate={animate} className={styles.mono} />
      {!compact && <Wordmark height={17} animate={animate} delay={0.25} className={styles.word} />}
    </Link>
  );
}
