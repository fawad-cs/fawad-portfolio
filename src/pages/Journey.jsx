import { lazy } from 'react';
import { PageShell } from '@/layouts/PageShell';
import { PageHero } from '@/components/ui/PageHero';
import { SceneMount } from '@/components/media/SceneMount';
import { Timeline } from '@/sections/journey/Timeline';
import { NextChapter } from '@/sections/journey/NextChapter';
import { journey } from '@/data/journey';
import styles from './Journey.module.css';

const JourneyScene = lazy(() => import('@/three/scenes/JourneyScene'));

/** PAGE 06 — Journey: the learning trajectory, told while travelling through a warp tunnel. */
export default function Journey() {
  const done = journey.filter((c) => c.status !== 'upcoming');
  const span = done.length ? `${done[0].period}–${done[done.length - 1].period}` : '';

  return (
    <PageShell
      seo={{
        title: 'Journey',
        description:
          "Fawad's learning journey: HTML, CSS, Bootstrap and JavaScript in 2025, React and Webflow in 2026 — with PHP and Laravel next.",
      }}
      background={<SceneMount scene={JourneyScene} poster="deep" />}
    >
      <div className={styles.veil} aria-hidden="true" />
      <PageHero
        log="06"
        label="Journey"
        note={span ? `Flight log ${span}` : 'Flight log'}
        title={
          <>
            The <span className="serif-accent">trajectory</span>
          </>
        }
        lead="From the first lines of HTML to React and Webflow — and onward to the server side. Scroll to travel through the mission so far."
      />
      <Timeline />
      <NextChapter />
    </PageShell>
  );
}
