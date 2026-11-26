import { useRef } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { useScrollReveal } from '@/animations/reveals';
import styles from './NextSteps.module.css';

const LINKS = [
  { to: '/journey', log: '06', title: 'Journey', text: 'From the first lines of HTML to React — and what comes next.' },
  { to: '/skills', log: '05', title: 'Skills', text: 'The toolkit, and the technologies on the learning trajectory.' },
  { to: '/projects', log: '03', title: 'Work', text: 'The projects built along the way.' },
];

/** "Continue the mission" — large links to related pages. */
export function NextSteps() {
  const ref = useRef(null);
  useScrollReveal(ref);
  return (
    <section ref={ref} className="section section--alt" aria-labelledby="next-title">
      <div className="container">
        <SectionLabel log="02" title="Continue" note="Where to next" />
        <h2 id="next-title" className={`display-h2 ${styles.title}`} data-reveal>
          Continue the <span className="serif-accent">mission</span>
        </h2>
        <ul role="list" className={styles.list}>
          {LINKS.map((l) => (
            <li key={l.to} data-reveal>
              <Link to={l.to} className={styles.card} data-cursor="hover">
                <span className="mono-label">LOG {l.log}</span>
                <span className={styles.name}>
                  {l.title} <ArrowUpRight size={26} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className={styles.text}>{l.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
