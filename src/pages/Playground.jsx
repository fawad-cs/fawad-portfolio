import { Suspense, useRef } from 'react';
import { PageShell } from '@/layouts/PageShell';
import { PageHero } from '@/components/ui/PageHero';
import { ExperimentCard } from '@/components/cards/ExperimentCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { CollabCTA } from '@/sections/home/CollabCTA';
import { playgroundIntro } from '@/data/playground';
import { getExperiments } from '@/utils/playground';
import { experimentComponents } from '@/experiments';
import { useScrollReveal } from '@/animations/reveals';
import styles from './Playground.module.css';

const FieldBackdrop = experimentComponents.MagneticField;

export default function Playground() {
  const ref = useRef(null);
  useScrollReveal(ref);
  const list = getExperiments();
  const [first, ...rest] = list;
  const { title, lead } = playgroundIntro;

  return (
    <PageShell seo={{ title: 'Playground', description: 'Interactive experiments with motion, physics, variable type and 3D by Fawad.' }}>
      <PageHero
        log="11"
        label="Playground"
        note={`${list.length} experiment${list.length === 1 ? '' : 's'} · live`}
        title={
          <>
            {title.before} <span className="serif-accent">{title.accent}</span>
          </>
        }
        lead={lead}
        backdrop={
          <Suspense fallback={null}>
            <FieldBackdrop compact />
          </Suspense>
        }
      >
        <p className={styles.hint}>
          <span className={styles.pulse} aria-hidden="true" /> Move your cursor across this area
        </p>
      </PageHero>

      <section ref={ref} className="section" aria-label="Experiments">
        <div className="container">
          {list.length === 0 ? (
            <div data-reveal>
              <EmptyState label="Lab · warming up" title="Experiments are on the way" text="Interactive experiments will appear here soon." />
            </div>
          ) : (
            <>
              <div data-reveal>
                <ExperimentCard experiment={first} wide />
              </div>
              {rest.length > 0 && (
                <ul role="list" className={styles.grid}>
                  {rest.map((e) => (
                    <li key={e.slug} data-reveal>
                      <ExperimentCard experiment={e} />
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}

          <aside className={styles.note} data-reveal>
            <p className={styles.noteLabel}>Lab notes</p>
            <p>
              Every experiment runs in the browser with no tracking, and pauses when it scrolls out of view. Motion is reduced
              automatically if your system asks for it.
            </p>
          </aside>
        </div>
      </section>

      <CollabCTA />
    </PageShell>
  );
}
