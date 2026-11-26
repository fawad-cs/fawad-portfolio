import { useRef, useState } from 'react';
import { about } from '@/data/about';
import { profile } from '@/data/profile';
import { isFilled } from '@/utils/content';
import { ScrollTrigger, useGSAP } from '@/animations/gsap';
import { useScrollReveal } from '@/animations/reveals';
import { cn } from '@/utils/cn';
import styles from './Chapters.module.css';

/**
 * The About story as numbered chapters. A sticky index on the left highlights the chapter
 * being read. Chapters whose text is still TODO are skipped automatically.
 */
export function Chapters() {
  const ref = useRef(null);
  useScrollReveal(ref);
  const chapters = about.sections.filter((s) => isFilled(s.body));
  const [current, setCurrent] = useState(chapters[0]?.id);

  const educationExtras = [profile.education.institution, profile.education.field].filter(isFilled);

  useGSAP(
    () => {
      chapters.forEach((c) => {
        ScrollTrigger.create({
          trigger: `#chapter-${c.id}`,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && setCurrent(c.id),
        });
      });
    },
    { scope: ref },
  );

  if (chapters.length === 0) return null;

  return (
    <section ref={ref} className="section" aria-labelledby="chapters-title">
      <div className={`container ${styles.layout}`}>
        <nav className={styles.index} aria-labelledby="chapters-title">
          <p id="chapters-title" className="mono-label">
            LOG 02 / <span className={styles.violet}>The story</span>
          </p>
          <ol role="list">
            {chapters.map((c, i) => (
              <li key={c.id}>
                <a
                  href={`#chapter-${c.id}`}
                  className={cn(styles.indexLink, current === c.id && styles.current)}
                  aria-current={current === c.id ? 'true' : undefined}
                  data-cursor="hover"
                >
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {c.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.chapters}>
          {chapters.map((c, i) => (
            <article key={c.id} id={`chapter-${c.id}`} className={styles.chapter}>
              <p className={styles.num} data-reveal>
                CH. {String(i + 1).padStart(2, '0')}
              </p>
              <h2 className={styles.heading} data-reveal>
                {c.label}
              </h2>
              <div className={styles.body}>
                {c.body.filter(isFilled).map((para) => (
                  <p key={para} data-reveal>
                    {para}
                  </p>
                ))}
                {c.id === 'education' && educationExtras.length > 0 && (
                  <p className={styles.extra} data-reveal>
                    {educationExtras.join(' · ')}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
