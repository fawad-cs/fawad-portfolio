import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SplitReveal } from '@/components/text/SplitReveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { journey } from '@/data/journey';
import { useScrollReveal } from '@/animations/reveals';
import styles from './NextChapter.module.css';

/** Closing statement after the timeline: where the mission goes next. */
export function NextChapter() {
  const ref = useRef(null);
  useScrollReveal(ref);
  const upcoming = journey.filter((c) => c.status === 'upcoming').flatMap((c) => c.items);

  return (
    <section ref={ref} className={`section ${styles.section}`} aria-labelledby="next-chapter-title">
      <div className={`container ${styles.inner}`}>
        <SectionLabel log="06" title="Journey" note="Mission continues" />
        <SplitReveal as="h2" id="next-chapter-title" className={styles.title}>
          The next chapter is <span className="serif-accent">full stack</span>.
        </SplitReveal>
        {upcoming.length > 0 && (
          <p className={styles.lead} data-reveal>
            Next on the trajectory: {upcoming.join(' and ')} — the step from building interfaces to building complete
            web applications.
          </p>
        )}
        <div className={styles.actions} data-reveal>
          <Button to="/projects" size="lg" icon={ArrowRight}>
            See what I&apos;ve built
          </Button>
          <Button to="/contact" size="lg" variant="secondary" icon={ArrowUpRight}>
            Join the mission
          </Button>
        </div>
      </div>
    </section>
  );
}
