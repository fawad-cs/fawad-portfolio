import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { ExperimentPoster } from '@/components/media/ExperimentPoster';
import { cn } from '@/utils/cn';
import styles from './ExperimentCard.module.css';

/** Playground card — illustrated poster, code, title, tagline and tags. Whole card is the link. */
export function ExperimentCard({ experiment, headingLevel = 2, wide = false }) {
  const Heading = `h${headingLevel}`;
  const e = experiment;
  return (
    <article className={cn(styles.card, 'poster-host', wide && styles.wide)} style={{ '--accent': e.accent }}>
      <ExperimentPoster component={e.kind === 'external' ? null : e.component} title={e.title} accent={e.accent} />
      <div className={styles.body}>
        <p className={styles.meta}>
          <span className={styles.code}>{e.code}</span>
          <span>{e.kind === 'external' ? 'External demo' : 'Live in browser'}</span>
        </p>
        <Heading className={styles.title}>
          <Link to={`/playground/${e.slug}`} className={styles.stretch} data-cursor-label="Play">
            {e.title}
          </Link>
        </Heading>
        <p className={styles.tagline}>{e.tagline}</p>
        {e.tags?.length > 0 && (
          <ul role="list" className={styles.tags}>
            {e.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        <span className={styles.go} aria-hidden="true">
          <ArrowUpRight size={18} strokeWidth={1.8} />
        </span>
      </div>
    </article>
  );
}
