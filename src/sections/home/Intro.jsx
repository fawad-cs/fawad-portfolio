import { useRef } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitReveal } from '@/components/text/SplitReveal';
import { about } from '@/data/about';
import { useScrollReveal } from '@/animations/reveals';
import { isFilled } from '@/utils/content';
import styles from './Intro.module.css';

/** Introduction: one big editorial statement + quick facts. */
export function Intro() {
  const ref = useRef(null);
  useScrollReveal(ref);
  const { before, accent, after } = about.homeStatement;
  const facts = about.facts.filter((f) => isFilled(f.value));

  return (
    <section ref={ref} id="intro" className={`section ${styles.intro}`} aria-labelledby="intro-title">
      <div className="container">
        <SectionLabel log="02" title="Origin" note="Who is behind the mission" />
        <SplitReveal as="h2" id="intro-title" className={styles.statement}>
          {before} <span className="serif-accent">{accent}</span> {after}
        </SplitReveal>

        <div className={styles.lower}>
          <dl className={styles.facts}>
            {facts.map((f) => (
              <div key={f.label} className={styles.fact} data-reveal>
                <dt className="mono-label">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.aside} data-reveal>
            <p className="body text-muted">{about.quote}</p>
            <Link to="/about" className={styles.link} data-cursor="hover">
              More about me <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
