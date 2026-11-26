import { useRef } from 'react';
import { SmartImage } from '@/components/media/SmartImage';
import { Monogram } from '@/components/brand/Monogram';
import { profile } from '@/data/profile';
import { about } from '@/data/about';
import { isFilled } from '@/utils/content';
import { useScrollReveal } from '@/animations/reveals';
import styles from './Portrait.module.css';

/**
 * Profile photo + pull quote + quick facts.
 * The photo comes from src/data/profile.js → photo.src. Until it is set, a designed placeholder
 * is shown (never a stock or generated photo).
 */
export function Portrait() {
  const ref = useRef(null);
  useScrollReveal(ref);
  const hasPhoto = isFilled(profile.photo.src);
  const facts = about.facts.filter((f) => isFilled(f.value));

  return (
    <section ref={ref} className="section section--alt" aria-label="Portrait and quick facts">
      <div className={`container ${styles.grid}`}>
        <figure className={styles.figure} data-reveal="fade">
          <div className={styles.frame}>
            <SmartImage
              src={profile.photo.src}
              alt={profile.photo.alt}
              label={hasPhoto ? undefined : profile.brand}
              ratio="4 / 5"
              note="Photo · coming soon"
            />
            {!hasPhoto && <Monogram size={44} className={styles.mark} />}
            <span className={styles.corner} aria-hidden="true">
              FIG. 01
            </span>
          </div>
          <figcaption className={styles.caption}>
            <span className="mono-label">{profile.name}</span>
            <span className="mono-label">{profile.title}</span>
          </figcaption>
        </figure>

        <div className={styles.side}>
          <blockquote className={styles.quote} data-reveal>
            <span aria-hidden="true" className={styles.qmark}>
              “
            </span>
            {about.quote}
          </blockquote>
          <dl className={styles.facts}>
            {facts.map((f) => (
              <div key={f.label} className={styles.fact} data-reveal>
                <dt className="mono-label">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
