import { useRef } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { process } from '@/data/services';
import { gsap, useGSAP } from '@/animations/gsap';
import { useScrollReveal } from '@/animations/reveals';
import styles from './Process.module.css';

/** How a collaboration runs: four steps on a connecting line that draws itself on scroll. */
export function Process() {
  const ref = useRef(null);
  useScrollReveal(ref);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.from('[data-line]', {
        scaleX: 0,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top 70%', end: 'center 50%', scrub: true },
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="section" aria-labelledby="process-title">
      <div className="container">
        <SectionHeader
          log="07"
          label="Process"
          note="How we would work"
          id="process-title"
          title={
            <>
              From idea to <span className="serif-accent">launch</span>
            </>
          }
        />
        <div className={styles.wrap}>
          <span className={styles.line} aria-hidden="true" data-line />
          <ol role="list" className={styles.steps}>
            {process.map((p) => (
              <li key={p.id} className={styles.step} data-reveal>
                <span className={styles.node} aria-hidden="true" />
                <p className={styles.num}>Step {p.step}</p>
                <h3 className={styles.title}>{p.title}</h3>
                <p className={styles.body}>{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
