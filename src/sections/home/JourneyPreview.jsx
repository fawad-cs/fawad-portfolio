import { useRef } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tag } from '@/components/ui/Tag';
import { journey } from '@/data/journey';
import { gsap, useGSAP } from '@/animations/gsap';
import { useScrollReveal } from '@/animations/reveals';
import { cn } from '@/utils/cn';
import styles from './JourneyPreview.module.css';

/** The learning trajectory in three chapters; the lit track grows as you scroll. */
export function JourneyPreview() {
  const ref = useRef(null);
  useScrollReveal(ref);
  const completed = journey.filter((c) => c.status !== 'upcoming').length;
  const litShare = journey.length > 1 ? completed / journey.length : 1;

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.from('[data-lit]', {
        scaleX: 0,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'center 55%', scrub: true },
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="section section--alt" aria-labelledby="journey-preview-title">
      <div className="container">
        <SectionHeader
          log="06"
          label="Journey"
          note="Trajectory so far"
          id="journey-preview-title"
          title={
            <>
              The <span className="serif-accent">trajectory</span> so far
            </>
          }
          link={{ to: '/journey', label: 'Follow the journey' }}
        />

        <div className={styles.timeline}>
          <div className={styles.track} aria-hidden="true">
            <span className={styles.lit} style={{ width: `${litShare * 100}%` }} data-lit />
          </div>
          <ol role="list" className={styles.list}>
            {journey.map((c) => {
              const upcoming = c.status === 'upcoming';
              return (
                <li key={c.id} className={cn(styles.chapter, upcoming && styles.upcoming)} data-reveal>
                  <span className={styles.node} aria-hidden="true" />
                  <p className={styles.when}>
                    {upcoming ? 'Next chapter · Upcoming' : `Ch. ${c.chapter} · ${c.period}`}
                  </p>
                  <h3 className={styles.title}>{c.title}</h3>
                  <ul role="list" className={styles.tags} aria-label={upcoming ? 'Planned technologies' : 'Technologies learned'}>
                    {c.items.map((t) => (
                      <li key={t}>
                        <Tag upcoming={upcoming}>{t}</Tag>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
