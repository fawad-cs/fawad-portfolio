import { useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { FilterBar } from '@/components/ui/FilterBar';
import { EmptyState } from '@/components/ui/EmptyState';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitReveal } from '@/components/text/SplitReveal';
import { projectCategories } from '@/data/projects';
import { getProjects, getCategoryLabel, inCategory } from '@/utils/projects';
import { BEZIER } from '@/animations/presets';
import styles from './ProjectsGrid.module.css';

/**
 * All projects with category filters (All / HTML / CSS / JavaScript / React).
 * The active filter lives in the URL (?category=react), so filtered views can be shared
 * and survive a refresh. Cards re-flow with a smooth layout animation.
 */
export function ProjectsGrid() {
  const ref = useRef(null);
  const [params, setParams] = useSearchParams();
  const all = useMemo(() => getProjects(), []);
  const ids = projectCategories.map((c) => c.id);
  const requested = params.get('category');
  const active = ids.includes(requested) ? requested : 'all';

  const options = projectCategories.map((c) => ({
    id: c.id,
    label: c.label,
    count: c.id === 'all' ? all.length : all.filter((p) => inCategory(p, c.id)).length,
  }));
  const visible = active === 'all' ? all : all.filter((p) => inCategory(p, active));

  const choose = (id) => {
    const next = new URLSearchParams(params);
    if (id === 'all') next.delete('category');
    else next.set('category', id);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <section ref={ref} className="section" aria-labelledby="all-projects-title">
      <div className="container">
        <div className={styles.head}>
          <div className={styles.titles}>
            <SectionLabel log="03" title="Archive" note="Every published project" />
            <SplitReveal as="h2" id="all-projects-title" className="display-h2">
              All <span className="serif-accent">projects</span>
            </SplitReveal>
          </div>
          <FilterBar options={options} value={active} onChange={choose} label="Filter projects by technology" />
        </div>

        <p className={styles.status} role="status" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
          {active !== 'all' && ` built with ${getCategoryLabel(active)}`}
        </p>

        {visible.length === 0 ? (
          <EmptyState
            label={`${getCategoryLabel(active)} · empty slot`}
            title={`No ${getCategoryLabel(active)} projects published yet`}
            text="They are on the way. Choose another filter to see the projects that are already live."
          />
        ) : (
          <motion.ul role="list" className={styles.grid} layout>
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project) => (
                <motion.li
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.55, ease: BEZIER.outExpo }}
                >
                  <ProjectCard project={project} index={all.indexOf(project)} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </div>
    </section>
  );
}
