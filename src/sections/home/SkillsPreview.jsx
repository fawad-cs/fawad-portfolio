import { useRef } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tag } from '@/components/ui/Tag';
import { skillCategories } from '@/data/skills';
import { useScrollReveal } from '@/animations/reveals';
import { cn } from '@/utils/cn';
import styles from './SkillsPreview.module.css';

/** Skills at a glance — three categories; Future Learning is clearly marked as upcoming. */
export function SkillsPreview() {
  const ref = useRef(null);
  useScrollReveal(ref);

  return (
    <section ref={ref} className="section" aria-labelledby="skills-preview-title">
      <div className="container">
        <SectionHeader
          log="05"
          label="Skills"
          note="The toolkit"
          id="skills-preview-title"
          title={
            <>
              Tools in the <span className="serif-accent">kit</span>
            </>
          }
          link={{ to: '/skills', label: 'Explore skills' }}
        />
        <ul role="list" className={styles.grid}>
          {skillCategories.map((cat, i) => {
            const upcoming = cat.status === 'next';
            return (
              <li key={cat.id} className={cn(styles.card, upcoming && styles.upcoming)} data-reveal>
                <p className={styles.top}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <span className={upcoming ? styles.next : styles.active}>{upcoming ? 'Upcoming' : 'Learned'}</span>
                </p>
                <h3 className={styles.title}>{cat.title}</h3>
                <p className={styles.intro}>{cat.intro}</p>
                <ul role="list" className={styles.tags}>
                  {cat.items.map((item) => (
                    <li key={item.id}>
                      <Tag upcoming={upcoming}>{item.name}</Tag>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
