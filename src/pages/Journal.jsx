import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PageShell } from '@/layouts/PageShell';
import { PageHero } from '@/components/ui/PageHero';
import { ArticleCard } from '@/components/cards/ArticleCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { FilterBar } from '@/components/ui/FilterBar';
import { Tag } from '@/components/ui/Tag';
import { journalTypes } from '@/data/journal';
import { getPosts } from '@/utils/journal';
import { useScrollReveal } from '@/animations/reveals';
import { BEZIER } from '@/animations/presets';
import styles from './Journal.module.css';

/**
 * PAGE 09 — Journal. Articles come from src/data/journal.js.
 * Drafts appear only while developing (npm run dev); the live site shows an elegant empty state
 * until real entries are published.
 */
export default function Journal() {
  const ref = useRef(null);
  useScrollReveal(ref);
  const posts = getPosts();
  const [type, setType] = useState('all');

  const presentTypes = Object.keys(journalTypes).filter((t) => posts.some((p) => p.type === t));
  const options = [
    { id: 'all', label: 'All', count: posts.length },
    ...presentTypes.map((t) => ({ id: t, label: journalTypes[t], count: posts.filter((p) => p.type === t).length })),
  ];
  const filtered = type === 'all' ? posts : posts.filter((p) => p.type === type);
  const [first, ...rest] = filtered;

  return (
    <PageShell seo={{ title: 'Journal', description: 'Learning notes, experiments and reflections on web development by Fawad.' }}>
      <PageHero
        log="09"
        label="Journal"
        note="Field notes"
        title={
          <>
            Field <span className="serif-accent">notes</span>
          </>
        }
        lead="Learning notes, development thoughts, experiments and small tutorials — written along the way."
        backdrop={<div className={styles.grain} />}
      />

      <section ref={ref} className="section" aria-label="Journal entries">
        <div className="container">
          {posts.length === 0 ? (
            <div data-reveal>
              <EmptyState
                label="Log · awaiting first entry"
                title="The first entries are being written"
                text="This is where learning notes, experiments and reflections will be published. Check back soon."
              >
                <ul role="list" className={styles.types}>
                  {Object.values(journalTypes).map((t) => (
                    <li key={t}>
                      <Tag upcoming>{t}</Tag>
                    </li>
                  ))}
                </ul>
              </EmptyState>
            </div>
          ) : (
            <>
              {options.length > 2 && (
                <div className={styles.filters} data-reveal>
                  <FilterBar options={options} value={type} onChange={setType} label="Filter journal entries by type" layoutId="journal-filter" />
                </div>
              )}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={type}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: BEZIER.outExpo }}
                  className={styles.entries}
                >
                  {first && <ArticleCard post={first} featured headingLevel={2} />}
                  {rest.length > 0 && (
                    <ul role="list" className={styles.grid}>
                      {rest.map((p) => (
                        <li key={p.slug}>
                          <ArticleCard post={p} headingLevel={2} />
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              </AnimatePresence>
            </>
          )}
        </div>
      </section>
    </PageShell>
  );
}
