import { useRef } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { services, servicesIntro } from '@/data/services';
import { useScrollReveal } from '@/animations/reveals';
import styles from './ServicesPreview.module.css';

/** Editorial numbered list of capabilities; each row links to its section on the Services page. */
export function ServicesPreview() {
  const ref = useRef(null);
  useScrollReveal(ref);
  const list = services.filter((s) => s.show);
  const { before, accent, after } = servicesIntro.title;

  return (
    <section ref={ref} className="section" aria-labelledby="services-preview-title">
      <div className="container">
        <SectionHeader
          log="07"
          label="Services"
          note="Capabilities"
          id="services-preview-title"
          title={
            <>
              {before} <span className="serif-accent">{accent}</span> {after}
            </>
          }
          link={{ to: '/services', label: 'All services' }}
        >
          <p className="body text-muted">{servicesIntro.lead}</p>
        </SectionHeader>

        <ol role="list" className={styles.list}>
          {list.map((s, i) => (
            <li key={s.id} data-reveal>
              <Link to={`/services#${s.id}`} className={styles.row} data-cursor="hover">
                <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.title}>{s.title}</span>
                <span className={styles.summary}>{s.summary}</span>
                <ArrowUpRight className={styles.arrow} size={22} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
