import { useRef } from 'react';
import { Tag } from '@/components/ui/Tag';
import { journey } from '@/data/journey';
import { isFilled } from '@/utils/content';
import { gsap, ScrollTrigger, useGSAP } from '@/animations/gsap';
import { cn } from '@/utils/cn';
import styles from './Timeline.module.css';

/**
 * Cinematic learning timeline (data: src/data/journey.js).
 * - the central line fills as you scroll
 * - each milestone's node lights up when it reaches the middle of the screen
 * - cards slide in from their side; upcoming chapters are dashed and clearly labelled
 */
export function Timeline() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      gsap.utils.toArray('[data-milestone]').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 60%',
          toggleClass: { targets: el, className: styles.reached },
        });
        if (!reduced) {
          const fromLeft = el.dataset.side === 'left';
          gsap.from(el.querySelector('[data-card]'), {
            x: fromLeft ? -60 : 60,
            autoAlpha: 0,
            duration: 1.1,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 80%', once: true },
          });
        }
      });

      if (!reduced) {
        gsap.from('[data-fill]', {
          scaleY: 0,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top 60%', end: 'bottom 60%', scrub: true },
        });
      }
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className={`section ${styles.section}`} aria-labelledby="timeline-title">
      <div className="container">
        <h2 id="timeline-title" className="sr-only">
          Timeline
        </h2>
        <div className={styles.timeline}>
          <div className={styles.track} aria-hidden="true">
            <span className={styles.fill} data-fill />
          </div>
          <ol role="list" className={styles.list}>
            {journey.map((c, i) => {
              const upcoming = c.status === 'upcoming';
              const side = i % 2 === 0 ? 'left' : 'right';
              return (
                <li key={c.id} className={cn(styles.item, styles[side], upcoming && styles.upcoming)} data-milestone data-side={side}>
                  <span className={styles.node} aria-hidden="true" />
                  <article className={styles.card} data-card>
                    <p className={styles.chapter}>
                      {upcoming ? 'Next chapter · Upcoming' : `Chapter ${c.chapter}`}
                    </p>
                    <p className={styles.period} aria-hidden={upcoming ? undefined : 'true'}>
                      {upcoming ? 'Next' : c.period}
                    </p>
                    <h3 className={styles.title}>
                      {!upcoming && <span className="sr-only">{c.period} — </span>}
                      {c.title}
                    </h3>
                    {isFilled(c.note) && <p className={styles.note}>{c.note}</p>}
                    <ul role="list" className={styles.tags} aria-label={upcoming ? 'Planned technologies' : 'Technologies learned'}>
                      {c.items.map((t) => (
                        <li key={t}>
                          <Tag upcoming={upcoming}>{t}</Tag>
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
