import { lazy } from 'react';
import { PageShell } from '@/layouts/PageShell';
import { PageHero } from '@/components/ui/PageHero';
import { SceneMount } from '@/components/media/SceneMount';
import { Tag } from '@/components/ui/Tag';
import { SkillCategory } from '@/sections/skills/SkillCategory';
import { CollabCTA } from '@/sections/home/CollabCTA';
import { skillCategories } from '@/data/skills';
import styles from './Skills.module.css';

const SkillsScene = lazy(() => import('@/three/scenes/SkillsScene'));

/**
 * PAGE 05 — Skills & Expertise. Deliberately no ratings, percentages or years:
 * learned technologies are shown as in use, future ones as upcoming.
 */
export default function Skills() {
  const learned = skillCategories.filter((c) => c.status !== 'next').flatMap((c) => c.items);
  const next = skillCategories.filter((c) => c.status === 'next').flatMap((c) => c.items);

  return (
    <PageShell
      seo={{
        title: 'Skills',
        description:
          'Technologies Fawad works with — HTML, CSS, Bootstrap, JavaScript, React and Webflow — and the next on his path: PHP and Laravel.',
      }}
    >
      <PageHero
        log="05"
        label="Skills"
        note="Orbit system"
        title={
          <>
            Skills &amp; <span className="serif-accent">expertise</span>
          </>
        }
        lead="Every technology is a planet in orbit: the inner ones are in daily use, the outer ones are where the trajectory heads next. No percentages — skills grow with every project."
        backdrop={<SceneMount scene={SkillsScene} />}
      >
        <div className={styles.summary}>
          <div>
            <p className="mono-label">In use</p>
            <ul role="list" className={styles.tags}>
              {learned.map((t) => (
                <li key={t.id}>
                  <Tag>{t.name}</Tag>
                </li>
              ))}
            </ul>
          </div>
          {next.length > 0 && (
            <div>
              <p className="mono-label">Upcoming</p>
              <ul role="list" className={styles.tags}>
                {next.map((t) => (
                  <li key={t.id}>
                    <Tag upcoming>{t.name}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </PageHero>

      {skillCategories.map((category, i) => (
        <SkillCategory key={category.id} category={category} number={i + 1} alt={i % 2 === 0} />
      ))}

      <CollabCTA />
    </PageShell>
  );
}
