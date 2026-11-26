import { useRef } from 'react';
import { SectionLabel } from './SectionLabel';
import { SplitReveal } from '@/components/text/SplitReveal';
import { useScrollReveal } from '@/animations/reveals';
import { cn } from '@/utils/cn';
import styles from './PageHero.module.css';

/**
 * Opening section for inner pages.
 *  - log / label / note → mono "LOG 03 / WORK — SELECTED PROJECTS"
 *  - title (node)       → huge display headline, revealed line by line on arrival
 *  - lead               → intro paragraph
 *  - backdrop           → anything placed behind the text (a 3D scene, an SVG constellation…)
 *  - children           → extra content under the lead (buttons, meta rows)
 *  - compact            → shorter hero for detail pages
 */
export function PageHero({ log, label, note, title, lead, backdrop, children, compact = false, id = 'page-title', className }) {
  const ref = useRef(null);
  useScrollReveal(ref, { start: 'top 98%' });

  return (
    <section ref={ref} className={cn(styles.hero, compact && styles.compact, backdrop && styles.withBackdrop, className)} aria-labelledby={id}>
      {backdrop && (
        <div className={styles.backdrop} aria-hidden="true">
          {backdrop}
        </div>
      )}
      {backdrop && <div className={styles.shade} aria-hidden="true" />}

      <div className={`container ${styles.inner}`}>
        <div data-reveal>
          <SectionLabel log={log} title={label} note={note} />
        </div>
        <SplitReveal as="h1" id={id} trigger="mount" delay={0.05} className={styles.title}>
          {title}
        </SplitReveal>
        {lead && (
          <p className={styles.lead} data-reveal>
            {lead}
          </p>
        )}
        {children && (
          <div className={styles.extra} data-reveal>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
