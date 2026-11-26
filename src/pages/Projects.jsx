import { useRef } from 'react';
import { PageShell } from '@/layouts/PageShell';
import { PageHero } from '@/components/ui/PageHero';
import { StarMap } from '@/components/media/StarMap';
import { FeaturedProject } from '@/components/cards/FeaturedProject';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ProjectsGrid } from '@/sections/projects/ProjectsGrid';
import { CollabCTA } from '@/sections/home/CollabCTA';
import { getFeaturedProjects, getProjects } from '@/utils/projects';
import { useScrollReveal } from '@/animations/reveals';
import styles from './Projects.module.css';

const CONSTELLATIONS = [
  [
    [58, 22],
    [66, 34],
    [78, 28],
    [86, 44],
    [74, 58],
  ],
  [
    [62, 70],
    [72, 78],
    [84, 72],
  ],
];

/** PAGE 03 — Projects: featured showcases, then the full filterable archive. */
export default function Projects() {
  const featuredRef = useRef(null);
  useScrollReveal(featuredRef);
  const featured = getFeaturedProjects();
  const total = getProjects().length;

  return (
    <PageShell
      seo={{
        title: 'Projects',
        description: 'Web projects by Fawad — React, JavaScript, HTML and CSS builds, each with its own case study.',
      }}
    >
      <PageHero
        log="03"
        label="Work"
        note="Star map of projects"
        title={
          <>
            Selected <span className="serif-accent">work</span>
          </>
        }
        lead={`${total} ${total === 1 ? 'project' : 'projects'} built while learning and experimenting — each one a point on the map. Filter by technology or open any project for the full story.`}
        backdrop={<StarMap seed={7} stars={110} constellations={CONSTELLATIONS} lit={5} />}
      />

      {featured.length > 0 && (
        <section ref={featuredRef} className="section section--alt" aria-label="Featured projects">
          <div className="container">
            <SectionLabel log="03" title="Featured" note={`${featured.length} highlighted`} className={styles.label} />
            <div className={styles.featured}>
              {featured.map((project, i) => (
                <FeaturedProject key={project.slug} project={project} index={i} reverse={i % 2 === 1} headingLevel={2} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ProjectsGrid />
      <CollabCTA />
    </PageShell>
  );
}
