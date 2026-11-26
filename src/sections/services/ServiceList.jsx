import { useRef } from 'react';
import { Check } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tag } from '@/components/ui/Tag';
import { services } from '@/data/services';
import { useScrollReveal } from '@/animations/reveals';
import styles from './ServiceList.module.css';

/** Every service as a card with its capabilities and tools. Each has an anchor (#id). */
export function ServiceList() {
  const ref = useRef(null);
  useScrollReveal(ref);
  const list = services.filter((s) => s.show);

  return (
    <section ref={ref} className="section section--alt" aria-labelledby="services-list-title">
      <div className="container">
        <SectionHeader
          log="07"
          label="Capabilities"
          note={`${list.length} areas`}
          id="services-list-title"
          title={
            <>
              Development <span className="serif-accent">capabilities</span>
            </>
          }
        >
          <p className="body text-muted">
            What I can take on today, based on the technologies I work with. These describe my skills — not past
            client engagements.
          </p>
        </SectionHeader>

        <ol role="list" className={styles.grid}>
          {list.map((s, i) => (
            <li key={s.id} id={s.id} className={styles.item} data-reveal>
              <article className={styles.card}>
                <p className={styles.num}>{String(i + 1).padStart(2, '0')}</p>
                <h3 className={styles.title}>{s.title}</h3>
                <p className={styles.summary}>{s.summary}</p>
                {s.capabilities?.length > 0 && (
                  <ul role="list" className={styles.caps} aria-label={`${s.title} capabilities`}>
                    {s.capabilities.map((c) => (
                      <li key={c}>
                        <Check size={16} aria-hidden="true" /> {c}
                      </li>
                    ))}
                  </ul>
                )}
                {s.tech?.length > 0 && (
                  <ul role="list" className={styles.tags} aria-label="Tools">
                    {s.tech.map((t) => (
                      <li key={t}>
                        <Tag>{t}</Tag>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
