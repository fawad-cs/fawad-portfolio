import { useRef } from 'react';
import { TechCard } from '@/components/cards/TechCard';
import { SplitReveal } from '@/components/text/SplitReveal';
import { useScrollReveal } from '@/animations/reveals';
import { cn } from '@/utils/cn';
import styles from './SkillCategory.module.css';

/** One skills category: header + a grid of technology cards. */
export function SkillCategory({ category, number, alt = false }) {
  const ref = useRef(null);
  useScrollReveal(ref);
  const upcoming = category.status === 'next';
  const headingId = `skills-${category.id}`;

  return (
    <section ref={ref} className={cn('section', alt && 'section--alt', upcoming && styles.upcomingSection)} aria-labelledby={headingId}>
      <div className={`container ${styles.layout}`}>
        <header className={styles.header}>
          <p className={styles.meta} data-reveal>
            <span>Orbit {String(number).padStart(2, '0')}</span>
            <span className={upcoming ? styles.badgeNext : styles.badge}>{upcoming ? 'Next chapter · Upcoming' : 'Learned'}</span>
          </p>
          <SplitReveal as="h2" id={headingId} className={styles.title}>
            {category.title}
          </SplitReveal>
          <p className={styles.intro} data-reveal>
            {category.intro}
          </p>
          <p className={styles.count} data-reveal>
            {category.items.length} {category.items.length === 1 ? 'technology' : 'technologies'}
          </p>
        </header>

        <ul role="list" className={styles.grid}>
          {category.items.map((item, i) => (
            <li key={item.id} data-reveal>
              <TechCard id={item.id} name={item.name} note={item.note} upcoming={upcoming} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
