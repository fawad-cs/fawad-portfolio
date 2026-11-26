import { PageShell } from '@/layouts/PageShell';
import { PageHero } from '@/components/ui/PageHero';
import { StarMap } from '@/components/media/StarMap';
import { AchievementCategory } from '@/sections/achievements/AchievementCategory';
import { CollabCTA } from '@/sections/home/CollabCTA';
import { achievementCategories } from '@/data/achievements';
import styles from './Achievements.module.css';

const CONSTELLATION = [
  [
    [56, 18],
    [64, 30],
    [74, 24],
    [82, 36],
    [90, 30],
  ],
  [
    [60, 56],
    [70, 64],
    [80, 58],
    [88, 70],
  ],
  [
    [66, 82],
    [76, 86],
  ],
];

/**
 * PAGE 08 — Achievements. A constellation where each real milestone lights a star.
 * Categories without entries show a designed empty slot; set hidden: true in the data to remove one.
 */
export default function Achievements() {
  const visible = achievementCategories.filter((c) => !c.hidden);
  const total = visible.reduce((n, c) => n + c.items.length, 0);

  return (
    <PageShell
      seo={{
        title: 'Achievements',
        description: 'Certificates, learning milestones and project accomplishments logged by Fawad.',
      }}
    >
      <PageHero
        log="08"
        label="Achievements"
        note="Constellation"
        title={
          <>
            Milestones, <span className="serif-accent">logged</span>
          </>
        }
        lead={
          total === 0
            ? 'Every star in this constellation is a milestone. They light up one by one as certificates and accomplishments are earned — the log is open.'
            : `${total} ${total === 1 ? 'milestone' : 'milestones'} logged so far. Every star in this constellation is a real step on the journey.`
        }
        backdrop={<StarMap seed={88} stars={120} constellations={CONSTELLATION} lit={total} />}
      />
      <section className="section" aria-label="Achievement categories">
        <div className={`container ${styles.list}`}>
          {visible.map((category, i) => (
            <AchievementCategory key={category.id} category={category} number={i + 1} />
          ))}
        </div>
      </section>
      <CollabCTA />
    </PageShell>
  );
}
