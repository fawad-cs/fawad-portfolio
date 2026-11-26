import { useState } from 'react';
import { isFilled } from '@/utils/content';
import { cn } from '@/utils/cn';
import styles from './SmartImage.module.css';

/**
 * Image that never breaks: lazy-loaded, async-decoded, with a designed placeholder when the
 * path is empty/TODO or the file is missing. The placeholder shows `label` (e.g. the project
 * title) as large outline type over a soft glow in `accent`.
 *
 * <SmartImage src={project.cover} alt="…" label={project.title} accent={project.accent} ratio="16 / 10" />
 */
export function SmartImage({ src, alt = '', label, accent = '#8b5cf6', ratio = '16 / 10', priority = false, note = 'Visual · coming soon', className, sizes }) {
  const [failed, setFailed] = useState(false);
  const usable = isFilled(src) && !failed;

  return (
    <div className={cn(styles.frame, className)} style={{ aspectRatio: ratio, '--accent': accent }}>
      {usable ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          sizes={sizes}
          className={styles.img}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className={styles.placeholder} role={alt ? 'img' : undefined} aria-label={alt || undefined}>
          <span className={styles.glow} aria-hidden="true" />
          <span className={styles.grid} aria-hidden="true" />
          {label && (
            <span className={styles.label} aria-hidden="true">
              {label}
            </span>
          )}
          <span className={styles.note} aria-hidden="true">
            {note}
          </span>
        </div>
      )}
    </div>
  );
}
