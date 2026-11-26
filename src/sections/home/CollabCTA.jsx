import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { SplitReveal } from '@/components/text/SplitReveal';
import { useScrollReveal } from '@/animations/reveals';
import styles from './CollabCTA.module.css';

/** Collaboration call-to-action with slowly turning orbit rings. */
export function CollabCTA() {
  const ref = useRef(null);
  useScrollReveal(ref);

  return (
    <section ref={ref} className={`section ${styles.cta}`} aria-labelledby="collab-title">
      <div className={styles.orbits} aria-hidden="true">
        <span />
        <span />
        <span />
        <i />
      </div>
      <div className={`container ${styles.inner}`}>
        <div data-reveal>
          <StatusBadge />
        </div>
        <SplitReveal as="h2" id="collab-title" className={styles.title}>
          Looking for an intern or a <span className="serif-accent">collaborator</span>?
        </SplitReveal>
        <p className={`body-lead text-muted ${styles.lead}`} data-reveal>
          I&apos;m open to internships and collaboration. If you&apos;re building something interesting, let&apos;s talk.
        </p>
        <div className={styles.actions} data-reveal>
          <Button to="/contact" size="lg" icon={ArrowUpRight} magnetic>
            Let&apos;s Connect
          </Button>
          <Button to="/projects" size="lg" variant="secondary" icon={ArrowRight}>
            Explore My Work
          </Button>
        </div>
      </div>
    </section>
  );
}
