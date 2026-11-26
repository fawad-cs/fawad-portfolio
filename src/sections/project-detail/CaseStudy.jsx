import { useRef } from 'react';
import { Check } from 'lucide-react';
import { Tag } from '@/components/ui/Tag';
import { EmptyState } from '@/components/ui/EmptyState';
import { getProjectCategoryLabel } from '@/utils/projects';
import { filledList, isFilled } from '@/utils/content';
import { useScrollReveal } from '@/animations/reveals';
import { Gallery } from './Gallery';
import styles from './CaseStudy.module.css';

/**
 * The project story. Every block appears only when its data is filled in
 * (src/data/projects.js), so nothing is ever invented. Facts sit in a sticky sidebar.
 */
export function CaseStudy({ project }) {
  const ref = useRef(null);
  useScrollReveal(ref);

  const features = filledList(project.features);
  const screenshots = filledList(project.screenshots);
  const blocks = [
    { id: 'overview', label: 'Overview', text: project.summary },
    { id: 'objective', label: 'Objective', text: project.objective },
    { id: 'design', label: 'Design approach', text: project.designApproach },
  ].filter((b) => isFilled(b.text));
  const hasProcess = isFilled(project.process);
  const storyPending = !isFilled(project.objective) && !isFilled(project.designApproach) && !hasProcess;

  const facts = [
    { label: 'Category', value: getProjectCategoryLabel(project) },
    { label: 'Role', value: project.role },
    { label: 'Year', value: project.year },
  ].filter((f) => isFilled(f.value));

  let n = 0;
  const num = () => String(++n).padStart(2, '0');

  return (
    <section ref={ref} className="section" aria-label="Case study">
      <div className={`container ${styles.layout}`}>
        <aside className={styles.sidebar} data-reveal>
          <dl className={styles.facts}>
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="mono-label">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
            {project.tech?.length > 0 && (
              <div>
                <dt className="mono-label">Technologies</dt>
                <dd>
                  <ul role="list" className={styles.tags}>
                    {project.tech.map((t) => (
                      <li key={t}>
                        <Tag>{t}</Tag>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
        </aside>

        <div className={styles.story}>
          {blocks.map((b) => (
            <article key={b.id} className={styles.block} data-reveal>
              <p className={styles.num}>{num()}</p>
              <h2 className={styles.heading}>{b.label}</h2>
              <p className={styles.text}>{b.text}</p>
            </article>
          ))}

          {project.tech?.length > 0 && (
            <article className={styles.block} data-reveal>
              <p className={styles.num}>{num()}</p>
              <h2 className={styles.heading}>Technologies used</h2>
              <ul role="list" className={styles.techList}>
                {project.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          )}

          {features.length > 0 && (
            <article className={styles.block} data-reveal>
              <p className={styles.num}>{num()}</p>
              <h2 className={styles.heading}>Key features</h2>
              <ul role="list" className={styles.features}>
                {features.map((f) => (
                  <li key={f}>
                    <Check size={18} aria-hidden="true" /> {f}
                  </li>
                ))}
              </ul>
            </article>
          )}

          {screenshots.length > 0 && (
            <article className={styles.block} data-reveal>
              <p className={styles.num}>{num()}</p>
              <h2 className={styles.heading}>Screenshots</h2>
              <Gallery images={screenshots} title={project.title} />
            </article>
          )}

          {hasProcess && (
            <article className={styles.block} data-reveal>
              <p className={styles.num}>{num()}</p>
              <h2 className={styles.heading}>Development process</h2>
              <p className={styles.text}>{project.process}</p>
            </article>
          )}

          {storyPending && (
            <div data-reveal>
              <EmptyState
                compact
                label="Case study · in progress"
                title="The full story is being written"
                text="Objective, design approach and development process for this project will be added here soon."
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
