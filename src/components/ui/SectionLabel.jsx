import { cn } from '@/utils/cn';
import styles from './SectionLabel.module.css';

/**
 * Mono "Mission Log" label: <SectionLabel log="03" title="Projects" note="Selected work" />
 * renders "LOG 03 / PROJECTS — SELECTED WORK".
 */
export function SectionLabel({ log, title, note, as: Tag = 'p', className }) {
  return (
    <Tag className={cn('mono-label', styles.label, className)}>
      {log && <span>LOG {log}</span>}
      {log && title && <span className={styles.slash}> / </span>}
      {title && <span>{title}</span>}
      {note && (
        <>
          <span className={styles.dash}> — </span>
          <span>{note}</span>
        </>
      )}
    </Tag>
  );
}
