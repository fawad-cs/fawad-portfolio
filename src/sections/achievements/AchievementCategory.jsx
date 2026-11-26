import { useRef } from 'react';
import { AchievementCard } from '@/components/cards/AchievementCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { useScrollReveal } from '@/animations/reveals';
import styles from './AchievementCategory.module.css';

/** One achievements category: real items, or a designed empty slot (never invented content). */
export function AchievementCategory({ category, number }) {
  const ref = useRef(null);
  useScrollReveal(ref);
  const headingId = `ach-${category.id}`;
  const count = category.items.length;

  return (
    <section ref={ref} className={styles.category} aria-labelledby={headingId}>
      <header className={styles.header} data-reveal>
        <p className={styles.num}>{String(number).padStart(2, '0')}</p>
        <h2 id={headingId} className={styles.title}>
          {category.title}
        </h2>
        <p className={styles.count}>{count === 0 ? 'Awaiting first entry' : `${count} logged`}</p>
      </header>

      {count === 0 ? (
        <div data-reveal>
          <EmptyState compact label="Empty slot" text={category.emptyText} />
        </div>
      ) : (
        <ul role="list" className={styles.grid}>
          {category.items.map((item) => (
            <li key={item.id ?? item.title} data-reveal>
              <AchievementCard item={item} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
