import { lazy } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageShell } from '@/layouts/PageShell';
import { PageHero } from '@/components/ui/PageHero';
import { SceneMount } from '@/components/media/SceneMount';
import { Button } from '@/components/ui/Button';
import { Portrait } from '@/sections/about/Portrait';
import { Chapters } from '@/sections/about/Chapters';
import { NextSteps } from '@/sections/about/NextSteps';
import { about } from '@/data/about';
import styles from './About.module.css';

const AboutScene = lazy(() => import('@/three/scenes/AboutScene'));

/** PAGE 02 — About: editorial personal story. */
export default function About() {
  // "orbit" + ", still climbing." → keep the comma glued to the italic word when lines wrap
  const [, punct = '', rest = about.title.after] = about.title.after.match(/^([,.;:!?]*)(.*)$/) ?? [];
  return (
    <PageShell seo={{ title: 'About', description: about.lead }}>
      <PageHero
        log="02"
        label="About"
        note="Origin story"
        title={
          <>
            {about.title.before}{' '}
            <span className={styles.nowrap}>
              <span className="serif-accent">{about.title.accent}</span>
              {punct}
            </span>
            {rest}
          </>
        }
        lead={about.lead}
        backdrop={<SceneMount scene={AboutScene} />}
      >
        <div className={styles.actions}>
          <Button to="/projects" icon={ArrowRight}>
            See my work
          </Button>
          <Button to="/contact" variant="secondary" icon={ArrowUpRight}>
            Get in touch
          </Button>
        </div>
      </PageHero>
      <Portrait />
      <Chapters />
      <NextSteps />
    </PageShell>
  );
}
